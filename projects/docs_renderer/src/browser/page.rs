use std::sync::Arc;
use std::time::Duration;

use anyhow::{Context, Result, bail};
use base64::Engine;
use base64::engine::general_purpose::STANDARD;
use headless_chrome::Tab;
use headless_chrome::protocol::cdp::Emulation::{SetDeviceMetricsOverride, SetEmulatedMedia};
use headless_chrome::protocol::cdp::Page::{
    AddScriptToEvaluateOnNewDocument, CaptureScreenshot, CaptureScreenshotFormatOption, PrintToPDF,
    Viewport as Clip,
};
use serde::Deserialize;

use super::{PageRequest, Viewport};

const TRACK_FAILURES_SCRIPT: &str = include_str!("scripts/track_failures.js");
const SETTLE_SCRIPT: &str = include_str!("scripts/settle.js");
const CSS_PIXELS_PER_INCH: f64 = 96.0;
const MAX_IMAGE_SIDE: f64 = 16384.0;

#[derive(Debug, Clone, Copy)]
pub enum ImageFormat {
    Png,
    Jpeg { quality: u32 },
}

#[derive(Debug, Clone, Copy)]
pub enum PdfLayout {
    A4,
    Letter,
    SinglePage,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PageState {
    settled: bool,
    width: f64,
    height: f64,
    failed_resources: Vec<String>,
}

pub struct LoadedPage {
    tab: Arc<Tab>,
    viewport: Viewport,
    state: PageState,
}

impl LoadedPage {
    pub(super) fn load(tab: Arc<Tab>, request: &PageRequest, timeout: Duration) -> Result<Self> {
        tab.set_default_timeout(timeout);
        set_viewport(&tab, request.viewport)?;
        for script in [Some(TRACK_FAILURES_SCRIPT), request.script]
            .into_iter()
            .flatten()
        {
            tab.call_method(AddScriptToEvaluateOnNewDocument {
                source: script.to_owned(),
                world_name: None,
                include_command_line_api: None,
                run_immediately: None,
            })
            .context("cannot prepare the page")?;
        }

        tab.navigate_to(request.url.as_str())
            .and_then(|tab| tab.wait_until_navigated())
            .with_context(|| {
                format!(
                    "{} did not finish loading within {} seconds",
                    request.url,
                    timeout.as_secs()
                )
            })?;
        let state = settle(&tab, timeout)?;

        Ok(Self {
            tab,
            viewport: request.viewport,
            state,
        })
    }

    pub fn failed_resources(&self) -> &[String] {
        &self.state.failed_resources
    }

    pub fn screenshot(&self, format: ImageFormat) -> Result<Vec<u8>> {
        let (width, height) = (self.state.width, self.state.height);
        let scale = f64::from(self.viewport.scale);
        if width.max(height) * scale > MAX_IMAGE_SIDE {
            bail!(
                "the page is {width}x{height} CSS pixels, which is over the browser's limit of \
                 {MAX_IMAGE_SIDE} image pixels per side at scale {scale}: \
                 lower --scale or render to PDF"
            );
        }

        let (format, quality) = match format {
            ImageFormat::Png => (CaptureScreenshotFormatOption::Png, None),
            ImageFormat::Jpeg { quality } => (CaptureScreenshotFormatOption::Jpeg, Some(quality)),
        };
        self.tab
            .call_method(CaptureScreenshot {
                format: Some(format),
                quality,
                clip: Some(Clip {
                    x: 0.0,
                    y: 0.0,
                    width,
                    height,
                    scale: 1.0,
                }),
                from_surface: Some(true),
                capture_beyond_viewport: Some(true),
                optimize_for_speed: None,
            })
            .context("cannot capture the page")
            .and_then(|capture| decode(&capture.data))
    }

    pub fn pdf(&self, layout: PdfLayout) -> Result<Vec<u8>> {
        let (paper_width, paper_height) = match layout {
            PdfLayout::A4 => (8.27, 11.69),
            PdfLayout::Letter => (8.5, 11.0),
            PdfLayout::SinglePage => (
                self.state.width / CSS_PIXELS_PER_INCH,
                self.state.height / CSS_PIXELS_PER_INCH,
            ),
        };
        let single_page = matches!(layout, PdfLayout::SinglePage);
        if single_page {
            self.tab
                .call_method(SetEmulatedMedia {
                    media: Some("screen".to_owned()),
                    features: None,
                })
                .context("cannot switch the page to screen styles")?;
        }

        self.tab
            .call_method(PrintToPDF {
                landscape: None,
                display_header_footer: Some(false),
                print_background: Some(true),
                scale: None,
                paper_width: Some(paper_width),
                paper_height: Some(paper_height),
                margin_top: Some(0.0),
                margin_bottom: Some(0.0),
                margin_left: Some(0.0),
                margin_right: Some(0.0),
                page_ranges: single_page.then(|| "1".to_owned()),
                header_template: None,
                footer_template: None,
                prefer_css_page_size: Some(!single_page),
                transfer_mode: None,
                generate_tagged_pdf: Some(true),
                generate_document_outline: Some(true),
            })
            .context("cannot print the page to PDF")
            .and_then(|print| decode(&print.data))
    }
}

fn set_viewport(tab: &Tab, viewport: Viewport) -> Result<()> {
    tab.call_method(SetDeviceMetricsOverride {
        width: viewport.width,
        height: viewport.height,
        device_scale_factor: f64::from(viewport.scale),
        mobile: false,
        scale: None,
        screen_width: None,
        screen_height: None,
        position_x: None,
        position_y: None,
        dont_set_visible_size: None,
        screen_orientation: None,
        viewport: None,
        display_feature: None,
        device_posture: None,
    })
    .context("cannot set the viewport size")?;
    Ok(())
}

fn settle(tab: &Tab, timeout: Duration) -> Result<PageState> {
    let expression = format!(
        "(() => {{\n{SETTLE_SCRIPT}\nreturn settlePage({});\n}})()",
        timeout.as_millis()
    );
    let value = tab
        .evaluate(&expression, true)
        .context("cannot inspect the page")?
        .value;
    let state: PageState = value
        .as_ref()
        .and_then(|value| value.as_str())
        .context("the page could not be inspected")
        .and_then(|json| serde_json::from_str(json).context("unexpected page state"))?;

    if !state.settled {
        bail!(
            "the page was still loading fonts, images or styles after {} seconds: \
             check its links or raise --timeout",
            timeout.as_secs()
        );
    }
    Ok(state)
}

fn decode(data: &str) -> Result<Vec<u8>> {
    STANDARD
        .decode(data)
        .context("the browser returned invalid data")
}

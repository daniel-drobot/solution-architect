use std::collections::{BTreeSet, HashMap};
use std::sync::{Arc, Mutex, MutexGuard, PoisonError};

use anyhow::{Context, Result};
use headless_chrome::Tab;
use headless_chrome::protocol::cdp::Network::{self, ResourceType};
use headless_chrome::protocol::cdp::Runtime::ExceptionDetails;
use headless_chrome::protocol::cdp::types::Event;

const HTTP_ERROR: u32 = 400;

#[derive(Default)]
struct Activity {
    pending: HashMap<String, String>,
    problems: BTreeSet<String>,
}

#[derive(Clone, Default)]
pub struct PageActivity(Arc<Mutex<Activity>>);

impl PageActivity {
    pub fn watch(tab: &Tab) -> Result<Self> {
        let activity = Self::default();
        let listener = activity.clone();
        tab.add_event_listener(Arc::new(move |event: &Event| listener.record(event)))
            .and_then(|_| {
                tab.call_method(Network::Enable {
                    max_total_buffer_size: None,
                    max_resource_buffer_size: None,
                    max_post_data_size: None,
                    report_direct_socket_traffic: None,
                    enable_durable_messages: None,
                })
            })
            .and_then(|_| tab.enable_runtime())
            .context("cannot watch the page load")?;
        Ok(activity)
    }

    pub fn pending(&self) -> Vec<String> {
        self.lock().pending.values().cloned().collect()
    }

    pub fn problems(&self) -> Vec<String> {
        self.lock().problems.iter().cloned().collect()
    }

    fn record(&self, event: &Event) {
        let mut activity = self.lock();
        match event {
            Event::NetworkRequestWillBeSent(event) => {
                let params = &event.params;
                if params.Type.as_ref().is_some_and(blocks_rendering) {
                    activity
                        .pending
                        .insert(params.request_id.clone(), params.request.url.clone());
                }
            }
            Event::NetworkResponseReceived(event) => {
                let response = &event.params.response;
                if response.status >= HTTP_ERROR {
                    activity.problems.insert(format!(
                        "could not load {} (HTTP {})",
                        response.url, response.status
                    ));
                }
            }
            Event::NetworkLoadingFinished(event) => {
                activity.pending.remove(&event.params.request_id);
            }
            Event::NetworkLoadingFailed(event) => {
                let params = &event.params;
                if let Some(url) = activity.pending.remove(&params.request_id)
                    && params.canceled != Some(true)
                {
                    activity
                        .problems
                        .insert(format!("could not load {url} ({})", params.error_text));
                }
            }
            Event::RuntimeExceptionThrown(event) => {
                activity
                    .problems
                    .insert(describe_exception(&event.params.exception_details));
            }
            _ => {}
        }
    }

    fn lock(&self) -> MutexGuard<'_, Activity> {
        self.0.lock().unwrap_or_else(PoisonError::into_inner)
    }
}

fn blocks_rendering(resource: &ResourceType) -> bool {
    matches!(
        resource,
        ResourceType::Document
            | ResourceType::Stylesheet
            | ResourceType::Image
            | ResourceType::Font
            | ResourceType::Script
            | ResourceType::Xhr
            | ResourceType::Fetch
    )
}

fn describe_exception(details: &ExceptionDetails) -> String {
    let message = details
        .exception
        .as_ref()
        .and_then(|exception| exception.description.as_deref())
        .and_then(|description| description.lines().next())
        .unwrap_or(&details.text);
    let location = details.url.as_ref().map_or_else(String::new, |url| {
        format!(" ({url}:{})", details.line_number + 1)
    });
    format!("script error: {message}{location}")
}

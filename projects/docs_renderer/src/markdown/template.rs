use std::fmt::Write;

use comrak::html;
use url::Url;

const DETACH_BASE_SCRIPT: &str = include_str!("scripts/detach_base.js");

pub struct Page<'a> {
    pub title: &'a str,
    pub body: &'a str,
    pub stylesheet: &'a str,
    pub fonts: &'a [Url],
    pub base: &'a Url,
}

pub fn page(page: &Page) -> String {
    let fonts = page.fonts.iter().fold(String::new(), |mut links, url| {
        let _ = writeln!(
            links,
            "<link rel=\"stylesheet\" href=\"{}\">",
            escape(url.as_str())
        );
        links
    });

    format!(
        "<!doctype html>\n\
         <html>\n\
         <head>\n\
         <meta charset=\"utf-8\">\n\
         <base href=\"{base}\">\n\
         <title>{title}</title>\n\
         {fonts}\
         <style>\n{stylesheet}</style>\n\
         </head>\n\
         <body>\n{body}\
         <script>\n{DETACH_BASE_SCRIPT}</script>\n\
         </body>\n\
         </html>\n",
        base = escape(page.base.as_str()),
        title = escape(page.title),
        stylesheet = page.stylesheet,
        body = page.body,
    )
}

fn escape(text: &str) -> String {
    let mut escaped = String::with_capacity(text.len());
    let _ = html::escape(&mut escaped, text);
    escaped
}

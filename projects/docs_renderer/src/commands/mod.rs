pub mod html;
pub mod md;

fn report_failed_resources(resources: &[String]) {
    for resource in resources {
        eprintln!("warning: could not load {resource}");
    }
}

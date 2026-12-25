pub mod html;
pub mod md;

fn report_problems(problems: &[String]) {
    for problem in problems {
        eprintln!("warning: {problem}");
    }
}

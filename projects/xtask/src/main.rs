mod process;
mod tasks;
mod workspace;

use std::process::ExitCode;

use clap::{Parser, Subcommand};

#[derive(Debug, Parser)]
#[command(name = "cargo xtask", about = "Workspace automation tasks")]
struct Cli {
    #[command(subcommand)]
    task: Task,
}

#[derive(Debug, Subcommand)]
enum Task {
    #[command(
        name = "build:docs_renderer:skill",
        about = "Build docs_renderer for macOS, Windows and Linux into skills/docs-renderer/bin"
    )]
    BuildDocsRendererSkill,
}

fn main() -> ExitCode {
    let result = match Cli::parse().task {
        Task::BuildDocsRendererSkill => tasks::build_docs_renderer_skill::run(),
    };

    match result {
        Ok(()) => ExitCode::SUCCESS,
        Err(error) => {
            eprintln!("error: {error:#}");
            ExitCode::FAILURE
        }
    }
}

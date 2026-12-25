mod browser;
mod cli;
mod commands;
mod design;
mod markdown;
mod output;

use std::process::ExitCode;

use clap::Parser;

use crate::cli::{Cli, Command};

fn main() -> ExitCode {
    let result = match Cli::parse().command {
        Command::Html(args) => commands::html::run(&args),
        Command::Md(args) => commands::md::run(&args),
    };

    match result {
        Ok(output) => {
            println!("{}", output.display());
            ExitCode::SUCCESS
        }
        Err(error) => {
            eprintln!("error: {error:#}");
            ExitCode::FAILURE
        }
    }
}

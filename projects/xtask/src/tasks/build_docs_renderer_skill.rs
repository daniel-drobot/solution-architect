use std::env;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

use anyhow::{Context, Result, bail};

use crate::{process, workspace};

const PACKAGE: &str = "docs_renderer";
const MACOS_TARGETS: [&str; 2] = ["aarch64-apple-darwin", "x86_64-apple-darwin"];
const WINDOWS_TARGET: &str = "x86_64-pc-windows-gnu";
const MACOS_BINARY: &str = "docs_renderer-macos";
const WINDOWS_BINARY: &str = "docs_renderer-windows.exe";

pub fn run() -> Result<()> {
    check_requirements()?;

    let root = workspace::root();
    let target_dir = root.join("target");
    let macos_builds = MACOS_TARGETS.map(|target| release_binary(&target_dir, target, PACKAGE));
    let windows_build = release_binary(&target_dir, WINDOWS_TARGET, &format!("{PACKAGE}.exe"));

    build("build", &MACOS_TARGETS, &root, &target_dir)?;
    build("zigbuild", &[WINDOWS_TARGET], &root, &target_dir)?;

    let bin_dir = root.join("skills/docs-renderer/bin");
    fs::create_dir_all(&bin_dir).with_context(|| format!("cannot create {}", bin_dir.display()))?;
    let macos_binary = replaceable(bin_dir.join(MACOS_BINARY))?;
    let windows_binary = replaceable(bin_dir.join(WINDOWS_BINARY))?;

    process::run(
        Command::new("lipo")
            .arg("-create")
            .args(&macos_builds)
            .arg("-output")
            .arg(&macos_binary),
    )?;
    fs::copy(&windows_build, &windows_binary)
        .with_context(|| format!("cannot copy {}", windows_build.display()))?;

    for binary in [MACOS_BINARY, WINDOWS_BINARY] {
        println!("skills/docs-renderer/bin/{binary}");
    }
    Ok(())
}

fn check_requirements() -> Result<()> {
    if env::consts::OS != "macos" {
        bail!("this task needs macOS, because the macOS binary cannot be built elsewhere");
    }
    process::require("zig", &["version"], "install it with `brew install zig`")?;
    process::require(
        "cargo-zigbuild",
        &["--version"],
        "install it with `cargo install --locked cargo-zigbuild`",
    )
}

fn build(subcommand: &str, targets: &[&str], root: &Path, target_dir: &Path) -> Result<()> {
    let mut command = Command::new("cargo");
    command
        .current_dir(root)
        .args([subcommand, "--release", "--locked", "--package", PACKAGE])
        .arg("--target-dir")
        .arg(target_dir);
    for target in targets {
        command.args(["--target", target]);
    }
    process::run(&mut command).with_context(|| format!("cannot build for {}", targets.join(", ")))
}

fn release_binary(target_dir: &Path, target: &str, file_name: &str) -> PathBuf {
    target_dir.join(target).join("release").join(file_name)
}

fn replaceable(path: PathBuf) -> Result<PathBuf> {
    if path.exists() {
        fs::remove_file(&path).with_context(|| format!("cannot replace {}", path.display()))?;
    }
    Ok(path)
}

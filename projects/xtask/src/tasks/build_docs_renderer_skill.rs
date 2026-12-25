use std::env;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

use anyhow::{Context, Result, bail};

use crate::{process, workspace};

const PACKAGE: &str = "docs_renderer";
const BIN_DIR: &str = "skills/docs-renderer/bin";
const MACOS_TARGETS: [&str; 2] = ["aarch64-apple-darwin", "x86_64-apple-darwin"];
const MACOS_BINARY: &str = "docs_renderer-macos";

struct CrossBuild {
    target: &'static str,
    artifact: &'static str,
    binary: &'static str,
}

const CROSS_BUILDS: [CrossBuild; 3] = [
    CrossBuild {
        target: "x86_64-pc-windows-gnu",
        artifact: "docs_renderer.exe",
        binary: "docs_renderer-windows.exe",
    },
    CrossBuild {
        target: "x86_64-unknown-linux-musl",
        artifact: PACKAGE,
        binary: "docs_renderer-linux-x86_64",
    },
    CrossBuild {
        target: "aarch64-unknown-linux-musl",
        artifact: PACKAGE,
        binary: "docs_renderer-linux-arm64",
    },
];

pub fn run() -> Result<()> {
    check_requirements()?;

    let root = workspace::root();
    let target_dir = root.join("target");
    build("build", &MACOS_TARGETS, &root, &target_dir)?;
    build(
        "zigbuild",
        &CROSS_BUILDS.map(|build| build.target),
        &root,
        &target_dir,
    )?;

    let bin_dir = root.join(BIN_DIR);
    fs::create_dir_all(&bin_dir).with_context(|| format!("cannot create {}", bin_dir.display()))?;

    let macos_binary = replaceable(bin_dir.join(MACOS_BINARY))?;
    process::run(
        Command::new("lipo")
            .arg("-create")
            .args(MACOS_TARGETS.map(|target| release_artifact(&target_dir, target, PACKAGE)))
            .arg("-output")
            .arg(&macos_binary),
    )?;
    println!("{BIN_DIR}/{MACOS_BINARY}");

    for build in CROSS_BUILDS {
        let artifact = release_artifact(&target_dir, build.target, build.artifact);
        let binary = replaceable(bin_dir.join(build.binary))?;
        fs::copy(&artifact, &binary)
            .with_context(|| format!("cannot copy {}", artifact.display()))?;
        println!("{BIN_DIR}/{}", build.binary);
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

fn release_artifact(target_dir: &Path, target: &str, file_name: &str) -> PathBuf {
    target_dir.join(target).join("release").join(file_name)
}

fn replaceable(path: PathBuf) -> Result<PathBuf> {
    if path.exists() {
        fs::remove_file(&path).with_context(|| format!("cannot replace {}", path.display()))?;
    }
    Ok(path)
}

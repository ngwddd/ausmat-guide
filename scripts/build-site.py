"""Assemble the current AUSMAT site into a standalone Pages artifact."""

from pathlib import Path
import shutil
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "dist"
PUBLIC_PATHS = (
    "index.html", "404.html", "robots.txt", "sitemap.xml",
    "assets/", "en/", "notes/", "vendor/",
)


def main():
    tracked = subprocess.check_output(
        ["git", "ls-files", "-z", "--", *PUBLIC_PATHS], cwd=ROOT,
    ).decode("utf-8").split("\0")
    files = sorted({Path(name) for name in tracked if name})
    if not all(any(path == entry or entry in path.parents for path in files)
               for entry in map(Path, PUBLIC_PATHS)):
        raise SystemExit("A public site file or directory is missing from the Git index.")
    if OUTPUT.is_symlink() or OUTPUT.resolve() != OUTPUT:
        raise SystemExit(f"Refusing to replace a linked output directory: {OUTPUT}")

    with tempfile.TemporaryDirectory(dir=ROOT) as work:
        staging = Path(work) / "dist"
        for path in files:
            source = ROOT / path
            if source.is_symlink() or source.resolve() != source or not source.is_file():
                raise SystemExit(f"Expected a regular site file: {path}")
            destination = staging / path
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, destination)

        if OUTPUT.exists():
            shutil.rmtree(OUTPUT)
        staging.rename(OUTPUT)

    print(f"Built {len(files)} public site files in {OUTPUT.name}/")


if __name__ == "__main__":
    main()

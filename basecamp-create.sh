#!/usr/bin/env bash
# Helper script to initialize a git repo for the Basecamp static site and
# optionally create a GitHub repo (if `gh` CLI is available).

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
echo "Root: $ROOT_DIR"

usage() {
	cat <<EOF
Usage: $0 [create-gh <repo-name>]\n
Steps performed when run without args:\n  - Initializes git repo (if none)\n  - Creates initial commit\n  - Prints instructions to push to GitHub and enable Pages\n+If 'gh' CLI is available and you run: $0 create-gh OWNER/REPO, the script will
attempt to create the remote GitHub repo and push the site.
EOF
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
	usage
	exit 0
fi

if [[ ! -d "$ROOT_DIR/.git" ]]; then
	echo "Initializing git repo..."
	git init "$ROOT_DIR"
	git -C "$ROOT_DIR" add -A
	git -C "$ROOT_DIR" commit -m "Initial commit: Basecamp static site"
else
	echo "Git repo already initialized."
fi

if [[ "${1:-}" == "create-gh" && -n "${2:-}" ]]; then
	REPO="$2"
	if command -v gh >/dev/null 2>&1; then
		echo "Creating GitHub repo $REPO using gh..."
		gh repo create "$REPO" --public --source "$ROOT_DIR" --push
		echo "Pushed to GitHub. To enable GitHub Pages (main branch):\n  1) Visit https://github.com/$REPO/settings/pages\n  2) Select branch 'main' (or gh-pages) and / (root) as folder\n"
	else
		echo "gh CLI not found. Create repository manually on GitHub and then run:\n  git remote add origin git@github.com:OWNER/REPO.git\n  git push -u origin main\n"
	fi
else
	echo "No GitHub create requested. To push: add a remote and push the 'main' branch."
fi

echo "Done. Open index.html in a browser or publish with GitHub Pages."

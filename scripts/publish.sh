#!/usr/bin/env bash
set -euo pipefail

pnpm -r publish --access public --no-git-checks --report-summary

# changesets/action pushes a tag and makes a GitHub release for each "New tag:" line.
jq -r '.publishedPackages[] | "\(.name)@\(.version)"' pnpm-publish-summary.json |
	while read -r tag; do
		git tag "$tag"
		echo "New tag: $tag"
	done

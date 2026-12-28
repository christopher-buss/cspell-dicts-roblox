#!/usr/bin/env bash
set -euo pipefail

pnpm -r publish --access public --no-git-checks

# changesets/action pushes a tag and makes a GitHub release for each "New tag:" line.
# Compare with the remote, so that a rerun repairs a publish that failed part way.
for manifest in dictionaries/*/package.json; do
	tag=$(jq -r '"\(.name)@\(.version)"' "$manifest")
	if ! git ls-remote --exit-code origin "refs/tags/$tag" >/dev/null; then
		git tag "$tag"
		echo "New tag: $tag"
	fi
done

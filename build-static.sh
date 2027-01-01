#!/usr/bin/env bash
#
# Build each counter app as a static site and copy the output into all/<app>/.
# Each app is built with STATIC_BASE=/<app> so its asset URLs work when the
# all/ directory is served at the root of a static file server.
#
# Usage:
#   ./build-static.sh
#
# Then serve all/ and open the landing page:
#   cd all && python3 -m http.server 8000
#   # open http://localhost:8000/
#
set -euo pipefail

cd "$(dirname "$0")"

# build_and_copy <app-dir> <output-dir-relative-to-app> <build command...>
build_and_copy() {
	local app="$1"
	local output_dir="$2"
	shift 2

	echo "==> Building $app (STATIC_BASE=/$app)"
	(cd "$app" && STATIC_BASE="/$app" "$@")

	echo "==> Copying $app/$output_dir/ -> all/$app/"
	rm -rf "all/$app"
	mkdir -p "all/$app"
	cp -r "$app/$output_dir/." "all/$app/"
}

build_and_copy nextjs out npm run build
build_and_copy astro dist npm run build
build_and_copy sveltekit build npm run build
build_and_copy nuxt .output/public npm run generate

echo "==> Done. Serve all/ with any static file server, e.g.:"
echo "    cd all && python3 -m http.server 8000"

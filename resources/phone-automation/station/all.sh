#!/bin/sh
# Rebuild everything after a change of text, prices, parts or program. PLAYWRIGHT and CHROMIUM as in station/browser.mjs. Usage: station/all.sh <version> <uploaded ISO>
set -e; cd "$(dirname "$0")/.."; F="$PWD/../../public/guides/phone-automation/files"; KIT=~/Developer/airpods-station
python3 "$KIT/web/pack_public.py" "$F"; node build-station.mjs; node station/pdf.mjs; python3 "$KIT/web/pack_public.py" "$F"
node build-station.mjs; # the two reports keep their own version and date
node build-reports.mjs --only gantry --version 1 --uploaded 2026-12-20T18:23:00Z; node build-reports.mjs --only airpods --version 2 --uploaded 2026-12-23T09:25:00Z
node build.mjs --version "$1" --uploaded "$2"

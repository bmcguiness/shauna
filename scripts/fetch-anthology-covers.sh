#!/bin/bash
# Downloads the anthology covers from Shauna's old Wix site into
# public/images/anthologies/, resized for the web. Run once from the project
# folder:  bash scripts/fetch-anthology-covers.sh
# Uses curl and sips (both built into macOS).
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/images/anthologies
mkdir -p "$OUT"
BASE="https://static.wixstatic.com/media"

fetch() { # name  wix-file
  local tmp
  tmp="$(mktemp)"
  echo "-> $OUT/$1.jpg"
  curl -fsSL "$BASE/$2" -o "$tmp"
  sips -s format jpeg -s formatOptions 82 -Z 600 "$tmp" --out "$OUT/$1.jpg" >/dev/null
  rm -f "$tmp"
}

fetch chicken-soup          "e42161_d9f205e1d1cd43358329e5d9b64bd27d~mv2.jpg"
fetch prompting-the-moon    "e42161_a3d5b036819840b8b37634221c4c6bc1~mv2.jpg"
fetch avalanches            "e42161_84841b5eda0d4751835f5676dae4c41f~mv2.jpg"
fetch poetry-in-13-v1       "e42161_7629e24aebdb496bb6a6875b9983e44e~mv2.jpg"
fetch poetry-in-13-v2       "e42161_7bfcd4288766422586f9648389ab3a8b~mv2.jpg"
fetch crispy-rooftop        "e42161_798a4571097b45208fe12306b83e5e73~mv2.jpg"
fetch hashtag-horizon       "e42161_ca8b5853f7ca4ebe97897c6574fe58d5~mv2.jpg"
fetch flashing-conversation "e42161_d0403aa095724316a1b0599bf3ff77a0~mv2.jpg"

echo "Done."

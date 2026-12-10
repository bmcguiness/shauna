#!/bin/bash
# Downloads the book covers and author photo from Shauna's old Wix site into img/,
# resized for the web. Run once from the project folder:  bash scripts/fetch-images.sh
# Uses curl and sips (both built into macOS).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p img
BASE="https://static.wixstatic.com/media"

fetch() { # name  wix-file  max-pixels
  local name="$1" file="$2" max="$3" tmp
  tmp="$(mktemp)"
  echo "-> img/$name.jpg"
  curl -fsSL "$BASE/$file" -o "$tmp"
  sips -s format jpeg -s formatOptions 82 -Z "$max" "$tmp" --out "img/$name.jpg" >/dev/null
  rm -f "$tmp"
}

fetch axe1        "e42161_4a303450bf434098bcbc60c8b13374a4~mv2.jpg" 900
fetch axe2        "e42161_96a29533d65c48b0b8e8b596e3231afe~mv2.jpg" 900
fetch axe3        "e42161_2f184d2ae35548fc899eebb705bd01c2~mv2.jpg" 900
fetch klein       "e42161_ce0d7fc2a45e4056bfc12a33381a74bc~mv2.png" 900
fetch willtravel  "e42161_a96311c6713645bd888628c411673aa3~mv2.png" 900
fetch necromancer "e42161_d39c6e798fd242609520d66b4e22ac59~mv2.jpg" 900
fetch frankie     "e42161_b0c25810181f4ba3970cd2bc39b165c4~mv2.jpg" 900
fetch shauna      "e42161_a27779e9961f4deabcc8e3a55fd5b294~mv2.jpg" 1000

echo
echo "Done. Still needed: img/in-passing.jpg (the In Passing cover, about 600x960)."

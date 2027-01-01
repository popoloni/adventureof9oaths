#!/usr/bin/env bash
# Export the FRONT covers at native scale. The game clips the square tile to
# a disk. Keep the date, typography and publisher marks outside that disk.
set -euo pipefail
from=${1:?Pass the directory of the seven original KDP wrap renders}
dest=${2:?Pass a fresh output directory}
mkdir -p "$dest"
source_width=(0 1820 1827 1810 1783 1803 1809 1854)
# Square side, centre x and centre y in pixels. No resizing or repainting.
for spec in '1 400 1382 713' '2 648 1389 700' '3 462 1371 653' '4 430 1344 698' '5 440 1366 739' '6 504 1371 702' '7 424 1416 668'; do
  read -r n size x y <<<"$spec"
  file=("$from"/0${n}_*_KDP_full_cover_FULL_WRAP_RENDER.jpg)
  [[ ${#file[@]} == 1 && $(magick identify -ping -format '%wx%h' "${file[0]}") == "${source_width[n]}x1227" ]] ||
    { echo "Unexpected source size or name for volume $n" >&2; exit 1; }
  left=$((x-size/2))
  top=$((y-size/2))
  out="$dest/0${n}.webp"
  encode=(-strip -quality 100 -define webp:near-lossless=100 -define webp:lossless=true -define webp:method=6 "$out")
  if [[ $n == 2 ]]; then
    # The eagle is wider than the gap between the titles. Extend just the
    # red paper using strips above and below, preserving both wingtips.
    magick "${file[0]}" \
      \( +clone -crop "648x14+${left}+496" +repage -duplicate 8 -append \) \
      \( -clone 0 -crop "648x396+${left}+502" +repage \) \
      \( -clone 0 -crop "648x14+${left}+890" +repage -duplicate 8 -append \) \
      -delete 0 -append "${encode[@]}"
    roi="648x396+${left}+502"
    tile="648x396+0+126"
  else
    roi="${size}x${size}+${left}+${top}"
    tile="${size}x${size}+0+0"
    magick "${file[0]}" -crop "$roi" +repage "${encode[@]}"
  fi
  cmp <(magick "${file[0]}" -crop "$roi" +repage -depth 8 rgb:-) <(magick "$out" -crop "$tile" +repage -depth 8 rgb:-)
  magick identify -format "Verified %f %wx%h, %b\n" "$out"
done

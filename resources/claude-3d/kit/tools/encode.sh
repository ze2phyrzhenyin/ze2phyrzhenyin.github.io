#!/usr/bin/env bash
# PNG frames + sound → master, web versions, poster, report.      bash tools/encode.sh out/png out/sound.wav out/delivery
set -euo pipefail
frames=$1 sound=$2 dest=$3
here=$(cd "$(dirname "$0")/.." && pwd)
read -r fps count < <(python3 -c "import json;p=json.load(open('$here/shots.json'));print(p['fps'],p['frames'])")
have=$(find "$frames" -name 'f_[0-9]*.png' | wc -l | tr -d ' ')
[ "$have" = "$count" ] || { echo "stop: $have of $count frames"; exit 1; }
mkdir -p "$dest"
python3 "$here/tools/check_frames.py" "$frames"

# loudness in two passes: measure, then one linear gain towards -16 LUFS with peaks under -1.5 dBTP
m=$(ffmpeg -hide_banner -nostats -i "$sound" -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
val() { printf '%s' "$m" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
af="loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$(val input_i):measured_TP=$(val input_tp):measured_LRA=$(val input_lra):measured_thresh=$(val input_thresh):offset=$(val target_offset):linear=true,aresample=48000"

in=(-hide_banner -loglevel error -y -framerate "$fps" -start_number 1 -i "$frames/f_%04d.png")
# RGB → BT.709 limited range, and the file says so. Without the matrix ffmpeg uses BT.601 and red turns orange;
# without setparams the transfer tag of the PNG (sRGB) stays in the film.
color="scale=in_range=full:out_color_matrix=bt709:out_range=tv"
tag="setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709"

ffmpeg "${in[@]}" -i "$sound" -vf "$color,format=yuv422p10le,$tag" -c:v prores_ks -profile:v 3 -c:a pcm_s16le -shortest "$dest/master.mov"
ffmpeg "${in[@]}" -i "$sound" -vf "$color,format=yuv420p,noise=c0s=2:c0f=t,$tag" -af "$af" \
  -c:v libx264 -preset slow -profile:v high -crf 17 -g $((fps * 2)) -c:a aac -b:a 256k -movflags +faststart -shortest "$dest/film-1080.mp4"
ffmpeg "${in[@]}" -i "$sound" -vf "$color:w=1280:h=-2:flags=lanczos,format=yuv420p,$tag" -af "$af" \
  -c:v libx264 -preset slow -profile:v high -crf 22 -g $((fps * 2)) -c:a aac -b:a 160k -movflags +faststart -shortest "$dest/film-720.mp4"
ffmpeg -hide_banner -loglevel error -y -i "$dest/film-1080.mp4" -vf "select=eq(n\,$((count * 3 / 4)))" -frames:v 1 -q:v 2 "$dest/poster.jpg"

{
  for f in master.mov film-1080.mp4 film-720.mp4; do
    ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames,pix_fmt,color_space,color_transfer,color_primaries,color_range -of compact=p=0 "$dest/$f" | sed "s|^|$f  |"
  done
  ffmpeg -hide_banner -nostats -i "$dest/film-1080.mp4" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|LRA|Peak):'
} | tee "$dest/report.txt"

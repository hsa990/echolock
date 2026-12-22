#!/bin/bash
# Evens out the voice peaks, masters to -14 LUFS (two passes), joins it to the picture and writes the final MP4. Env: WORK. Usage: finish.sh OUT.mp4
set -euo pipefail
PRE="acompressor=threshold=-22dB:ratio=3:attack=4:release=140:makeup=1,volume=8dB,alimiter=limit=0.75:attack=3:release=70:level=false"
M=$(ffmpeg -hide_banner -i "$WORK/mix.wav" -af "$PRE,loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -y -v error -i "$WORK/picture.mp4" -i "$WORK/mix.wav" -map 0:v -map 1:a -c:v copy \
  -af "$PRE,loudnorm=I=-14:TP=-1.5:LRA=9:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset),aresample=48000" \
  -c:a aac -b:a 256k -movflags +faststart -metadata title="ECHOLOCK: Stress-test your proof before you ship" -t "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$WORK/picture.mp4")" "$1"
ffprobe -v error -show_entries stream=codec_name,profile,width,height,r_frame_rate,pix_fmt,sample_rate,channels:format=duration,size -of default=nw=1 "$1"

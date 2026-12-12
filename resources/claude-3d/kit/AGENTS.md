# Trois oranges: a small 3D film built by code

8 seconds, 24 fps, 1920 × 1080, 192 frames, 3 shots. Blender 5.x without its window, Cycles. Units are metres, z is up.

## Read first
`BRIEF.md` (what the film must do), `shots.json` (shots, cameras, frame numbers, acceptance lines), `render_config.json` (quality presets), `ASSETS.md` (where things come from), the last file in `reviews/`.

## Commands
```
python3 film/test_layout.py                                         numbers of the film, no Blender, under a second
B="blender -b --factory-startup -noaudio --python-exit-code 3 -P film/render.py --"
$B --quality grey  --frames 1-192:4                                 grey film: timing and camera
$B --quality look  --frames 12 56 110 150                           half size, real materials and light
$B --quality final --frames 1-192                                   full size EXR; run it again to continue
blender -b --factory-startup -noaudio -P film/grade.py -- out/exr out/png
python3 tools/check_frames.py out/png
python3 tools/sheet.py out/look/*.png -o out/sheet.jpg              contact sheet; --crop X Y 800 for one part at full size
python3 tools/sound.py out/sound.wav
bash tools/encode.sh out/png out/sound.wav out/delivery
```
In bash the line `$B …` works as written. In zsh use `${=B} …`.

## Rules
1. The scripts are the source. There is no hand-edited .blend file.
2. Everything that moves is a function of the frame number, in `film/layout.py`. No simulation cache, no random number without a seed, no clock. Frame 110 rendered alone equals frame 110 rendered in sequence.
3. One agent writes a file at a time. Reviewers read pictures and write only in `reviews/`.
4. Do not start a full render before the grey film and the look frames have passed. Do not run two GPU renders at once.
5. After every change: run `film/test_layout.py`, render the frames the change touches, open the pictures, then report. A change nobody looked at is reported as "not looked at".
6. Give numbers with their source: measured, calculated or estimated.
7. Write `shots.json` before the code. Angles, distances and speeds go there as numbers, objects as a list.
8. Never overwrite an approved picture. Use `--tag`, or a new folder with `--out`.
9. `film/render.py` skips frames that exist and stops when the scripts have changed since they were made. Do not get around this stop: old and new frames in one folder give a wrong film.

## Blender 5.x
- F-curves: `anim_utils.action_get_channelbag_for_slot(action, slot).fcurves`, not `action.fcurves`.
- Compositor: a node group in `scene.compositing_node_group` with a `NodeGroupOutput`, not `scene.node_tree`.
- EXR and PNG are set through `image_settings.file_format`; a video format first needs `media_type = 'VIDEO'`.
- A Python error ends with exit code 0 unless `--python-exit-code` stands before `-P`.
- Camera `clip_start` is 0.1 m by default: closer objects disappear.

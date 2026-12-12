// Code shown in every language. No comments in a human language, so nothing needs a translation.
export const code = {
  shot: `{
  "id": "s02", "from": 61, "to": 132,
  "purpose": "An orange rolls in, touches the one at rest, and both settle.",
  "camera": {
    "start": {"pos": [0.250, -0.570, 0.074], "target": [0.172, 0.030, 0.042], "lens": 62, "fstop": 5.6},
    "end":   {"pos": [0.215, -0.545, 0.076], "target": [0.150, 0.030, 0.042], "lens": 62, "fstop": 5.6},
    "ease": "smoother"
  },
  "objects": ["bowl x1", "orange with leaf x1", "orange x2", "slate table", "plaster wall"],
  "accept": [
    "The fruit turns as far as it travels: no sliding.",
    "Both fruits touch the table in every frame.",
    "Contact is at frame 109; nothing moves after frame 128."
  ]
}`,
  tree: `film/
  AGENTS.md              CLAUDE.md
  BRIEF.md               ASSETS.md
  shots.json             render_config.json
  film/                  layout.py  scene.py  render.py  grade.py  test_layout.py
  tools/                 sheet.py  check_frames.py  sound.py  encode.sh
  reviews/               s01-r1.md  s01-r2.md
  .claude/agents/        film-reviewer.md
  .codex/agents/         film-reviewer.toml
  .codex/rules/          blender.rules
  out/                   grey/  look/  exr/  png/  delivery/`,
  rules: `prefix_rule(
    pattern = ["blender", "-b", "--factory-startup", "-noaudio"],
    decision = "prompt",
    justification = "Blender needs the GPU, which the sandbox hides",
)`,
  rulesTest: `codex execpolicy check --pretty --rules .codex/rules/blender.rules -- \\
  blender -b --factory-startup -noaudio -P film/render.py`,
  codexReview: `codex exec "$(cat prompts/review.txt)" \\
  --sandbox read-only -o reviews/s02-r1.md \\
  -i out/sheet.jpg out/look/f_0110.png < /dev/null`,
  claudeReview: `claude -p "$(cat prompts/review.txt) Pictures: out/sheet.jpg, out/look/f_0110.png" \\
  --tools "Read" > reviews/s02-r1.md`,
  setup: `s = bpy.context.scene
s.render.engine = 'CYCLES'
s.cycles.samples = 128
s.cycles.use_adaptive_sampling = True
s.cycles.adaptive_threshold = 0.03
s.cycles.use_animated_seed = True
s.cycles.use_denoising = True
s.cycles.sample_clamp_indirect = 8
s.render.use_motion_blur = True
s.render.motion_blur_shutter = 0.5
s.render.fps, s.render.fps_base = 24, 1.0
s.view_settings.view_transform = 'AgX'
s.unit_settings.scale_length = 1.0`,
  checks: `python3 tools/check_frames.py out/png
python3 tools/sheet.py out/png/*.png -o out/sheet.jpg --columns 8
python3 tools/sheet.py out/png/f_0110.png -o out/crop.jpg --crop 900 480 800`,
  run: `unzip film-kit.zip && cd film-kit
python3 film/test_layout.py
blender -b --factory-startup -noaudio --python-exit-code 3 -P film/render.py -- --quality look --frames 12 56 110 150
python3 tools/sheet.py out/look/*.png -o out/sheet.jpg --columns 2`,
  encode: `color="scale=in_range=full:out_color_matrix=bt709:out_range=tv"
tag="setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709"

ffmpeg -framerate 24 -i out/png/f_%04d.png -i out/sound.wav \\
  -vf "$color,format=yuv422p10le,$tag" -c:v prores_ks -profile:v 3 -c:a pcm_s16le master.mov

ffmpeg -framerate 24 -i out/png/f_%04d.png -i out/sound.wav \\
  -vf "$color,format=yuv420p,$tag" -c:v libx264 -preset slow -crf 16 \\
  -c:a aac -b:a 256k -movflags +faststart web.mp4`,
  inspect: `ffmpeg -i web.mp4 -vf "blackdetect=d=0.04,freezedetect=n=0.001:d=0.5,scdet=t=10" -an -f null -
ffmpeg -i web.mp4 -af ebur128=peak=true -f null -
ffmpeg -i web.mp4 -lavfi showspectrumpic=s=1600x600 -frames:v 1 spectrum.png
ffprobe -v error -select_streams v:0 -count_frames -show_entries \\
  stream=width,height,r_frame_rate,nb_read_frames,color_range,color_space,color_transfer,color_primaries web.mp4`
};

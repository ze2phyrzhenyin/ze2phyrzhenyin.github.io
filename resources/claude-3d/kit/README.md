# Film kit: Trois oranges

An 8-second 3D film that exists only as code, and the tools around it. Use it to see how the parts fit, then replace the scene.

Needs Blender 5.2 or later, ffmpeg, Python 3.10 or later with `pip install numpy pillow`. No texture, model or sound file is downloaded. Tested on macOS with Blender 5.2.3; not tested on Windows or Linux.

```
python3 film/test_layout.py
blender -b --factory-startup -noaudio --python-exit-code 3 -P film/render.py -- --quality look --frames 12 56 110 150
python3 tools/sheet.py out/look/*.png -o out/sheet.jpg --columns 2
```

| File | What it holds |
|---|---|
| `BRIEF.md` `shots.json` `ASSETS.md` | the film on paper |
| `render_config.json` | three qualities: grey, look, final |
| `AGENTS.md` `CLAUDE.md` | rules for Codex and Claude Code |
| `film/layout.py` `film/test_layout.py` | every movement as a function of the frame, and its tests |
| `film/scene.py` `film/lib.py` | objects, materials, light, cameras |
| `film/render.py` `film/grade.py` | frames that can be stopped and continued; EXR to PNG |
| `tools/` | contact sheet, frame checks, sound, delivery files |
| `.claude/agents` `.codex/agents` `prompts/` `reviews/` | an independent reviewer, its prompt for the command line and its form |
| `.codex/rules` | lets Blender reach the GPU from Codex on a Mac |

To make your own film: write `BRIEF.md` and `shots.json` first, then let the agent replace `film/layout.py` and `film/scene.py`. Keep the rest.

Blender runs code. Read scripts before you run them, also these.

MIT licence, see `LICENSE`. Guide: https://zhaoyang.fr/guides/claude-3d/

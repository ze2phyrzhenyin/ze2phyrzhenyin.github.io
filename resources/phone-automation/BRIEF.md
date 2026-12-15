# /guides/phone-automation/ · brief

Owner request 2026-12-15, about the REX Research Kit (two decision reports on used-phone inspection
automation and on open-source arms / 3D printing, 64 + 147 records, calculators, letters):
「好好做一个无 ai 味道、清晰完整牛逼、让人觉得一个报告网站还能这么玩的。动画交互 3D 希望做得特别好，
让人特别喜欢看，内容还特别全，发挥天马行空的想象力」, then 「跳脱出很多框架来设计」「无限的想象」
「但要结合内容」「你有最高决策权」.

## The idea

The report is about a test station that handles one phone at a time and writes a result code for every
step. The page is built the same way.

- The hero is that station in 3D (true iPhone 14 Pro Max proportions, plug slide, side pusher, stylus
  gantry, top camera, tray). On load it runs the report's own example record, sample L014: the plug goes
  in (PASS), the adapter powers it (PASS), the computer waits for trust (BLOCKED), the touch grid never
  runs (BLOCKED). The run log ends on « 部分完成 », which is the report's main lesson: untested is not passed.
- The same canvas follows the reader into the module chapters (pick, plug, button, touch): it moves to the
  sticky column and the camera goes to the module being read.
- Each module has one thing to try, built from the report's own claims: insert a plug with an offset and
  see the feed stop on early contact; hold the side button and see the four timestamps; draw on a screen
  with a hidden dead band that the nine-point check misses and the snake path finds.
- Part II uses the real SO-101 follower (URDF + Apache-2.0 meshes at the commit the report measured):
  reach and payload move the arm and the shoulder torque against the ST3215 ratings; the parts explode
  with the measured volumes; the 11-file Ender plate grows layer by layer with the four slice scenarios.
- Numbers that the report computes are recomputed in the page (payback table, 98 phones a day, 200 000
  phones for the arm increment, zero-failure bound, make-or-buy crossings at 10 / 31 / 7 plates).
- Look: an engineering sheet. Paper, hairlines, dimension lines for key sizes, mono figures, one signal
  orange; result-code colours only where result codes appear. Dark mode is graphite.

## Rules kept

- no-ai-flavor skill: no line under a heading, no eyebrow labels, no slogans, no em dash, buttons are verb +
  object, no count-up numbers, no scroll fades. Motion comes from the content (the run, the plug, the arm).
- Public page: nothing about who asked, no sending or contact status, no « 你 ». Simulated figures carry a
  small « 示意 » tag. Sources stay clickable.
- Speed: static HTML text first; 3D code (three.js tree-shaken) and meshes load after the first screen,
  the arm meshes only near part II. Rendering is on demand and stops off screen.
- zh / en / fr, same structure; Chinese is the source.

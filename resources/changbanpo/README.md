# 拆桥（/guides/changbanpo/）

- `text.mjs`：三种语言的正文。`findings.json`：查到的资料，每条有原句和网址。`credits.json`：图和声音的作者、许可。
- `node resources/changbanpo/build.mjs`：出 zh、en、fr 三页和根目录的跳转。标题字体换了字才要 `PYFTSUBSET`、`NOTO_BLACK` 两个环境变量。
- `python3 resources/changbanpo/pics.py <VR 项目文件夹>`：把老照片和剧照转成 webp，尺寸写进 `sizes.json`。
- VR 在自己的项目里，`npx vite build --outDir 出站` 以后整个拷到 `public/guides/changbanpo/vr/`；`vite.page.js` 出 `assets/arrange.js` 和 `assets/drums.js`。
- 总页卡片图：`GUIDE_URL` 指到本地，跑 `resources/guides-hub/shots.mjs --only guides-changbanpo`。

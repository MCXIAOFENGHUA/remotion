# remotion-starter

做科普片用的 Remotion 工程。目标是：本地随便改，云端稳定出片。

## 结构

```
src/index.tsx                 所有镜头的注册表（id 就是渲染时的 composition）
src/config.ts                 尺寸 / 帧率 / 色板 / 字体，改这里全片生效
src/Demo.tsx                  自检镜头，不依赖素材，验证云端链路
src/components/FadeIn.tsx     淡入上浮的通用包裹器
src/components/Caption.tsx    底部字幕，[方括号] 标记高亮词
src/scenes/Intro.tsx          封面镜头
src/scenes/Bullets.tsx        要点镜头
.github/workflows/render.yml  云端渲染
```

## 现有镜头

| id | 尺寸 | 时长 | 可传参数 |
|---|---|---|---|
| Intro | 1920x1080 | 10s | title, subtitle |
| Bullets | 1920x1080 | 14s | heading, items[], caption |
| Demo | 1280x720 | 5s | 无（自检用） |

## 本地

```sh
npm install
npm run studio            # 打开 Remotion Studio 调画面
npm run render:intro      # 出片到 out/Intro.mp4
```

## 云端出片

仓库页面 → Actions → Render → Run workflow：

- composition：Intro / Bullets / Demo
- scale：1 出 1080p，0.5 出 540p 预览（快很多，先看节奏用这个）
- props：留空用默认文案；要改文字就传 JSON，比如 {"title":"核能","subtitle":"本质还是烧水"}

跑完在任务页底部 Artifacts → video 下载。

## 加一个新镜头

1. 在 src/scenes/ 建个组件，props 写成 export type XxxProps = {...}
2. 在 src/index.tsx 里加一个 Composition，写好 id、尺寸、时长、defaultProps
3. 本地 npm run studio 看效果，云端选这个 id 出片

## 已知约束

- 私有仓库的免费 runner 是 2 核，并发超过核数 Remotion 会直接报错退出；工作流已按 nproc 自动取。
- 中文必须有 fonts-noto-cjk，工作流里已装；本地缺字就自己装一下。
- 现在没有 package-lock.json，用 npm install 装依赖（每次结果可能不同）。要固定就提交 lock 文件并改用 npm ci 加缓存。
- 不要用 push 触发渲染，改一行代码就烧一个任务不值得。

# remotion-starter

最小可渲染的 Remotion 工程，唯一目标：**云端能稳定出片**。

## 结构

```
src/index.tsx      注册 Composition（id = Demo）
src/Demo.tsx       镜头本体，不依赖外部素材和字体
remotion.config.ts 全局配置（软件渲染 swangle）
.github/workflows/render.yml  云端渲染流程
```

## 本地

```sh
npm install
npm run studio   # 预览
npm run render   # 出片到 out/video.mp4
```

## 云端出片

仓库页面 → Actions → **Render** → Run workflow：

- `composition` 填 Composition ID，默认 `Demo`
- `scale` 填 `1` 出原尺寸，填 `0.5` 出半尺寸预览（快很多）

跑完在任务页底部 **Artifacts → video** 下载。

## 已知约束

- 私有仓库的免费 runner 是 **2 核**，并发值不能超过核数，否则 Remotion 直接报错退出（工作流里已按 `nproc` 自动取）。
- 没有 lock 文件时用 `npm install`，依赖不固定；要固定就提交 `package-lock.json` 并改用 `npm ci`。

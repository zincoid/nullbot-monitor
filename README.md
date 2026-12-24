# NullBot Monitor

NullBot Monitor 是 NullBot 的桌面监控工具，基于 **Electron、Vue 3 和 STOMP WebSocket**。它可以接收 NullBot 的实时日志、查看连接状态，并通过控制台调用机器人指令。窗口支持置顶、迷你模式和透明度调节。

[后端仓库](https://github.com/Zincoid/nullbot-backend) · [管理前端](https://github.com/Zincoid/nullbot-frontend)

## 本地启动

准备 Node.js 和 npm，先启动 NullBot 后端及其 WebSocket 服务。在监控项目根目录执行以下命令。

```sh
npm ci
npm run electron:serve
```

打开监控窗口里的设置，填写日志服务的 WebSocket 地址和登录 NullBot 管理前端后取得的 Token，保存后点击连接。通过反向代理访问时，常用路径为 `/ws`，协议和端口以实际部署为准。

## 构建

```sh
npm run electron:build
```

Windows 打包优先复用已安装且版本一致的 Electron。构建产物写入 `dist_electron/`。如需在 Windows 上验证免安装的构建版本，可运行以下命令。

```sh
npm run electron:build -- --win --dir --publish never
```

仅预览网页界面时可以运行 `npm run serve`。窗口控制功能需要在 Electron 中使用。

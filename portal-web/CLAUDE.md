# CLAUDE

## 公共样式

  本项目将以下样式提取为公共样式，如有需要可直接引用，无须重新写样式

- text-overflow-x(x可以使用任何数字)。描述：文字限制行数，超出显示省略号

## 公共函数
本项目已将以下函数提取为公共函数，如有需要可直接引入，无须重新写函数
- autoNavigate。描述：路由跳转、跳转新窗口、打开链接等

## 图标引入

    本项目已引入@nuxt/icon功能，如有使用图标的地方，可直接使用。引入图标素材参考：[https://icones.js.org/]

## 常规开发规范

### 鼠标悬浮要有动效，如
- 缩放：hover:transform-scale-102 
- 鼠标变小手：cursor-pointer

## 请求调用
- 外部接口调用统一使用useSimpleFetch
- server里面的接口调用统一使用$fetch

## 项目启动
- node版本依赖：22.21.0
- 包管理器：pnpm
- 本地调试启动：pnpm run dev
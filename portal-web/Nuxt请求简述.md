## Nuxt 请求策略梳理

- **核心结论**
  - `$fetch`：通用请求工具，返回 Promise，不创建响应式状态；适合一次性、跨项目、store、事件处理、服务端调用等场景。
  - `useFetch`：组合式请求工具，在组件上下文中使用，返回 `{ data, pending, error }` 等 `ref`，支持 SSR 预取；适合页面/组件渲染依赖的数据。

- **使用场景**
  - 用 `$fetch`：按钮请求验证码、提交表单、调用外部服务、本项目 `server/api` 接口的 store/middleware 访问、服务端中间层。
  - 用 `useFetch`：页面/组件首屏数据、需要响应式的 loading/error 状态、SSR 预取、组合式复用（封装 `useUserProfile` 等）。

- **`useSimpleFetch` 设计**
  - 定位：一次性请求工具，统一自动附带 token、拦截器、错误处理。
  - 逻辑：无论前后端，全部走 `$fetch`；基于 `config.public.apiBase` 自动补 `baseURL`；对响应结构做 `code`/`data` 校验。
  - 场景：验证码刷新、store 中的登录注册、服务端调用第三方 API 等。

- **封装建议**
  - `useFetch` 本身功能完备，一般无需封装；若需做 UI 方案（统一 loading/error 处理），可封装上层 composable。
  - 封装 `$fetch` 适合注入认证头、错误上报、业务协议转换、资产中心调用等横切逻辑。
  - 对外服务统一封装时，倾向 `$fetch`，保留响应式处理给真正需要的 `useFetch`。

- **快速判断**
  - “只要结果” → `$fetch`
  - “要响应式状态和 SSR” → `useFetch`

- **后续参考**
  - Nuxt 官方文档：Data Fetching (useFetch / useAsyncData)
  - ofetch 文档：客户端和服务端统一的 Fetch 工具
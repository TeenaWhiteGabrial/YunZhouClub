## Nuxt 代理与数据请求最佳实践

- **统一入口策略**  
  - 浏览器端请求尽量使用相对路径，先到 Nuxt，再决定是否代理或内部处理。  
  - 生产/测试/开发保持一致的访问方式，避免跨域与环境差异。

- **代理实现结构**  
  - `server/config.ts`：集中维护代理配置表，结构类似 Nuxt2 `proxy`，前缀→目标地址，可按环境变量切换。  
  - `server/middleware/proxy.ts`：读取配置并执行转发，支持去除前缀、修改 Host、控制开关，并输出 `[proxy]` 日志识别命中情况。  
  - 注意：若同时存在 `nitro.devProxy`，该配置会在 dev 环境优先生效，可能抢先处理路径并绕过自定义中间件；需要时请移除或禁用。

- **请求封装 `useSimpleFetch`**  
  - 默认使用 `useFetch`（加相对路径）以复用 SSR 数据、响应式状态、缓存，并确保命中代理。  
  - 当 `addBaseUrl: true` 时，使用 `$fetch` 直连第三方或外部接口，不再走代理。  
  - 在服务端上下文（`server/api`、`server/routes`、`server/middleware`）中，如需相同逻辑可传入相对路径继续使用封装，或者直接调用 `$fetch`。

- **`useFetch` 与 `$fetch` 选型**  
  - `useFetch`：适合组件/页面中需要响应式、SSR 预取、缓存的场景，必须在 Nuxt 运行上下文内。  
  - `$fetch`：纯粹的 HTTP 客户端，适合工具函数、服务端中间层、直连第三方等不需要响应式的场景。  
  - 在自定义封装中通过参数决定使用何种方式，以适配不同需求。

- **日志与调试**  
  - `server/middleware/proxy.ts` 输出 `[proxy] METHOD /path -> targetURL`，便于确认请求是否命中代理。  
  - 若日志未出现但希望命中自定义代理，请检查是否被 `nitro.devProxy` 或其它中间层优先处理。

- **环境变量与安全**  
  - 把真实后端地址放在私有 `runtimeConfig` 或 `.env` 中（如 `NUXT_PROXY_PROD_API`），避免暴露，同时便于不同环境切换。  
  - `public` 配置仅保留确需暴露给浏览器的字段（例如真正需要直连的第三方地址）。

- **后续建议**  
  - 修改代理配置后需重启 dev server。  
  - 在浏览器 Network 面板确认请求命中 Nuxt（同源地址），并观察日志验证转发。  
  - 如果生产环境也需要代理，可在服务器层（Nginx 等）或 Nuxt 服务器中沿用同样的逻辑，保持行为一致。

该方案兼顾 Nuxt 3/4 的架构特点，实现与 Nuxt2 `proxy` 类似的可配式代理能力，同时保留 SSR 与响应式数据的优势。
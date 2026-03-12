# TODO - 待完善事项

## 📋 项目总结

这是一个基于 **Nuxt 4** 的企业级网站模板项目，采用现代化技术栈，支持动态主题、微前端、多种登录方式等功能。

**技术栈：**
- 框架：Nuxt 4 + Vue 3 + TypeScript
- UI 组件：Element Plus
- 状态管理：Pinia + pinia-plugin-persistedstate
- 样式：UnoCSS
- 图标：@nuxt/icon
- 微前端：@micro-zoe/micro-app

---

## ⏳ 待办事项清单

### 高优先级

- [ ] **Docker 部署配置** - 添加 Dockerfile 和 docker-compose.yml

### 中优先级

- [ ] **移除未使用的 `better-sqlite3` 依赖** - 需确认 `@nuxt/content` 是否需要
- [ ] **实现或移除空函数** - 检查并清理无用代码
- [ ] **创建 `.env.example` 模板** - 方便新成员快速配置环境

### 低优先级（建议项）

- [ ] **404 页面优化** - 当前 `error.vue` 使用默认页面，可自定义设计
- [ ] **SEO 优化** - 添加 `@nuxtjs/seo` 模块
- [ ] **性能监控** - 添加前端监控（如 Sentry）
- [ ] **国际化支持** - 如需多语言可添加 `@nuxtjs/i18n`
- [ ] **API 类型生成** - 如有 Swagger/OpenAPI 可自动生成类型
- [ ] **单元测试** - 添加 Vitest 测试框架
- [ ] **E2E 测试** - 添加 Playwright/Cypress 测试

---

## 📁 项目结构

```
E:\Template\industrial-vitesse-web-demo
├── app/                      # 应用主目录
│   ├── components/           # Vue 组件
│   ├── composables/          # 组合式函数
│   ├── layouts/              # 布局组件
│   ├── pages/                # 页面组件
│   ├── plugins/              # 插件
│   ├── stores/               # Pinia 状态管理
│   ├── utils/                # 工具函数
│   └── assets/               # 静态资源
├── server/                   # 服务端代码
│   ├── api/                  # API 路由
│   └── middleware/           # 中间件
├── shared/                   # 共享代码
│   └── types/                # TypeScript 类型定义
├── modules/                  # Nuxt 模块
│   └── theme/                # 主题模块
├── docs/                     # 文档
└── .env.*                    # 环境配置
```

**优点:**
- 目录结构清晰 (app/, server/, shared/)
- 类型定义集中管理 (shared/types/)
- Composables 模式复用逻辑
- 组件按功能模块划分

**不足:**
- 缺少测试目录
- 文档不完整

---

## 📝 环境配置说明

| 配置文件 | 用途 |
|---------|------|
| `.env.localdev` | 本地开发环境 |
| `.env.devtest` | 开发测试环境 |
| `.env.test` | 测试环境 |
| `.env.production` | 生产环境 |
| `.env.example` | 环境配置模板（待创建） |

---

*最后更新：2026-03-10*

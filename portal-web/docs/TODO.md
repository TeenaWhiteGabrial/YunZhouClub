# TODO - 待完善事项

## 📋 项目总结

这是一个基于 **Nuxt 4** 的企业级网站模板项目，采用现代化技术栈，支持动态主题、微前端、多种登录方式等功能。

---

## 🗑️ 建议删除的内容

| 文件/代码 | 原因 |
|-----------|------|
| `app/components/Tools/ZoneSelect.vue` | 区域选择器组件，如果项目不需要选址功能可删除 |
| `app/components/Tools/ImageUpload.vue` | 图片上传组件，如果后台管理功能不多可删除 |
| `app/pages/micro-pages/provider-work-bench.vue` | 微前端示例页面，如果不需要微前端可删除 |
| `server/api/theme/config.post.ts` | 主题更新接口，如果主题只读不需要更新可删除 |
| `modules/` 目录 | 当前为空，如无自定义模块可删除 |
| `app/utils/jsencrypt.ts` | 如果不需要 RSA 加密登录可删除 |
| `app/utils/components.ts` | 组件映射表，目前只有 Banner，可考虑简化 |
| `server/mock/default.config.ts` | Mock 配置，如果对接真实 API 可删除 |

---

## ⚠️ 需要完善/修复的问题


### 1. 环境变量不完整
- **问题**: `.env.production` 中 `NUXT_SUPPLIER_MICRO_URL` 未定义但代码中有引用
- **解决方案**: 添加以下配置到各环境配置文件：

```bash
# 服务商工作台微前端地址
NUXT_SUPPLIER_MICRO_URL = 'http://localhost:5173/'
```

### 3. 类型定义缺失
- **位置**: `app/composables/useTheme.ts`
- **问题**: 使用了 `defaultTheme` 却未定义

### 4. 错误处理不统一
- **位置**: `app/composables/useCustomFetch.ts`
- **问题**: `useSimpleFetch` 返回错误对象格式不统一 (`code: 500` vs 抛出错误)

### 5. 登录状态判断冗余
- **位置**: `app/utils/auth.ts`
- **问题**: `goLoginPage` 中的登录逻辑可统一

### 6. 未使用的依赖
- **问题**: `better-sqlite3` 依赖未见使用场景

### 7. CSS 复位文件
- **位置**: `app/assets/css/reset.css`
- **建议**: 检查是否必要

### 8. 未实现的空函数
- **位置**: `app/utils/auth.ts`
- **问题**: `maxkeyGatewayLoginAbout` 和 `maxkeyUocLoginAbout` 函数部分实现

### 9. 环境变量管理
- **建议**: 添加 `.env.example` 模板文件

### 10. 类型安全问题
- **位置**: `app/pages/index.vue`
- **问题**: `componentType` 的 `props` 为 `any` 类型

---

## 📝 建议添加的功能

1. **404 页面优化** - 当前 `error.vue` 使用默认页面，可自定义设计
2. **SEO 优化** - 添加 `@nuxtjs/seo` 模块
3. **性能监控** - 添加前端监控（如 Sentry）
4. **国际化支持** - 如需多语言可添加 `@nuxtjs/i18n`
5. **API 类型生成** - 如有 Swagger/OpenAPI 可自动生成类型
6. **单元测试** - 添加 Vitest 测试框架
7. **E2E 测试** - 添加 Playwright/Cypress 测试

---

## 📁 项目结构评价

**优点:**
- 目录结构清晰 (app/, server/, shared/)
- 类型定义集中管理 (shared/types/)
- Composables 模式复用逻辑
- 组件按功能模块划分

**不足:**
- app/ 目录下层级可再细化
- 静态资源和图片可分类更细
- 缺少测试目录
- 文档不完整

---

## 🔧 待办事项清单

- [ ] 修复 `nuxt.config.ts` 中的拼写错误
- [ ] 添加 `NUXT_SUPPLIER_MICRO_URL` 到所有环境配置文件
- [ ] 定义 `defaultTheme` 常量
- [ ] 统一错误处理格式
- [ ] 重构登录状态判断逻辑
- [ ] 移除未使用的 `better-sqlite3` 依赖
- [ ] 审查 `reset.css` 的必要性
- [ ] 实现或移除空函数
- [ ] 创建 `.env.example` 模板
- [ ] 修复 `index.vue` 类型安全问题

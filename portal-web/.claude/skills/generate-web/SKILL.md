---
name: generate-web
description: 根据产品功能文档和接口文档，在指定项目的基础上，生成 Web 应用代码
---

# generate-web Skill

## 前置说明

指定web项目路径的根目录下，有.CLAUDE.md文档，需要先阅读该文档，以便更好地生成符合项目要求的代码。

## 功能说明

根据产品功能文档和接口文档，在指定项目的基础上，自动实现功能代码。适用于快速搭建前端页面和接口。

## 触发命令

```
/generate-web <产品功能文档路径> <接口文档路径> <指定web项目路径>
```

## 执行步骤

### Step 0: 文档分析

1. **阅读需求文档**，理解：
   - 用户角色和权限体系
   - 功能模块划分
   - 页面结构和原型
   - 其他注意事项

2. **阅读接口文档**，提取：
   - 接口规范（基础路径、认证方式、响应格式）
   - 模块分类（如认证、用户、业务模块等）
   - 每个接口的：路径、方法、参数、响应结构、字段说明

---

### Step 1: 生成类型定义（优先）

**在生成代码前，先整理所有类型定义**

1. 分析接口文档中的所有数据类型
2. 在 `shared/types` 目录下创建功能代码类型定义文件
3. 按模块分类组织类型文件

**类型文件组织**：

比如：

```
shared/types/
├── response.ts        # 通用响应类型（已存在）
├── auth.ts            # 认证相关类型（已存在）
├── user.ts            # 用户中心类型
├── policy.ts          # 政策管理类型
├── knowledge.ts       # 知识管理类型
├── search.ts          # 搜索模块类型
├── community.ts       # 技术交流类型
├── system.ts          # 系统管理类型
└── stats.ts           # 数据统计类型
```

**类型定义规范**：

比如：

```typescript
// shared/types/policy.ts
/**
 * 政策详情
 */
export interface Policy {
  id: string
  title: string
  docNumber: string
  department: string
  categoryId: string
  categoryName: string
  region: string
  publishDate: string
  content: string
  summary?: string
  attachments?: Attachment[]
  interpretation?: PolicyInterpretation
  viewCount: number
  downloadCount: number
  isFavorited: boolean
}

/**
 * 政策列表查询参数
 */
export interface PolicyListParams {
  categoryId?: string
  region?: string
  department?: string
  keyword?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  page?: number
  pageSize?: number
}
```

---

### Step 2: 生成接口和 Mock 数据

1. 按模块在 `server/api` 目录下创建接口文件
2. 在 `server/mock` 目录下创建对应的 mock 数据文件
3. 所有接口都使用 server/api + server/mock 的方式处理（前端项目调试）

**接口文件规范**：
- 目录结构按模块划分：`server/api/module-name/`
- 文件命名：`[resource].[method].ts`，如 `auth.login.post.ts`、`user.profile.get.ts`
- 导入类型：`import type { xxx } from '~~/shared/types/xxx'`
- 返回格式：使用 `ApiResponse<T>` 包装

**目录结构举例**：
```
server/api/
├── auth/
│   ├── callback.get.ts      # OAuth 回调
│   └── logout.post.ts       # 退出登录
├── user/
│   ├── profile.get.ts       # 获取用户信息
│   ├── profile.post.ts      # 更新用户信息
│   └── favorites.get.ts     # 获取收藏列表
├── portal/
│   ├── policies.get.ts      # 政策列表
│   ├── policies-detail.get.ts # 政策详情
│   └── carousel.get.ts      # 轮播数据
└── admin/
    ├── policies/
    │   ├── list.get.ts      # 政策列表
    │   ├── create.post.ts   # 创建政策
    │   └── update.post.ts   # 更新政策
    └── policy-categories/
        └── list.get.ts      # 分类列表
```

**Mock 数据规范**：
- 文件命名：`[module].mock.ts`
- 导出数据结构清晰，包含完整的模拟数据
- 支持分页、筛选等功能的模拟

---

### Step 3: 创建 Composables 统一调用

**按模块创建接口调用封装**

以下为举例：

```
composables/
├── useAuth.ts           # 认证相关
├── useUser.ts           # 用户相关
├── usePolicy.ts         # 政策相关
├── useKnowledge.ts      # 知识相关
├── useSearch.ts         # 搜索相关
├── useCommunity.ts      # 技术交流相关
└── useSystem.ts         # 系统管理相关
```

**示例**：
```typescript
// composables/usePolicy.ts
import type { Policy, PolicyListParams, PolicyListResponse } from '~~/shared/types/policy'

export function usePolicy() {
  /**
   * 获取政策列表（门户）
   */
  const getPolicyList = (params: PolicyListParams) =>
    useSimpleFetch<PolicyListResponse>('/portal/policies', { query: params })

  /**
   * 获取政策详情
   */
  const getPolicyDetail = (id: string) =>
    useSimpleFetch<Policy>(`/portal/policies/${id}`)

  return {
    getPolicyList,
    getPolicyDetail
  }
}
```

---

### Step 4: 实现功能页面

**页面组织**：
```
app/pages/
├── index.vue                    # 首页
├── login/index.vue              # 登录页
├── policy/
│   ├── index.vue                # 政策列表
│   └── [id].vue                 # 政策详情
├── knowledge/
│   ├── index.vue                # 知识列表
│   └── [id].vue                 # 知识详情
├── community/
│   ├── practice/                # 实践分享
│   └── question/                # 技术问答
└── admin/                       # 管理后台
    ├── dashboard/               # 控制台
    ├── policy/                  # 政策管理
    ├── knowledge/               # 知识管理
    └── system/                  # 系统设置
```

**组件抽离规范**：
- 首页大组件 → `components/Home/[ComponentName].vue`
- 通用可复用组件 → `components/Tools/[ComponentName].vue`
- 业务组件 → `components/[ModuleName]/[ComponentName].vue`
- 布局组件 → `components/Layout/[ComponentName].vue`

**组件目录结构示例**：
```
components/
├── Home/
│   ├── Banner.vue               # 首页轮播
│   ├── PolicyCarousel.vue       # 政策速递
│   ├── RecommendList.vue        # 推荐列表
│   └── NoticeBoard.vue          # 通知公告
├── Tools/
│   ├── ImageUpload.vue          # 图片上传（已有）
│   ├── ZoneSelect.vue           # 区域选择（已有）
│   └── RichTextEditor.vue       # 富文本编辑器
├── Policy/
│   ├── PolicyCard.vue           # 政策卡片
│   ├── PolicyFilter.vue         # 政策筛选
│   └── InterpretationCard.vue   # 图文解读卡片
└── Layout/
    ├── PageHeader.vue           # 页面头部
    └── Pagination.vue           # 分页器
```

---

## 开发规范

### 1. 接口调用

- **必须使用** `useSimpleFetch` 进行接口调用
- 不要直接使用 `$fetch` 或 `fetch`
- 外部接口使用 `useSimpleFetch`，内部 server 接口使用 `$fetch`

```typescript
// ✅ 正确 - 外部接口
const { data, code, message } = await useSimpleFetch('/api/user/list')

// ✅ 正确 - 内部 server 接口
const data = await $fetch('/api/xxx')

// ❌ 错误
const data = await $fetch('/api/user/list')
```

### 2. 公共组件使用

需要以下功能时，优先使用 `components/Tools` 下的公共组件：

| 功能 | 组件 | 路径 |
|------|------|------|
| 图片上传 | ImageUpload | `~/app/components/Tools/ImageUpload.vue` |
| 区域选择 | ZoneSelect | `~/app/components/Tools/ZoneSelect.vue` |
| 富文本编辑 | RichTextEditor | `~/app/components/Tools/RichTextEditor.vue` |

### 3. 公共函数使用

在实现功能前，先检查是否已有公共函数：

**检查位置**：
- `app/utils/common.ts` - 通用工具函数
- `app/utils/auth.ts` - 认证相关
- `app/utils/token.ts` - Token 相关
- `app/composables/` - 组合式函数

**已有公共函数**：
- `autoNavigate(url, config)` - 智能路由跳转
- `goToHome()` - 跳转首页
- `handleDataGet(way, apiPath, resourceType, staticData, length)` - 数据获取处理
- `goLoginPage()` - 跳转登录页
- `goLogout()` - 退出登录

### 4. Composables 组织

**封装原则**：
- 每个模块对应一个 composable 文件
- 统一在 `composables/[module].ts` 中导出模块内所有接口调用
- 页面中通过 `const { xxx } = useXxx()` 方式调用

### 5. 代码风格

- 使用 `setup` 语法糖：`<script setup lang="ts">`
- 类型定义使用 `interface` 而非 `type`（除非需要联合类型）
- 变量命名使用驼峰式
- 组件命名使用 PascalCase
- 文件命名使用 kebab-case

### 6. 样式规范

- 使用 Tailwind CSS 原子类优先
- 组件样式使用 `<style scoped>`
- 公共样式提取到 `app/assets/css`（如需）

**hover 动效要求**：
- 可点击元素必须添加 `cursor-pointer`
- 悬浮时添加缩放效果：`hover:transform hover:scale-102`


---

## 检查清单

生成完成后，确保：

### 文档分析
- [ ] 已完整阅读需求文档，理解项目目标和功能模块
- [ ] 已完整阅读接口文档，提取所有接口和类型定义

### 类型定义
- [ ] 所有类型已整理到 `shared/types/` 按模块分类
- [ ] 类型字段与接口文档保持一致
- [ ] 添加了必要的 JSDoc 注释

### 接口和 Mock
- [ ] 所有接口已在 `server/api/[module]/` 创建
- [ ] 所有 mock 数据已在 `server/mock/` 创建
- [ ] 接口返回类型正确引用 `ApiResponse<T>`

### Composables
- [ ] 按模块创建了 composables 文件
- [ ] 封装了统一的接口调用方法

### 页面和组件
- [ ] 页面组件已创建并可正常访问
- [ ] 首页组件已抽离到 `components/Home`
- [ ] 业务组件按模块组织到 `components/[ModuleName]`
- [ ] 权限控制已实现

### 代码规范
- [ ] 接口调用使用 `useSimpleFetch`
- [ ] 公共组件使用 `components/Tools` 下的组件
- [ ] 复用了已有的公共函数
- [ ] 代码符合项目规范（命名、注释、样式）

---

## 注意事项

1. **类型优先** - 先整理类型定义，再开发功能
2. **模块划分** - 按功能模块组织代码，保持清晰的目录结构
3. **复用优先** - 优先使用已有公共组件和函数
5. **错误处理** - 接口调用要处理异常情况
6. **中文注释** - 关键逻辑添加中文注释说明

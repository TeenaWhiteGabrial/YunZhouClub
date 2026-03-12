# generate-web Skill

根据需求文档和接口文档，自动生成 Web 应用代码。

## 使用方法

```bash
/generate-web <需求文档路径> <接口文档路径>
```

## 生成内容

| 步骤 | 内容 | 输出位置 |
|------|------|---------|
| Step 0 | 文档分析 | 理解项目结构和接口规范 |
| Step 1 | 类型定义 | `shared/types/` |
| Step 2 | 接口和 Mock | `server/api/`、`server/mock/` |
| Step 3 | Composables | `composables/` |
| Step 4 | 页面和组件 | `app/pages/`、`components/` |

## 文档要求

### 需求文档

应包含以下内容：
- 项目概述和目标
- 用户角色和权限体系
- 功能模块划分
- 页面结构和原型设计

### 接口文档

应包含以下内容：
- 接口规范（基础路径、认证方式、响应格式）
- 模块分类（认证、用户、业务模块等）
- 每个接口的详细信息：
  - 路径和方法
  - 请求参数
  - 响应数据结构
  - 字段定义说明

## 生成示例

### 政策管理模块

**输入**：
- 需求文档：政策中心功能说明
- 接口文档：政策相关接口（列表、详情、管理等）

**输出**：
```
shared/types/policy.ts          # 政策类型定义
server/api/portal/policies.get.ts    # 门户政策列表接口
server/api/admin/policies/*.ts       # 管理后台政策接口
server/mock/policy.mock.ts      # 政策模拟数据
composables/usePolicy.ts        # 政策接口调用封装
app/pages/policy/index.vue      # 政策列表页
app/pages/policy/[id].vue       # 政策详情页
components/Policy/*.vue         # 政策相关组件
components/Home/PolicyCarousel.vue  # 首页政策轮播
```

## 目录结构

```
skills/generate-web/
├── CLAUDE.md          # Skill 核心配置
├── README.md          # 使用说明
├── docs-template.md   # 文档编写模板
└── examples/          # 示例（可选）
```

## 注意事项

1. 确保需求文档和接口文档结构完整
2. 接口文档应包含所有模块的接口定义
3. 类型定义与接口文档保持一致
4. 生成后请检查代码是否符合预期

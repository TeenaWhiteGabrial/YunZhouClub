# 知识库管理系统

> 政策驱动型知识库管理平台 - 重前端、轻后端

---

## 项目简介

本平台面向企业和开发者，提供政策信息推送、技术文档管理、知识搜索与文化交流服务。

**架构策略**：重前端、轻后端。前端聚焦用户体验与功能展示，后端仅提供基础数据支撑。

---

## 文档目录

| 文档 | 说明 |
|------|------|
| [需求分析与概要设计](./docs/需求分析与概要设计.md) | 项目背景、用户角色、功能需求、原型设计 |
| [技术实现方案](./docs/技术实现方案.md) | 技术栈、数据库设计、API 接口、环境搭建 |
| [前端开发规范](./docs/前端开发规范.md) | 前端代码规范、组件开发、状态管理、安全规范 |
| [原始需求](./docs/原始需求.md) | 原始需求文档（未修改） |

---

## 快速开始

### 前端项目

```bash
# 创建项目
npm create vite@latest frontend -- --template vue
cd frontend

# 安装依赖
npm install

# 安装额外依赖
npm install vue-router pinia element-plus axios dayjs

# 启动开发服务器
npm run dev
```

### 后端项目（开发阶段）

```bash
# 创建项目
mkdir backend && cd backend
npm init -y

# 安装依赖
npm install express better-sqlite3 cors jsonwebtoken

# 启动服务
node server.js
```

---

## 技术栈

### 开发阶段

| 层次 | 技术 |
|------|------|
| 前端 | Vue3 + Vite + Element Plus |
| 状态管理 | Pinia |
| 后端 | Node.js + Express |
| 数据库 | SQLite |

### 生产阶段（其他团队）

| 层次 | 技术 |
|------|------|
| 后端 | Spring Boot 3.x |
| 数据库 | MySQL 8.0 |
| 搜索引擎 | Elasticsearch 8.x |
| 缓存 | Redis 7.x |

---

## 项目结构

```
YunZhouClub/
├── docs/                   # 文档目录
│   ├── 原始需求.md
│   ├── 需求分析与概要设计.md
│   ├── 技术实现方案.md
│   └── 前端开发规范.md
├── templates/              # 项目模板配置
│   ├── package.json
│   ├── vite.config.js
│   ├── .eslintrc.cjs
│   ├── .prettierrc
│   └── .vscode/settings.json
├── CLAUDE.md               # Claude Code 开发指令
└── README.md               # 本文件
```

---

## 开发规范

请参考 [前端开发规范](./docs/前端开发规范.md)，核心要点：

- 使用 `<script setup>` 语法
- 组件名使用 PascalCase
- Props 完整定义（类型 + 默认值）
- 使用 Pinia 管理状态
- API 模块化组织
- 遵循安全最佳实践

---

## 实施计划

| 阶段 | 周期 | 内容 |
|------|------|------|
| 一期 | 2 周 | 项目搭建 + 政策管理页面 |
| 二期 | 2 周 | 知识管理 + 文档管理页面 |
| 三期 | 2 周 | 搜索页面 + 问答社区页面 |
| 四期 | 1 周 | UI 优化 + 交互完善 |

---

## 许可证

Copyright © 2026

/**
 * 知识管理相关 Mock 数据
 */

export const knowledgeMockData = {
    /** 知识分类 */
    categories: {
        projectStage: [
            { id: 'ps001', name: '需求阶段' },
            { id: 'ps002', name: '设计阶段' },
            { id: 'ps003', name: '开发阶段' },
            { id: 'ps004', name: '测试阶段' },
            { id: 'ps005', name: '运维阶段' }
        ],
        productModule: [
            { id: 'pm001', name: '用户模块' },
            { id: 'pm002', name: '订单模块' },
            { id: 'pm003', name: '支付模块' },
            { id: 'pm004', name: '商品模块' },
            { id: 'pm005', name: '库存模块' }
        ],
        techStack: [
            { id: 'ts001', name: 'Vue' },
            { id: 'ts002', name: 'React' },
            { id: 'ts003', name: 'Spring Boot' },
            { id: 'ts004', name: 'Docker' },
            { id: 'ts005', name: 'Kubernetes' }
        ],
        language: [
            { id: 'lang001', name: 'JavaScript' },
            { id: 'lang002', name: 'TypeScript' },
            { id: 'lang003', name: 'Java' },
            { id: 'lang004', name: 'Python' },
            { id: 'lang005', name: 'Go' }
        ],
        docType: [
            { id: 'dt001', name: '技术方案' },
            { id: 'dt002', name: 'API 文档' },
            { id: 'dt003', name: '产品白皮书' },
            { id: 'dt004', name: '架构设计' },
            { id: 'dt005', name: '最佳实践' }
        ]
    },

    /** 知识列表数据 */
    knowledges: [
        {
            id: 'k001',
            title: '工业互联网平台技术方案设计文档',
            version: 'v2.1',
            docTypeId: 'dt001',
            docTypeName: '技术方案',
            projectStageId: 'ps002',
            projectStageName: '设计阶段',
            productModuleId: 'pm001',
            productModuleName: '用户模块',
            permissionLevel: 'engineer',
            updatedAt: '2024-01-15T10:00:00Z',
            author: {
                userId: 'u001',
                nickname: '张三'
            },
            viewCount: 1234,
            downloadCount: 234,
            hasAttachment: true
        },
        {
            id: 'k002',
            title: '统一身份认证系统 API 接口文档',
            version: 'v1.5',
            docTypeId: 'dt002',
            docTypeName: 'API 文档',
            projectStageId: 'ps003',
            projectStageName: '开发阶段',
            productModuleId: 'pm001',
            productModuleName: '用户模块',
            permissionLevel: 'developer',
            updatedAt: '2024-01-14T09:30:00Z',
            author: {
                userId: 'u002',
                nickname: '李四'
            },
            viewCount: 2345,
            downloadCount: 456,
            hasAttachment: true
        },
        {
            id: 'k003',
            title: '工业数据中台架构设计白皮书',
            version: 'v3.0',
            docTypeId: 'dt003',
            docTypeName: '产品白皮书',
            projectStageId: 'ps002',
            projectStageName: '设计阶段',
            productModuleId: 'pm005',
            productModuleName: '库存模块',
            permissionLevel: 'engineer',
            updatedAt: '2024-01-13T14:00:00Z',
            author: {
                userId: 'u003',
                nickname: '王五'
            },
            viewCount: 3456,
            downloadCount: 567,
            hasAttachment: false
        },
        {
            id: 'k004',
            title: '微服务架构下的分布式事务解决方案',
            version: 'v1.2',
            docTypeId: 'dt005',
            docTypeName: '最佳实践',
            projectStageId: 'ps003',
            projectStageName: '开发阶段',
            productModuleId: 'pm002',
            productModuleName: '订单模块',
            permissionLevel: 'engineer',
            updatedAt: '2024-01-12T16:30:00Z',
            author: {
                userId: 'u004',
                nickname: '赵六'
            },
            viewCount: 4567,
            downloadCount: 678,
            hasAttachment: true
        },
        {
            id: 'k005',
            title: '云原生应用容器化部署最佳实践',
            version: 'v2.0',
            docTypeId: 'dt005',
            docTypeName: '最佳实践',
            projectStageId: 'ps005',
            projectStageName: '运维阶段',
            productModuleId: 'pm003',
            productModuleName: '支付模块',
            permissionLevel: 'admin',
            updatedAt: '2024-01-11T11:00:00Z',
            author: {
                userId: 'u005',
                nickname: '钱七'
            },
            viewCount: 5678,
            downloadCount: 789,
            hasAttachment: true
        }
    ],

    /** 知识详情 */
    knowledgeDetail: {
        id: 'k001',
        title: '工业互联网平台技术方案设计文档',
        version: 'v2.1',
        content: `
# 工业互联网平台技术方案设计文档

## 1. 项目概述

### 1.1 项目背景

随着工业互联网的快速发展，企业对工业互联网平台的需求日益增长。本平台旨在为企业提供一站式的工业互联网解决方案，包括设备接入、数据分析、应用开发等核心能力。

### 1.2 项目目标

- 构建设备接入能力，支持百万级设备并发连接
- 提供强大数据分析引擎，支持实时和离线分析
- 打造开放的应用开发生态，支持第三方应用接入
- 确保平台安全性和可靠性，达到 99.99% 可用性

### 1.3 技术选型

| 技术领域 | 技术选型 | 说明 |
|---------|---------|------|
| 前端框架 | Vue 3 + TypeScript | 响应式设计，类型安全 |
| 后端框架 | Spring Boot 3 | 高性能，易扩展 |
| 数据库 | PostgreSQL + Redis | 关系型 + 缓存 |
| 消息队列 | Kafka | 高吞吐，分布式 |
| 容器编排 | Kubernetes | 自动化部署，弹性伸缩 |

## 2. 系统架构

### 2.1 整体架构

\`\`\`
┌─────────────────────────────────────────────────────┐
│                    用户接入层                        │
│  Web 前端 / 移动 App / 开放 API / 第三方集成          │
└─────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────┐
│                    网关服务层                        │
│   负载均衡 / 路由转发 / 认证鉴权 / 限流熔断           │
└─────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────┐
│                    业务服务层                        │
│  设备管理 / 数据采集 / 规则引擎 / 应用管理 / 用户中心  │
└─────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────┐
│                    数据服务层                        │
│   时序数据库 / 关系数据库 / 缓存 / 对象存储            │
└─────────────────────────────────────────────────────┘
\`\`\`

### 2.2 核心模块设计

#### 2.2.1 设备接入模块

\`\`\`typescript
interface DeviceConnection {
  deviceId: string
  protocol: 'MQTT' | 'HTTP' | 'TCP' | 'MODBUS'
  status: 'connected' | 'disconnected' | 'error'
  lastHeartbeat: Date
  metadata: DeviceMetadata
}

interface DeviceMetadata {
  manufacturer: string
  model: string
  firmwareVersion: string
  capabilities: string[]
}
\`\`\`

#### 2.2.2 数据采集模块

- 支持多种协议接入（MQTT、HTTP、TCP、MODBUS 等）
- 实时数据流处理
- 数据清洗和标准化
- 异常数据检测和过滤

#### 2.2.3 规则引擎模块

- 可视化规则配置
- 支持多种触发条件
- 支持多种执行动作
- 规则版本管理

## 3. 接口设计

### 3.1 设备接入 API

\`\`\`typescript
// 设备注册
POST /api/v1/devices/register
Request: {
  deviceId: string
  deviceKey: string
  metadata: DeviceMetadata
}
Response: {
  code: 200
  data: { accessToken: string, expiresAt: Date }
}

// 数据上报
POST /api/v1/devices/data/report
Request: {
  deviceId: string
  dataPoints: DataPoint[]
}
Response: {
  code: 200
  data: { success: boolean }
}
\`\`\`

### 3.2 数据分析 API

\`\`\`typescript
// 查询时序数据
GET /api/v1/analytics/time-series
Query: {
  deviceId: string
  metric: string
  startTime: Date
  endTime: Date
  aggregation: 'avg' | 'max' | 'min' | 'sum'
}
Response: {
  code: 200
  data: TimeSeriesData[]
}
\`\`\`

## 4. 安全设计

### 4.1 认证机制

- 设备认证：基于设备密钥的 JWT 认证
- 用户认证：OAuth 2.0 + JWT
- API 认证：API Key + Secret

### 4.2 数据安全

- 传输加密：TLS 1.3
- 存储加密：AES-256
- 敏感数据脱敏

### 4.3 访问控制

- RBAC 角色权限模型
- 资源级别权限控制
- 操作审计日志

## 5. 部署方案

### 5.1 环境规划

| 环境 | 用途 | 节点数 |
|-----|------|-------|
| 开发环境 | 开发测试 | 3 |
| 测试环境 | 集成测试 | 5 |
| 预发环境 | 回归验证 | 5 |
| 生产环境 | 线上服务 | 10+ |

### 5.2 资源配置

\`\`\`yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: platform-backend
spec:
  replicas: 5
  template:
    spec:
      containers:
      - name: backend
        image: platform-backend:latest
        resources:
          requests:
            memory: "2Gi"
            cpu: "1000m"
          limits:
            memory: "4Gi"
            cpu: "2000m"
\`\`\`

## 6. 监控告警

### 6.1 监控指标

- 系统指标：CPU、内存、磁盘、网络
- 应用指标：QPS、响应时间、错误率
- 业务指标：设备在线数、数据上报量、规则触发数

### 6.2 告警策略

| 指标 | 阈值 | 告警级别 |
|-----|------|---------|
| CPU 使用率 | > 80% | 警告 |
| CPU 使用率 | > 90% | 严重 |
| 错误率 | > 1% | 警告 |
| 错误率 | > 5% | 严重 |
| 响应时间 | > 1s | 警告 |
| 响应时间 | > 3s | 严重 |
`,
        docTypeId: 'dt001',
        docTypeName: '技术方案',
        projectStageId: 'ps002',
        productModuleId: 'pm001',
        techStackIds: ['ts001', 'ts003'],
        languageId: 'lang002',
        permissionLevel: 'engineer',
        permissionLevelName: '工程师',
        status: 'published',
        author: {
            userId: 'u001',
            nickname: '张三',
            avatar: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/avatar1.jpg'
        },
        attachments: [
            {
                id: 'att001',
                name: '工业互联网平台技术方案设计文档.pdf',
                url: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/knowledge001.pdf',
                size: 2048000
            },
            {
                id: 'att002',
                name: '架构设计图.png',
                url: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/arch.png',
                size: 512000
            }
        ],
        viewCount: 1235,
        downloadCount: 235,
        isFavorited: false,
        hasPermission: true
    },

    /** 版本历史 */
    versions: [
        {
            versionId: 'v003',
            version: 'v2.1',
            changeSummary: '更新第三章架构设计内容，补充接口设计说明',
            author: {
                userId: 'u001',
                nickname: '张三'
            },
            createdAt: '2024-01-15T10:00:00Z'
        },
        {
            versionId: 'v002',
            version: 'v2.0',
            changeSummary: '整体修订，更新技术选型和部署方案',
            author: {
                userId: 'u002',
                nickname: '李四'
            },
            createdAt: '2024-01-10T09:00:00Z'
        },
        {
            versionId: 'v001',
            version: 'v1.0',
            changeSummary: '初始版本',
            author: {
                userId: 'u001',
                nickname: '张三'
            },
            createdAt: '2024-01-05T14:00:00Z'
        }
    ]
}

export default knowledgeMockData

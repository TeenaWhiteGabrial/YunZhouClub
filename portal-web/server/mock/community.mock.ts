/**
 * 技术交流社区相关 Mock 数据
 */

export const communityMockData = {
    /** 实践分享列表数据 */
    posts: [
        {
            id: 'post001',
            title: '工业 AI 视觉检测项目在钢铁行业的落地实践',
            summary: '本文介绍了我们在某大型钢铁企业实施的 AI 视觉检测项目，包括项目背景、技术方案、实施过程和效果评估。通过深度学习算法，实现了钢板表面缺陷的自动检测，检测准确率达到 99.5%。',
            author: {
                userId: 'u001',
                nickname: '技术达人',
                avatar: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/avatar1.jpg'
            },
            tags: [
                { id: 'tag001', name: '工业 AI' },
                { id: 'tag002', name: '视觉检测' },
                { id: 'tag003', name: '钢铁行业' }
            ],
            viewCount: 2345,
            likeCount: 156,
            commentCount: 23,
            publishedAt: '2024-01-15T10:00:00Z'
        },
        {
            id: 'post002',
            title: '基于 Kubernetes 的工业 PaaS 平台容器化实践',
            summary: '分享我们如何将传统工业 PaaS 平台迁移到 Kubernetes 容器平台的完整过程，包括架构设计、服务拆分、CI/CD 流水线搭建、监控告警体系建立等。迁移后资源利用率提升 60%，部署效率提升 10 倍。',
            author: {
                userId: 'u002',
                nickname: '云原生爱好者',
                avatar: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/avatar2.jpg'
            },
            tags: [
                { id: 'tag004', name: 'Kubernetes' },
                { id: 'tag005', name: '容器化' },
                { id: 'tag006', name: 'DevOps' }
            ],
            viewCount: 3456,
            likeCount: 234,
            commentCount: 45,
            publishedAt: '2024-01-14T09:30:00Z'
        },
        {
            id: 'post003',
            title: '工业物联网平台百万级设备并发接入架构设计',
            summary: '详细介绍我们设计的工业物联网平台如何支撑百万级设备并发接入，包括协议适配、消息路由、数据存储、负载均衡等核心模块的设计思路和实现方案。',
            author: {
                userId: 'u003',
                nickname: '架构师老王',
                avatar: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/avatar3.jpg'
            },
            tags: [
                { id: 'tag007', name: '物联网' },
                { id: 'tag008', name: '高并发' },
                { id: 'tag009', name: '架构设计' }
            ],
            viewCount: 4567,
            likeCount: 345,
            commentCount: 67,
            publishedAt: '2024-01-13T14:00:00Z'
        },
        {
            id: 'post004',
            title: 'Vue3 + TypeScript 大型前端项目管理经验总结',
            summary: '总结在 Vue3 + TypeScript 技术栈下管理大型前端项目的经验，包括项目结构组织、组件设计规范、状态管理方案、性能优化技巧等实用内容。',
            author: {
                userId: 'u004',
                nickname: '前端小菜',
                avatar: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/avatar4.jpg'
            },
            tags: [
                { id: 'tag010', name: 'Vue3' },
                { id: 'tag011', name: 'TypeScript' },
                { id: 'tag012', name: '前端工程化' }
            ],
            viewCount: 5678,
            likeCount: 456,
            commentCount: 89,
            publishedAt: '2024-01-12T16:30:00Z'
        },
        {
            id: 'post005',
            title: '工业大数据平台建设中的数据治理实践',
            summary: '分享工业大数据平台数据治理的完整方法论和实践经验，包括数据标准制定、数据质量管控、元数据管理、数据安全治理等方面的具体做法。',
            author: {
                userId: 'u005',
                nickname: '数据专家',
                avatar: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/avatar5.jpg'
            },
            tags: [
                { id: 'tag013', name: '大数据' },
                { id: 'tag014', name: '数据治理' },
                { id: 'tag015', name: '数据质量' }
            ],
            viewCount: 3210,
            likeCount: 198,
            commentCount: 34,
            publishedAt: '2024-01-11T11:00:00Z'
        }
    ],

    /** 实践分享详情 */
    postDetail: {
        id: 'post001',
        title: '工业 AI 视觉检测项目在钢铁行业的落地实践',
        content: `
# 工业 AI 视觉检测项目在钢铁行业的落地实践

## 一、项目背景

### 1.1 行业痛点

钢铁生产过程中，钢板表面质量检测是关键环节。传统人工检测存在以下问题：

- **效率低下**：人工检测速度慢，影响生产效率
- **准确率不稳定**：受工人疲劳程度、经验水平影响大
- **成本高**：需要大量质检人员，人力成本高
- **数据难追溯**：检测结果难以数字化记录和追溯

### 1.2 项目目标

- 实现钢板表面缺陷的自动检测
- 检测准确率 ≥ 99%
- 检测速度 ≥ 100 米/分钟
- 支持多种缺陷类型识别

## 二、技术方案

### 2.1 整体架构

\`\`\`
┌─────────────────────────────────────────────────────┐
│                    图像采集层                        │
│     工业相机 / 光源系统 / 编码器同步                  │
└─────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────┐
│                    边缘计算层                        │
│    图像预处理 / 缺陷检测推理 / 结果后处理            │
└─────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────┐
│                    云端服务层                        │
│   模型训练 / 数据分析 / 报告生成 / 系统管理          │
└─────────────────────────────────────────────────────┘
\`\`\`

### 2.2 硬件选型

| 设备 | 型号 | 参数 |
|-----|------|------|
| 工业相机 | Basler ace2 | 12MP, 线阵 |
| 镜头 | Computar | 25mm, F1.4 |
| 光源 | 定制线光源 | 高亮度 LED |
| 工控机 | 研华 AIMB | i7-10700, RTX3060 |

### 2.3 算法方案

采用深度学习目标检测算法 YOLOv5 进行缺陷识别：

\`\`\`python
class DefectDetector:
    def __init__(self, model_path: str, confidence_threshold: float = 0.5):
        self.model = torch.hub.load('ultralytics/yolov5', 'custom', path=model_path)
        self.confidence_threshold = confidence_threshold
        self.defect_classes = ['裂纹', '划伤', '氧化皮', '凹坑', '锈蚀']

    def detect(self, image: np.ndarray) -> List[Defect]:
        results = self.model(image)
        detections = []
        for *box, conf, cls in results.xyxy[0].cpu().numpy():
            if conf > self.confidence_threshold:
                detections.append(Defect(
                    class_name=self.defect_classes[int(cls)],
                    confidence=float(conf),
                    bbox=box
                ))
        return detections
\`\`\`

## 三、实施过程

### 3.1 数据采集与标注

- 采集钢板表面图像 10 万 + 张
- 标注缺陷样本 5 万 + 个
- 数据增强扩充 10 倍

### 3.2 模型训练

\`\`\`bash
# 训练命令
python train.py \
    --data steel_defect.yaml \
    --cfg models/yolov5l.yaml \
    --weights yolov5l.pt \
    --batch-size 32 \
    --epochs 100 \
    --img-size 1024
\`\`\`

### 3.3 模型优化

- **量化加速**：FP32 → INT8，推理速度提升 2 倍
- **模型剪枝**：减少 30% 参数量，精度损失 < 0.5%
- **TensorRT 部署**：推理延迟降低至 50ms

### 3.4 系统集成

- 与产线 PLC 系统对接
- 实现自动剔除不合格品
- 检测结果实时上传 MES 系统

## 四、效果评估

### 4.1 检测结果

| 指标 | 目标 | 实际 |
|-----|------|------|
| 检测准确率 | ≥ 99% | 99.5% |
| 漏检率 | ≤ 0.5% | 0.3% |
| 过检率 | ≤ 2% | 1.2% |
| 检测速度 | ≥ 100 米/分钟 | 120 米/分钟 |

### 4.2 经济效益

- 减少质检人员 20 人/班，年节省人力成本 200 万元
- 提升产品质量，减少客户投诉，年避免损失 100 万元
- 提高生产效率，年增加产值 300 万元

## 五、经验总结

### 5.1 成功经验

1. **数据质量是关键**：高质量标注数据是模型效果的基础
2. **场景理解很重要**：深入了解业务场景，针对性设计算法
3. **持续迭代优化**：模型上线后持续收集数据，不断优化

### 5.2 踩过的坑

1. **光源选型**：初期光源设计不合理，导致图像质量不稳定
2. **样本不平衡**：部分缺陷类型样本少，通过数据增强解决
3. **环境干扰**：现场粉尘、振动影响设备稳定性，加强防护后解决

## 六、未来规划

- 扩展到其他产线和应用场景
- 研发多模态检测方案
- 建设缺陷检测云平台
`,
        author: {
            userId: 'u001',
            nickname: '技术达人',
            avatar: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/avatar1.jpg',
            bio: '专注工业 AI 领域 5 年，擅长计算机视觉和深度学习应用'
        },
        tags: [
            { id: 'tag001', name: '工业 AI' },
            { id: 'tag002', name: '视觉检测' },
            { id: 'tag003', name: '钢铁行业' }
        ],
        viewCount: 2346,
        likeCount: 156,
        isLiked: false,
        isFavorited: false,
        publishedAt: '2024-01-15T10:00:00Z',
        allowComment: true
    },

    /** 问答列表数据 */
    questions: [
        {
            id: 'q001',
            title: '如何在 Vue3 中实现动态路由权限控制？',
            summary: '我想在 Vue3 项目中根据用户权限动态加载路由，实现不同角色用户看到不同的菜单和页面。请问有什么好的实现方案？',
            author: {
                userId: 'u006',
                nickname: '前端新手'
            },
            tags: [
                { id: 'tag010', name: 'Vue3' },
                { id: 'tag016', name: '路由' },
                { id: 'tag017', name: '权限控制' }
            ],
            status: 'answered',
            answerCount: 3,
            viewCount: 1234,
            createdAt: '2024-01-14T09:00:00Z'
        },
        {
            id: 'q002',
            title: 'Spring Boot 应用中如何优雅地处理全局异常？',
            summary: '在开发 Spring Boot 应用时，想要统一处理各种异常并返回友好的错误信息给前端，请问应该如何设计异常处理机制？',
            author: {
                userId: 'u007',
                nickname: 'Java 开发'
            },
            tags: [
                { id: 'tag018', name: 'Spring Boot' },
                { id: 'tag019', name: '异常处理' },
                { id: 'tag020', name: 'RESTful API' }
            ],
            status: 'resolved',
            answerCount: 5,
            viewCount: 2345,
            createdAt: '2024-01-13T14:00:00Z'
        },
        {
            id: 'q003',
            title: 'Docker 容器无法访问外部网络，如何排查？',
            summary: '部署在 Docker 容器中的应用无法访问外部网络，ping 外网 IP 也不通，但是宿主机网络正常。请问可能是什么原因，如何排查？',
            author: {
                userId: 'u008',
                nickname: '运维小白'
            },
            tags: [
                { id: 'tag019', name: 'Docker' },
                { id: 'tag020', name: '网络' },
                { id: 'tag021', name: '故障排查' }
            ],
            status: 'open',
            answerCount: 0,
            viewCount: 456,
            createdAt: '2024-01-15T11:00:00Z'
        },
        {
            id: 'q004',
            title: 'Kubernetes 中 ConfigMap 和 Secret 的区别是什么？',
            summary: '刚接触 K8s，不太理解 ConfigMap 和 Secret 的区别，什么场景下应该用哪个？Secret 真的比 ConfigMap 更安全吗？',
            author: {
                userId: 'u009',
                nickname: '云原生学习'
            },
            tags: [
                { id: 'tag004', name: 'Kubernetes' },
                { id: 'tag022', name: '配置管理' }
            ],
            status: 'answered',
            answerCount: 2,
            viewCount: 789,
            createdAt: '2024-01-12T16:00:00Z'
        }
    ],

    /** 问答详情 */
    questionDetail: {
        id: 'q001',
        title: '如何在 Vue3 中实现动态路由权限控制？',
        content: `
# 如何在 Vue3 中实现动态路由权限控制？

## 问题描述

我想在 Vue3 项目中根据用户权限动态加载路由，实现不同角色用户看到不同的菜单和页面。

### 当前情况

- 使用 Vue 3 + Vue Router 4
- 后端有用户角色和权限数据
- 需要实现：管理员能看到所有页面，普通用户只能看到部分页面

### 期望效果

1. 用户登录后根据角色动态生成可访问的路由
2. 侧边栏菜单根据权限动态渲染
3. 无权限访问时跳转到 403 页面

请问有什么好的实现方案？感谢！
`,
        author: {
            userId: 'u006',
            nickname: '前端新手'
        },
        tags: [
            { id: 'tag010', name: 'Vue3' },
            { id: 'tag016', name: '路由' },
            { id: 'tag017', name: '权限控制' }
        ],
        status: 'answered',
        viewCount: 1235,
        isFavorited: false,
        answers: [
            {
                id: 'a001',
                content: `
## 推荐方案

我来分享一下我们项目的实现方案：

### 1. 路由配置

\`\`\`typescript
// router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [] // 动态添加子路由
  },
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/views/403.vue')
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})

// 动态添加路由
export function addDynamicRoutes(accessRoutes: RouteRecordRaw[]) {
  accessRoutes.forEach(route => {
    router.addRoute('Layout', route)
  })
}
\`\`\`

### 2. 权限判断

\`\`\`typescript
// utils/permission.ts
import { useAuthStore } from '@/stores/auth'

export function hasPermission(route: RouteRecordRaw): boolean {
  const authStore = useAuthStore()
  const roles = authStore.roles

  if (!route.meta?.roles) {
    return true
  }

  return roles.some(role => route.meta?.roles?.includes(role))
}
\`\`\`

### 3. 路由守卫

\`\`\`typescript
// router/index.ts
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  const token = authStore.token

  if (to.path === '/login') {
    next()
    return
  }

  if (!token) {
    next('/login')
    return
  }

  // 动态添加路由
  if (!authStore.hasAddedRoutes) {
    const accessRoutes = await authStore.getAccessRoutes()
    addDynamicRoutes(accessRoutes)
    next({ ...to, replace: true })
    return
  }

  if (hasPermission(to)) {
    next()
  } else {
    next('/403')
  }
})
\`\`\`

希望对你有帮助！
`,
                author: {
                    userId: 'u001',
                    nickname: '技术达人'
                },
                isBestAnswer: true,
                likeCount: 25,
                createdAt: '2024-01-14T10:00:00Z'
            },
            {
                id: 'a002',
                content: `
补充一下，还可以使用 \`vue-permission\` 这样的插件来简化实现：

\`\`\`bash
npm install vue-permission
\`\`\`

\`\`\`typescript
// main.ts
import { createPermission } from 'vue-permission'

app.use(createPermission({
  permissions: authStore.permissions,
  routes: permissionRoutes
}))
\`\`\`

这样可以在模板中直接使用 \`v-permission\` 指令：

\`\`\`vue
<template>
  <button v-permission="['admin']">删除</button>
  <button v-permission="['admin', 'editor']">编辑</button>
</template>
\`\`\`
`,
                author: {
                    userId: 'u002',
                    nickname: '云原生爱好者'
                },
                isBestAnswer: false,
                likeCount: 10,
                createdAt: '2024-01-14T11:00:00Z'
            }
        ],
        createdAt: '2024-01-14T09:00:00Z'
    },

    /** 标签列表 */
    tags: [
        { id: 'tag001', name: '工业 AI', description: '工业人工智能相关', postCount: 15, questionCount: 8 },
        { id: 'tag002', name: '视觉检测', description: '机器视觉与缺陷检测', postCount: 8, questionCount: 3 },
        { id: 'tag003', name: '钢铁行业', description: '钢铁行业应用案例', postCount: 5, questionCount: 2 },
        { id: 'tag004', name: 'Kubernetes', description: '容器编排平台', postCount: 20, questionCount: 15 },
        { id: 'tag005', name: '容器化', description: 'Docker 容器技术', postCount: 18, questionCount: 12 },
        { id: 'tag006', name: 'DevOps', description: '开发运维一体化', postCount: 12, questionCount: 8 },
        { id: 'tag007', name: '物联网', description: 'IoT 物联网技术', postCount: 10, questionCount: 6 },
        { id: 'tag008', name: '高并发', description: '高并发架构设计', postCount: 15, questionCount: 10 },
        { id: 'tag009', name: '架构设计', description: '系统架构设计', postCount: 25, questionCount: 18 },
        { id: 'tag010', name: 'Vue3', description: 'Vue 3 前端框架', postCount: 30, questionCount: 25 },
        { id: 'tag011', name: 'TypeScript', description: 'TypeScript 语言', postCount: 22, questionCount: 20 },
        { id: 'tag012', name: '前端工程化', description: '前端工程化实践', postCount: 10, questionCount: 5 }
    ]
}

export default communityMockData

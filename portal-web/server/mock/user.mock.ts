/**
 * 用户中心相关 Mock 数据
 */

export const userMockData = {
    /** 用户信息 */
    userInfo: {
        userId: '1001',
        username: 'zhangsan',
        nickname: '张三',
        avatar: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/avatar1.jpg',
        phone: '138****1234',
        email: 'zhangsan@example.com',
        role: 'user',
        docPermissionLevel: 'engineer',
        createdAt: '2024-01-01T00:00:00Z',
        lastLoginAt: '2024-01-16T10:30:00Z'
    },

    /** 收藏列表数据 */
    favorites: {
        total: 5,
        list: [
            {
                favoriteId: 'fav001',
                type: 'policy',
                resource: {
                    id: 'p001',
                    title: '国务院关于加快推进工业互联网创新发展的指导意见',
                    docNumber: '国发〔2024〕1 号',
                    publishDate: '2024-01-15'
                },
                favoritedAt: '2024-01-16T09:00:00Z'
            },
            {
                favoriteId: 'fav002',
                type: 'knowledge',
                resource: {
                    id: 'k001',
                    title: '工业互联网平台技术方案设计文档',
                    version: 'v2.1',
                    docTypeName: '技术方案'
                },
                favoritedAt: '2024-01-15T14:30:00Z'
            },
            {
                favoriteId: 'fav003',
                type: 'post',
                resource: {
                    id: 'post001',
                    title: '工业 AI 视觉检测项目在钢铁行业的落地实践',
                    summary: '本文介绍了我们在某大型钢铁企业实施的 AI 视觉检测项目...',
                    author: {
                        userId: 'u001',
                        nickname: '技术达人'
                    }
                },
                favoritedAt: '2024-01-14T16:00:00Z'
            },
            {
                favoriteId: 'fav004',
                type: 'question',
                resource: {
                    id: 'q001',
                    title: '如何在 Vue3 中实现动态路由权限控制？'
                },
                favoritedAt: '2024-01-13T11:00:00Z'
            },
            {
                favoriteId: 'fav005',
                type: 'knowledge',
                resource: {
                    id: 'k004',
                    title: '微服务架构下的分布式事务解决方案',
                    version: 'v1.2',
                    docTypeName: '最佳实践'
                },
                favoritedAt: '2024-01-12T09:30:00Z'
            }
        ]
    },

    /** 浏览历史数据 */
    history: {
        total: 10,
        list: [
            {
                historyId: 'h001',
                type: 'policy',
                resource: {
                    id: 'p001',
                    title: '国务院关于加快推进工业互联网创新发展的指导意见'
                },
                viewedAt: '2024-01-16T10:30:00Z',
                viewDuration: 180
            },
            {
                historyId: 'h002',
                type: 'knowledge',
                resource: {
                    id: 'k001',
                    title: '工业互联网平台技术方案设计文档'
                },
                viewedAt: '2024-01-16T09:00:00Z',
                viewDuration: 600
            },
            {
                historyId: 'h003',
                type: 'post',
                resource: {
                    id: 'post001',
                    title: '工业 AI 视觉检测项目在钢铁行业的落地实践'
                },
                viewedAt: '2024-01-15T16:30:00Z',
                viewDuration: 300
            },
            {
                historyId: 'h004',
                type: 'question',
                resource: {
                    id: 'q001',
                    title: '如何在 Vue3 中实现动态路由权限控制？'
                },
                viewedAt: '2024-01-15T14:00:00Z',
                viewDuration: 120
            },
            {
                historyId: 'h005',
                type: 'knowledge',
                resource: {
                    id: 'k002',
                    title: '统一身份认证系统 API 接口文档'
                },
                viewedAt: '2024-01-15T11:00:00Z',
                viewDuration: 450
            },
            {
                historyId: 'h006',
                type: 'policy',
                resource: {
                    id: 'p002',
                    title: '工业和信息化部关于印发"十四五"智能制造发展规划的通知'
                },
                viewedAt: '2024-01-14T15:30:00Z',
                viewDuration: 240
            },
            {
                historyId: 'h007',
                type: 'post',
                resource: {
                    id: 'post002',
                    title: '基于 Kubernetes 的工业 PaaS 平台容器化实践'
                },
                viewedAt: '2024-01-14T10:00:00Z',
                viewDuration: 500
            },
            {
                historyId: 'h008',
                type: 'knowledge',
                resource: {
                    id: 'k003',
                    title: '工业数据中台架构设计白皮书'
                },
                viewedAt: '2024-01-13T16:00:00Z',
                viewDuration: 800
            },
            {
                historyId: 'h009',
                type: 'question',
                resource: {
                    id: 'q002',
                    title: 'Spring Boot 应用中如何优雅地处理全局异常？'
                },
                viewedAt: '2024-01-13T14:30:00Z',
                viewDuration: 180
            },
            {
                historyId: 'h010',
                type: 'policy',
                resource: {
                    id: 'p003',
                    title: '财政部 税务总局关于实施小微企业普惠性税收减免政策的通知'
                },
                viewedAt: '2024-01-12T11:00:00Z',
                viewDuration: 150
            }
        ]
    },

    /** 搜索历史 */
    searchHistory: [
        { keyword: '工业互联网', searchedAt: '2024-01-16T10:00:00Z' },
        { keyword: '技术方案', searchedAt: '2024-01-15T14:30:00Z' },
        { keyword: 'Vue3 路由', searchedAt: '2024-01-15T11:00:00Z' },
        { keyword: 'Kubernetes', searchedAt: '2024-01-14T09:00:00Z' },
        { keyword: '数据治理', searchedAt: '2024-01-13T16:00:00Z' }
    ]
}

export default userMockData

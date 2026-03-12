/**
 * 用户信息
 */
export interface UserProfile {
    /** 用户 ID */
    userId: string
    /** 用户名 */
    username: string
    /** 用户昵称 */
    nickname?: string
    /** 头像 URL */
    avatar?: string
    /** 手机号（脱敏） */
    phone?: string
    /** 邮箱地址 */
    email?: string
    /** 用户角色：user/admin */
    role: 'user' | 'admin'
    /** 文档权限级别 */
    docPermissionLevel: 'developer' | 'engineer' | 'admin'
    /** 用户创建时间 */
    createdAt: string
    /** 最后登录时间 */
    lastLoginAt?: string
}

/**
 * 更新用户信息请求参数
 */
export interface UpdateProfileParams {
    /** 昵称 */
    nickname?: string
    /** 头像 URL */
    avatar?: string
    /** 手机号 */
    phone?: string
    /** 邮箱 */
    email?: string
}

/**
 * 收藏记录
 */
export interface Favorite {
    /** 收藏记录 ID */
    favoriteId: string
    /** 资源类型 */
    type: 'policy' | 'knowledge' | 'post' | 'question'
    /** 资源信息 */
    resource: PolicyResource | KnowledgeResource | PostResource | QuestionResource
    /** 收藏时间 */
    favoritedAt: string
}

/**
 * 政策资源
 */
export interface PolicyResource {
    id: string
    title: string
    docNumber?: string
    publishDate?: string
}

/**
 * 知识资源
 */
export interface KnowledgeResource {
    id: string
    title: string
    version?: string
    docTypeName?: string
}

/**
 * 实践分享资源
 */
export interface PostResource {
    id: string
    title: string
    summary?: string
    author?: Author
}

/**
 * 问答资源
 */
export interface QuestionResource {
    id: string
    title: string
    summary?: string
}

/**
 * 收藏列表响应
 */
export interface FavoriteListResponse {
    total: number
    list: Favorite[]
}

/**
 * 收藏列表查询参数
 */
export interface FavoriteListParams {
    type?: 'policy' | 'knowledge' | 'post' | 'question'
    page?: number
    pageSize?: number
}

/**
 * 添加/取消收藏请求参数
 */
export interface ToggleFavoriteParams {
    type: 'policy' | 'knowledge' | 'post' | 'question'
    resourceId: string
}

/**
 * 添加/取消收藏响应
 */
export interface ToggleFavoriteResponse {
    favoriteId?: string
    isFavorited: boolean
}

/**
 * 浏览历史记录
 */
export interface History {
    /** 历史记录 ID */
    historyId: string
    /** 资源类型 */
    type: 'policy' | 'knowledge' | 'post' | 'question'
    /** 资源信息 */
    resource: {
        id: string
        title: string
    }
    /** 浏览时间 */
    viewedAt: string
    /** 浏览时长（秒） */
    viewDuration?: number
}

/**
 * 浏览历史列表响应
 */
export interface HistoryListResponse {
    total: number
    list: History[]
}

/**
 * 浏览历史列表查询参数
 */
export interface HistoryListParams {
    type?: 'policy' | 'knowledge' | 'post' | 'question'
    startDate?: string
    endDate?: string
    page?: number
    pageSize?: number
}

/**
 * 插入浏览历史请求参数
 */
export interface InsertHistoryParams {
    type: 'policy' | 'knowledge' | 'post' | 'question'
    resourceId: string
    viewDuration?: number
}

/**
 * 清除浏览历史请求参数
 */
export interface ClearHistoryParams {
    historyIds?: string[]
}

/**
 * 清除浏览历史响应
 */
export interface ClearHistoryResponse {
    deletedCount: number
}

/**
 * 作者信息
 */
export interface Author {
    userId: string
    nickname: string
    avatar?: string
}

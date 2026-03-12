/**
 * 政策详情
 */
export interface Policy {
    /** 政策 ID */
    id: string
    /** 政策标题 */
    title: string
    /** 发文号 */
    docNumber: string
    /** 发布部门 */
    department: string
    /** 政策类别 ID */
    categoryId: string
    /** 政策类别名称 */
    categoryName: string
    /** 地区 */
    region: string
    /** 发布日期 */
    publishDate: string
    /** 政策正文内容 */
    content: string
    /** 政策摘要 */
    summary?: string
    /** 封面图片 */
    coverImage?: string
    /** 附件列表 */
    attachments?: Attachment[]
    /** 图文解读 */
    interpretation?: PolicyInterpretation
    /** 浏览次数 */
    viewCount: number
    /** 下载次数 */
    downloadCount: number
    /** 是否已收藏 */
    isFavorited: boolean
}

/**
 * 政策列表项
 */
export interface PolicyListItem {
    /** 政策 ID */
    id: string
    /** 政策标题 */
    title: string
    /** 发文号 */
    docNumber: string
    /** 发布部门 */
    department: string
    /** 政策类别 ID */
    categoryId: string
    /** 政策类别名称 */
    categoryName: string
    /** 地区 */
    region: string
    /** 发布日期 */
    publishDate: string
    /** 政策摘要 */
    summary?: string
    /** 封面图片 */
    coverImage?: string
    /** 是否有图文解读 */
    hasInterpretation: boolean
    /** 浏览次数 */
    viewCount: number
    /** 下载次数 */
    downloadCount: number
}

/**
 * 政策列表响应
 */
export interface PolicyListResponse {
    total: number
    list: PolicyListItem[]
}

/**
 * 政策列表查询参数
 */
export interface PolicyListParams {
    /** 政策类别 ID */
    categoryId?: string
    /** 地区 */
    region?: string
    /** 发布部门 */
    department?: string
    /** 搜索关键词 */
    keyword?: string
    /** 排序字段 */
    sortBy?: 'publishDate' | 'viewCount' | 'downloadCount'
    /** 排序方式 */
    sortOrder?: 'asc' | 'desc'
    /** 页码 */
    page?: number
    /** 每页数量 */
    pageSize?: number
}

/**
 * 政策轮播项
 */
export interface PolicyCarouselItem {
    /** 政策 ID */
    id: string
    /** 政策标题 */
    title: string
    /** 发文号 */
    docNumber: string
    /** 发布日期 */
    publishDate: string
    /** 轮播图 URL */
    bannerImage: string
}

/**
 * 政策轮播响应
 */
export type PolicyCarouselResponse = PolicyCarouselItem[]

/**
 * 政策速递项（首页）
 */
export interface PolicyHeadlineItem {
    /** 政策 ID */
    id: string
    /** 政策标题 */
    title: string
    /** 发文号 */
    docNumber: string
    /** 发布日期 */
    publishDate: string
    /** 封面图片 */
    coverImage?: string
    /** 政策类别名称 */
    categoryName?: string
}

/**
 * 政策速递响应（首页）
 */
export type PolicyHeadlinesResponse = PolicyHeadlineItem[]

/**
 * 政策分类
 */
export interface PolicyCategory {
    /** 分类 ID */
    id: string
    /** 分类名称 */
    name: string
    /** 父分类 ID */
    parentId: string | null
    /** 子分类列表 */
    children?: PolicyCategory[]
}

/**
 * 政策分类列表响应
 */
export type PolicyCategoryListResponse = PolicyCategory[]

/**
 * 发布部门
 */
export interface Department {
    /** 部门 ID */
    id: string
    /** 部门名称 */
    name: string
}

/**
 * 发布部门列表响应
 */
export type DepartmentListResponse = Department[]

/**
 * 附件
 */
export interface Attachment {
    /** 附件 ID */
    id: string
    /** 附件名称 */
    name: string
    /** 附件下载 URL */
    url: string
    /** 附件大小（字节） */
    size: number
}

/**
 * 图文解读
 */
export interface PolicyInterpretation {
    /** 解读 ID */
    id: string
    /** 解读内容 */
    content: string
    /** 解读图片 URL 列表 */
    images: string[]
}

import type { Author } from './user'

/**
 * 知识详情
 */
export interface Knowledge {
    /** 知识 ID */
    id: string
    /** 文档标题 */
    title: string
    /** 文档版本 */
    version: string
    /** 文档内容 */
    content: string
    /** 文档类型 ID */
    docTypeId: string
    /** 文档类型名称 */
    docTypeName: string
    /** 项目阶段 ID */
    projectStageId?: string
    /** 产品模块 ID */
    productModuleId?: string
    /** 技术栈 ID 列表 */
    techStackIds?: string[]
    /** 编程语言 ID */
    languageId?: string
    /** 权限级别 */
    permissionLevel: 'developer' | 'engineer' | 'admin'
    /** 权限级别名称 */
    permissionLevelName: string
    /** 状态 */
    status: 'draft' | 'pending_review' | 'published' | 'archived'
    /** 作者信息 */
    author: Author
    /** 附件列表 */
    attachments?: Attachment[]
    /** 浏览次数 */
    viewCount: number
    /** 下载次数 */
    downloadCount: number
    /** 是否已收藏 */
    isFavorited: boolean
    /** 是否有查看权限 */
    hasPermission: boolean
}

/**
 * 知识列表项
 */
export interface KnowledgeListItem {
    /** 知识 ID */
    id: string
    /** 文档标题 */
    title: string
    /** 文档版本 */
    version: string
    /** 文档类型 ID */
    docTypeId: string
    /** 文档类型名称 */
    docTypeName: string
    /** 项目阶段 ID */
    projectStageId?: string
    /** 项目阶段名称 */
    projectStageName?: string
    /** 产品模块 ID */
    productModuleId?: string
    /** 产品模块名称 */
    productModuleName?: string
    /** 权限级别 */
    permissionLevel: 'developer' | 'engineer' | 'admin'
    /** 最后更新时间 */
    updatedAt: string
    /** 作者信息 */
    author: Author
    /** 浏览次数 */
    viewCount: number
    /** 下载次数 */
    downloadCount: number
    /** 是否有附件 */
    hasAttachment: boolean
}

/**
 * 知识列表响应
 */
export interface KnowledgeListResponse {
    total: number
    list: KnowledgeListItem[]
}

/**
 * 知识列表查询参数
 */
export interface KnowledgeListParams {
    /** 项目阶段 ID */
    projectStageId?: string
    /** 产品模块 ID */
    productModuleId?: string
    /** 技术栈 ID */
    techStackId?: string
    /** 编程语言 ID */
    languageId?: string
    /** 文档类型 ID */
    docTypeId?: string
    /** 搜索关键词 */
    keyword?: string
    /** 页码 */
    page?: number
    /** 每页数量 */
    pageSize?: number
}

/**
 * 知识分类维度
 */
export interface KnowledgeCategories {
    /** 项目阶段分类 */
    projectStage: CategoryItem[]
    /** 产品模块分类 */
    productModule: CategoryItem[]
    /** 技术栈分类 */
    techStack: CategoryItem[]
    /** 编程语言分类 */
    language: CategoryItem[]
    /** 文档类型分类 */
    docType: CategoryItem[]
}

/**
 * 分类项
 */
export interface CategoryItem {
    id: string
    name: string
}

/**
 * 知识版本
 */
export interface KnowledgeVersion {
    /** 版本 ID */
    versionId: string
    /** 版本号 */
    version: string
    /** 变更说明 */
    changeSummary: string
    /** 作者信息 */
    author: Author
    /** 创建时间 */
    createdAt: string
}

/**
 * 知识版本列表响应
 */
export type KnowledgeVersionListResponse = KnowledgeVersion[]

/**
 * 版本对比差异
 */
export interface VersionDiff {
    /** 变更类型 */
    type: 'modified' | 'added' | 'deleted'
    /** 变更章节 */
    section: string
    /** 原内容 */
    oldContent: string
    /** 新内容 */
    newContent: string
}

/**
 * 版本对比响应
 */
export interface VersionCompareResponse {
    /** 旧版本信息 */
    oldVersion: {
        versionId: string
        version: string
        content: string
    }
    /** 新版本信息 */
    newVersion: {
        versionId: string
        version: string
        content: string
    }
    /** 差异列表 */
    diffs: VersionDiff[]
}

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

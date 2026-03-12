import type { Author } from './user'

/**
 * 实践分享文章详情
 */
export interface Post {
    /** 文章 ID */
    id: string
    /** 文章标题 */
    title: string
    /** 文章正文内容 */
    content: string
    /** 作者信息 */
    author: Author & {
        /** 作者简介 */
        bio?: string
    }
    /** 标签列表 */
    tags: Tag[]
    /** 浏览次数 */
    viewCount: number
    /** 点赞数量 */
    likeCount: number
    /** 是否已点赞 */
    isLiked: boolean
    /** 是否已收藏 */
    isFavorited: boolean
    /** 发布时间 */
    publishedAt: string
    /** 是否允许评论 */
    allowComment: boolean
}

/**
 * 实践分享文章列表项
 */
export interface PostListItem {
    /** 文章 ID */
    id: string
    /** 文章标题 */
    title: string
    /** 文章摘要 */
    summary: string
    /** 作者信息 */
    author: Author
    /** 标签列表 */
    tags: Tag[]
    /** 浏览次数 */
    viewCount: number
    /** 点赞数量 */
    likeCount: number
    /** 评论数量 */
    commentCount: number
    /** 发布时间 */
    publishedAt: string
}

/**
 * 实践分享列表响应
 */
export interface PostListResponse {
    total: number
    list: PostListItem[]
}

/**
 * 实践分享列表查询参数
 */
export interface PostListParams {
    /** 标签 ID */
    tagId?: string
    /** 作者 ID */
    authorId?: string
    /** 搜索关键词 */
    keyword?: string
    /** 排序方式 */
    sortBy?: 'latest' | 'hot' | 'viewCount'
    /** 页码 */
    page?: number
    /** 每页数量 */
    pageSize?: number
}

/**
 * 创建/更新实践分享请求参数
 */
export interface CreatePostParams {
    /** 文章标题 */
    title: string
    /** 文章内容 */
    content: string
    /** 摘要 */
    summary?: string
    /** 标签 ID 列表 */
    tagIds: string[]
    /** 封面图 URL */
    coverImage?: string
    /** 是否允许评论 */
    allowComment?: boolean
    /** 操作：提交/发布 */
    action?: 'submit' | 'publish'
}

/**
 * 点赞响应
 */
export interface LikeResponse {
    isLiked: boolean
    likeCount: number
}

/**
 * 问题详情
 */
export interface Question {
    /** 问题 ID */
    id: string
    /** 问题标题 */
    title: string
    /** 问题描述 */
    content: string
    /** 作者信息 */
    author: Author
    /** 标签列表 */
    tags: Tag[]
    /** 状态 */
    status: 'open' | 'answered' | 'resolved'
    /** 浏览次数 */
    viewCount: number
    /** 是否已收藏 */
    isFavorited: boolean
    /** 回答列表 */
    answers: Answer[]
    /** 创建时间 */
    createdAt: string
}

/**
 * 问题列表项
 */
export interface QuestionListItem {
    /** 问题 ID */
    id: string
    /** 问题标题 */
    title: string
    /** 问题摘要 */
    summary: string
    /** 作者信息 */
    author: Author
    /** 标签列表 */
    tags: Tag[]
    /** 状态 */
    status: 'open' | 'answered' | 'resolved'
    /** 回答数量 */
    answerCount: number
    /** 浏览次数 */
    viewCount: number
    /** 创建时间 */
    createdAt: string
}

/**
 * 问题列表响应
 */
export interface QuestionListResponse {
    total: number
    list: QuestionListItem[]
}

/**
 * 问题列表查询参数
 */
export interface QuestionListParams {
    /** 标签 ID */
    tagId?: string
    /** 状态 */
    status?: 'open' | 'answered' | 'resolved'
    /** 搜索关键词 */
    keyword?: string
    /** 排序方式 */
    sortBy?: 'latest' | 'hot' | 'unanswered'
    /** 页码 */
    page?: number
    /** 每页数量 */
    pageSize?: number
}

/**
 * 创建/更新问题请求参数
 */
export interface CreateQuestionParams {
    /** 问题标题 */
    title: string
    /** 问题描述 */
    content: string
    /** 标签 ID 列表 */
    tagIds: string[]
}

/**
 * 回答
 */
export interface Answer {
    /** 回答 ID */
    id: string
    /** 回答内容 */
    content: string
    /** 回答者信息 */
    author: Author
    /** 是否最佳答案 */
    isBestAnswer: boolean
    /** 点赞数量 */
    likeCount: number
    /** 创建时间 */
    createdAt: string
}

/**
 * 创建回答请求参数
 */
export interface CreateAnswerParams {
    /** 回答内容 */
    content: string
}

/**
 * 最佳答案响应
 */
export interface BestAnswerResponse {
    questionId: string
    bestAnswerId: string
}

/**
 * 标签
 */
export interface Tag {
    /** 标签 ID */
    id: string
    /** 标签名称 */
    name: string
    /** 标签描述 */
    description?: string
    /** 关联文章数量 */
    postCount?: number
    /** 关联问题数量 */
    questionCount?: number
}

/**
 * 标签列表响应
 */
export interface TagListResponse {
    total: number
    list: Tag[]
}

/**
 * 标签列表查询参数
 */
export interface TagListParams {
    /** 搜索关键词 */
    keyword?: string
    /** 排序方式 */
    sortBy?: 'name' | 'count'
    /** 页码 */
    page?: number
    /** 每页数量 */
    pageSize?: number
}

/**
 * 热门标签响应
 */
export type HotTagsResponse = Tag[]

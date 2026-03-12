/**
 * 搜索结果项
 */
export interface SearchResultItem {
    /** 资源 ID */
    id: string
    /** 资源类型 */
    type: 'policy' | 'knowledge'
    /** 资源标题 */
    title: string
    /** 高亮显示的摘要（含 HTML 标签） */
    highlight: string
    /** 相关性得分 */
    score: number
    /** 资源元数据 */
    metadata: SearchMetadata
}

/**
 * 资源元数据
 */
export interface SearchMetadata {
    /** 版本号（知识文档） */
    version?: string
    /** 文档类型名称 */
    docTypeName?: string
    /** 发文号（政策） */
    docNumber?: string
    /** 发布日期（政策） */
    publishDate?: string
}

/**
 * 搜索响应
 */
export interface SearchResponse {
    /** 搜索结果总数 */
    total: number
    /** 搜索结果列表 */
    list: SearchResultItem[]
    /** 搜索建议关键词列表 */
    suggestions: string[]
}

/**
 * 搜索查询参数
 */
export interface SearchParams {
    /** 搜索关键词 */
    keyword: string
    /** 资源类型 */
    type?: 'all' | 'policy' | 'knowledge'
    /** 筛选条件（JSON 字符串） */
    filters?: string
    /** 页码 */
    page?: number
    /** 每页数量 */
    pageSize?: number
}

/**
 * 搜索建议项
 */
export interface SearchSuggestion {
    /** 建议文本 */
    text: string
    /** 建议类型 */
    type: 'keyword' | 'document'
    /** 匹配数量（仅关键词类型有） */
    count?: number
    /** 文档 ID（仅文档类型有） */
    id?: string
}

/**
 * 搜索建议响应
 */
export type SearchSuggestionsResponse = SearchSuggestion[]

/**
 * 记录搜索历史请求参数
 */
export interface SearchHistoryParams {
    /** 搜索关键词 */
    keyword: string
    /** 结果数量 */
    resultCount?: number
    /** 点击的资源 ID */
    clickedResourceId?: string
}

/**
 * 搜索历史项
 */
export interface SearchHistoryItem {
    /** 搜索关键词 */
    keyword: string
    /** 搜索时间 */
    searchedAt: string
}

/**
 * 搜索历史响应
 */
export type SearchHistoryResponse = SearchHistoryItem[]

/**
 * 首页推荐项
 */
export interface RecommendationItem {
    /** 资源 ID */
    id: string
    /** 资源标题 */
    title: string
    /** 推荐理由 */
    reason: string
}

/**
 * 首页推荐响应
 */
export interface RecommendationsResponse {
    /** 推荐知识文档列表 */
    knowledge: RecommendationItem[]
    /** 推荐文章列表 */
    posts: RecommendationItem[]
}

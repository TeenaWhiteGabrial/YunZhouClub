import type {
    SearchResponse,
    SearchParams,
    SearchSuggestionsResponse,
    SearchHistoryResponse,
    SearchHistoryParams,
    RecommendationsResponse
} from '~~/shared/types/search'

/**
 * 搜索相关接口封装
 */
export function useSearch() {
    const config = useRuntimeConfig()
    const baseURL = '/community/v1'

    /**
     * 智能搜索
     */
    const search = (params: SearchParams) =>
        useSimpleFetch<SearchResponse>(`${baseURL}/search`, {
            method: 'GET',
            query: params
        })

    /**
     * 获取搜索建议
     */
    const getSearchSuggestions = (keyword: string, limit?: number) =>
        useSimpleFetch<SearchSuggestionsResponse>(`${baseURL}/search/suggestions`, {
            method: 'GET',
            query: { keyword, limit }
        })

    /**
     * 记录搜索历史
     */
    const recordSearchHistory = (data: SearchHistoryParams) =>
        useSimpleFetch<null>(`${baseURL}/search/history`, {
            method: 'POST',
            body: data
        })

    /**
     * 获取搜索历史
     */
    const getSearchHistory = (limit?: number) =>
        useSimpleFetch<SearchHistoryResponse>(`${baseURL}/search/history`, {
            method: 'GET',
            query: { limit }
        })

    /**
     * 清除搜索历史
     */
    const clearSearchHistory = (keyword?: string) =>
        useSimpleFetch<null>(`${baseURL}/search/history/clear`, {
            method: 'POST',
            body: keyword ? { keyword } : {}
        })

    /**
     * 获取首页推荐
     */
    const getRecommendations = () =>
        useSimpleFetch<RecommendationsResponse>(`${baseURL}/search/recommendations`, {
            method: 'GET'
        })

    return {
        search,
        getSearchSuggestions,
        recordSearchHistory,
        getSearchHistory,
        clearSearchHistory,
        getRecommendations
    }
}

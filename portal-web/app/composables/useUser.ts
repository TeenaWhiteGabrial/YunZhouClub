import type {
    UserProfile,
    UpdateProfileParams,
    FavoriteListResponse,
    FavoriteListParams,
    ToggleFavoriteParams,
    ToggleFavoriteResponse,
    HistoryListResponse,
    HistoryListParams,
    InsertHistoryParams,
    ClearHistoryParams,
    ClearHistoryResponse
} from '~~/shared/types/user'

/**
 * 用户中心相关接口封装
 */
export function useUser() {
    const config = useRuntimeConfig()
    const baseURL =  '/community/v1'

    /**
     * 获取用户信息
     */
    const getUserInfo = () =>
        useSimpleFetch<UserProfile>(`${baseURL}/auth/userinfo`, {
            method: 'GET'
        })

    /**
     * 更新用户信息
     */
    const updateProfile = (data: UpdateProfileParams) =>
        useSimpleFetch<UserProfile>(`${baseURL}/user/profile`, {
            method: 'POST',
            body: data
        })

    /**
     * 获取收藏列表
     */
    const getFavorites = (params?: FavoriteListParams) =>
        useSimpleFetch<FavoriteListResponse>(`${baseURL}/user/favorites`, {
            method: 'GET',
            query: params
        })

    /**
     * 添加收藏
     */
    const addFavorite = (data: ToggleFavoriteParams) =>
        useSimpleFetch<ToggleFavoriteResponse>(`${baseURL}/user/favorite`, {
            method: 'POST',
            body: data
        })

    /**
     * 取消收藏
     */
    const cancelFavorite = (data: ToggleFavoriteParams) =>
        useSimpleFetch<ToggleFavoriteResponse>(`${baseURL}/user/favorite/cancel`, {
            method: 'POST',
            body: data
        })

    /**
     * 获取浏览历史
     */
    const getHistory = (params?: HistoryListParams) =>
        useSimpleFetch<HistoryListResponse>(`${baseURL}/user/history`, {
            method: 'GET',
            query: params
        })

    /**
     * 插入浏览历史
     */
    const insertHistory = (data: InsertHistoryParams) =>
        useSimpleFetch<{ historyId: string; viewedAt: string }>(`${baseURL}/user/history/insert`, {
            method: 'POST',
            body: data
        })

    /**
     * 清除浏览历史
     */
    const clearHistory = (data?: ClearHistoryParams) =>
        useSimpleFetch<ClearHistoryResponse>(`${baseURL}/user/history/clear`, {
            method: 'POST',
            body: data
        })

    return {
        getUserInfo,
        updateProfile,
        getFavorites,
        addFavorite,
        cancelFavorite,
        getHistory,
        insertHistory,
        clearHistory
    }
}

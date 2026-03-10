/**
 * 用户中心 Store
 * 管理用户收藏、浏览历史等功能
 */

export const useUserCenterStore = defineStore('userCenter', {
    state: () => ({
        // 收藏列表
        favorites: [] as any[],
        favoritesTotal: 0,
        // 浏览历史
        history: [] as any[],
        historyTotal: 0,
    }),
    actions: {
        /**
         * 获取收藏列表
         */
        async fetchFavorites(query: { type?: string; page?: number; pageSize?: number } = {}) {
            try {
                const { getFavorites } = await import('~/app/composables/useUserApi')
                const response = await getFavorites(query)
                if (response.code === 200 && response.data) {
                    this.favorites = response.data.list || []
                    this.favoritesTotal = response.data.total || 0
                    return { success: true, data: response.data }
                } else {
                    return { success: false, message: response.msg || response.message || '获取收藏列表失败' }
                }
            } catch (err) {
                console.error('获取收藏列表失败:', err)
                return { success: false, message: err instanceof Error ? err.message : '获取收藏列表失败' }
            }
        },

        /**
         * 添加收藏
         */
        async addFavorite(params: { type: string; resourceId: string }) {
            try {
                const { addFavorite } = await import('~/app/composables/useUserApi')
                const response = await addFavorite(params)
                if (response.code === 200) {
                    // 添加到本地列表
                    const newItem = {
                        favoriteId: response.data?.favoriteId,
                        type: params.type,
                        resource: { id: params.resourceId },
                        favoritedAt: new Date().toISOString()
                    }
                    this.favorites.unshift(newItem)
                    this.favoritesTotal++
                    return { success: true, data: response.data }
                } else {
                    return { success: false, message: response.msg || response.message || '添加收藏失败' }
                }
            } catch (err) {
                console.error('添加收藏失败:', err)
                return { success: false, message: err instanceof Error ? err.message : '添加收藏失败' }
            }
        },

        /**
         * 取消收藏
         */
        async cancelFavorite(params: { type: string; resourceId: string }) {
            try {
                const { cancelFavorite } = await import('~/app/composables/useUserApi')
                const response = await cancelFavorite(params)
                if (response.code === 200) {
                    // 从本地列表移除
                    const index = this.favorites.findIndex(item =>
                        item.type === params.type && item.resource?.id === params.resourceId
                    )
                    if (index > -1) {
                        this.favorites.splice(index, 1)
                        this.favoritesTotal--
                    }
                    return { success: true, data: response.data }
                } else {
                    return { success: false, message: response.msg || response.message || '取消收藏失败' }
                }
            } catch (err) {
                console.error('取消收藏失败:', err)
                return { success: false, message: err instanceof Error ? err.message : '取消收藏失败' }
            }
        },

        /**
         * 获取浏览历史
         */
        async fetchHistory(query: { type?: string; startDate?: string; endDate?: string; page?: number; pageSize?: number } = {}) {
            try {
                const { getHistory } = await import('~/app/composables/useUserApi')
                const response = await getHistory(query)
                if (response.code === 200 && response.data) {
                    this.history = response.data.list || []
                    this.historyTotal = response.data.total || 0
                    return { success: true, data: response.data }
                } else {
                    return { success: false, message: response.msg || response.message || '获取浏览历史失败' }
                }
            } catch (err) {
                console.error('获取浏览历史失败:', err)
                return { success: false, message: err instanceof Error ? err.message : '获取浏览历史失败' }
            }
        },

        /**
         * 记录浏览历史
         */
        async recordHistory(params: { type: string; resourceId: string; viewDuration?: number }) {
            try {
                const { insertHistory } = await import('~/app/composables/useUserApi')
                const response = await insertHistory(params)
                if (response.code === 200) {
                    // 添加到本地列表（如果不存在）
                    const exists = this.history.some(item =>
                        item.type === params.type && item.resource?.id === params.resourceId
                    )
                    if (!exists) {
                        const newItem = {
                            historyId: response.data?.historyId,
                            type: params.type,
                            resource: { id: params.resourceId },
                            viewedAt: new Date().toISOString(),
                            viewDuration: params.viewDuration
                        }
                        this.history.unshift(newItem)
                        this.historyTotal++
                    }
                    return { success: true, data: response.data }
                } else {
                    return { success: false, message: response.msg || response.message || '记录浏览历史失败' }
                }
            } catch (err) {
                console.error('记录浏览历史失败:', err)
                return { success: false, message: err instanceof Error ? err.message : '记录浏览历史失败' }
            }
        },

        /**
         * 清除浏览历史
         */
        async clearHistory(historyIds?: string[]) {
            try {
                const { clearHistory } = await import('~/app/composables/useUserApi')
                const response = await clearHistory(historyIds)
                if (response.code === 200) {
                    const count = response.data?.deletedCount || 0
                    if (historyIds && historyIds.length > 0) {
                        // 清除指定的历史记录
                        this.history = this.history.filter(item => !historyIds.includes(item.historyId))
                        this.historyTotal -= count
                    } else {
                        // 清空全部历史
                        this.history = []
                        this.historyTotal = 0
                    }
                    return { success: true, deletedCount: count }
                } else {
                    return { success: false, message: response.msg || response.message || '清除浏览历史失败' }
                }
            } catch (err) {
                console.error('清除浏览历史失败:', err)
                return { success: false, message: err instanceof Error ? err.message : '清除浏览历史失败' }
            }
        },

        /**
         * 检查资源是否已收藏
         */
        isFavorited(type: string, resourceId: string): boolean {
            return this.favorites.some(item =>
                item.type === type && item.resource?.id === resourceId
            )
        }
    },
    persist: {
        storage: piniaPluginPersistedstate.cookies()
    }
})

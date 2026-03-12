/**
 * 获取用户收藏列表
 * GET /api/v1/user/favorites
 */
import type { FavoriteListResponse, FavoriteListParams } from '~~/shared/types/user'
import { userMockData } from '~~/server/mock/user.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<FavoriteListResponse>> => {
    const query = getQuery<FavoriteListParams>(event)

    const { type, page = 1, pageSize = 10 } = query

    // 过滤数据
    let filteredFavorites = userMockData.favorites.list
    if (type) {
        filteredFavorites = filteredFavorites.filter(fav => fav.type === type)
    }

    // 分页
    const total = filteredFavorites.length
    const startIndex = (Number(page) - 1) * Number(pageSize)
    const endIndex = startIndex + Number(pageSize)
    const list = filteredFavorites.slice(startIndex, endIndex)

    return {
        code: 200,
        data: {
            total,
            list
        },
        message: 'success'
    }
})

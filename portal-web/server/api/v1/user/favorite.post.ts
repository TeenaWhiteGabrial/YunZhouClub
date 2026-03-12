/**
 * 添加收藏
 * POST /api/v1/user/favorite
 */
import type { ToggleFavoriteParams, ToggleFavoriteResponse } from '~~/shared/types/user'

export default defineEventHandler(async (event): Promise<ApiResponse<ToggleFavoriteResponse>> => {
    const body = await readBody<ToggleFavoriteParams>(event)

    const { type, resourceId } = body

    if (!type || !resourceId) {
        return {
            code: 400,
            data: {} as ToggleFavoriteResponse,
            message: '参数错误'
        }
    }

    // 模拟添加收藏
    const result: ToggleFavoriteResponse = {
        favoriteId: `fav_${Date.now()}`,
        isFavorited: true
    }

    return {
        code: 200,
        data: result,
        message: '操作成功'
    }
})

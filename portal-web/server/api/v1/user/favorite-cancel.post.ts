/**
 * 取消收藏
 * POST /api/v1/user/favorite/cancel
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

    // 模拟取消收藏
    const result: ToggleFavoriteResponse = {
        isFavorited: false
    }

    return {
        code: 200,
        data: result,
        message: '操作成功'
    }
})

/**
 * 清除浏览历史
 * POST /api/v1/user/history/clear
 */
import type { ClearHistoryParams, ClearHistoryResponse } from '~~/shared/types/user'

export default defineEventHandler(async (event): Promise<ApiResponse<ClearHistoryResponse>> => {
    const body = await readBody<ClearHistoryParams>(event)

    const { historyIds } = body || {}

    // 模拟清除历史
    const deletedCount = historyIds ? historyIds.length : 10

    return {
        code: 200,
        data: { deletedCount },
        message: '清除成功'
    }
})

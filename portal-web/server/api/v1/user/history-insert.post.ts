/**
 * 插入浏览历史
 * POST /api/v1/user/history/insert
 */
import type { InsertHistoryParams } from '~~/shared/types/user'

export default defineEventHandler(async (event): Promise<ApiResponse<{ historyId: string; viewedAt: string }>> => {
    const body = await readBody<InsertHistoryParams>(event)

    const { type, resourceId } = body

    if (!type || !resourceId) {
        return {
            code: 400,
            data: {} as { historyId: string; viewedAt: string },
            message: '参数错误'
        }
    }

    // 模拟插入浏览历史
    const result = {
        historyId: `h_${Date.now()}`,
        viewedAt: new Date().toISOString()
    }

    return {
        code: 200,
        data: result,
        message: '记录成功'
    }
})

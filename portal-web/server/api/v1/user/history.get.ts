/**
 * 获取浏览历史
 * GET /api/v1/user/history
 */
import type { HistoryListResponse, HistoryListParams } from '~~/shared/types/user'
import { userMockData } from '~~/server/mock/user.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<HistoryListResponse>> => {
    const query = getQuery<HistoryListParams>(event)

    const { type, startDate, endDate, page = 1, pageSize = 10 } = query

    // 过滤数据
    let filteredHistory = userMockData.history.list
    if (type) {
        filteredHistory = filteredHistory.filter(h => h.type === type)
    }
    if (startDate) {
        filteredHistory = filteredHistory.filter(h => new Date(h.viewedAt) >= new Date(startDate))
    }
    if (endDate) {
        filteredHistory = filteredHistory.filter(h => new Date(h.viewedAt) <= new Date(endDate))
    }

    // 分页
    const total = filteredHistory.length
    const startIndex = (Number(page) - 1) * Number(pageSize)
    const endIndex = startIndex + Number(pageSize)
    const list = filteredHistory.slice(startIndex, endIndex)

    return {
        code: 200,
        data: {
            total,
            list
        },
        message: 'success'
    }
})

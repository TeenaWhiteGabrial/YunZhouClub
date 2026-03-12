/**
 * 获取搜索历史
 * GET /api/v1/search/history
 */
import type { SearchHistoryResponse } from '~~/shared/types/search'
import { userMockData } from '~~/server/mock/user.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<SearchHistoryResponse>> => {
    const query = getQuery(event)
    const limit = Number(query.limit) || 10

    const history = userMockData.searchHistory.slice(0, limit)

    return {
        code: 200,
        data: history,
        message: 'success'
    }
})

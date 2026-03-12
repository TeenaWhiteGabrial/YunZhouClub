/**
 * 记录搜索历史
 * POST /api/v1/search/history
 */
export default defineEventHandler(async (): Promise<ApiResponse<null>> => {
    // 模拟记录搜索历史
    return {
        code: 200,
        data: null,
        message: 'success'
    }
})

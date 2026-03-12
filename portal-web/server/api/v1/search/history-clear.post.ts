/**
 * 清除搜索历史
 * POST /api/v1/search/history/clear
 */
export default defineEventHandler(async (): Promise<ApiResponse<null>> => {
    return {
        code: 200,
        data: null,
        message: '清除成功'
    }
})

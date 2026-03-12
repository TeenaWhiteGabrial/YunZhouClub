/**
 * 退出登录
 * POST /api/v1/auth/logout
 */
export default defineEventHandler(async (): Promise<ApiResponse<null>> => {
    // 模拟退出登录
    // 实际场景中需要清除 session 和 token

    return {
        code: 200,
        data: null,
        message: '退出成功'
    }
})

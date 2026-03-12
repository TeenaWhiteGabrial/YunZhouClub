/**
 * 退出登录（MaxKey）
 * POST /api/v1/auth/logout/maxkey
 */
export default defineEventHandler(async (): Promise<ApiResponse<{ redirectUrl: string }>> => {
    // 模拟 MaxKey 登出地址
    const redirectUrl = 'https://maxkey.example.com/logout?token=mock_token'

    return {
        code: 200,
        data: { redirectUrl },
        message: 'success'
    }
})

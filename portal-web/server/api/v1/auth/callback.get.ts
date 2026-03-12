/**
 * OAuth 回调接口
 * GET /api/v1/auth/callback
 */
import type { TokenResponse } from '~~/shared/types/auth'

export default defineEventHandler(async (event): Promise<ApiResponse<TokenResponse>> => {
    const query = getQuery(event)
    const code = query.code as string

    if (!code) {
        return {
            code: 400,
            data: {} as TokenResponse,
            message: '缺少授权码 code'
        }
    }

    // 模拟使用 code 换取 token
    // 实际场景中需要向 MaxKey 发起请求
    const tokenData: TokenResponse = {
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMDAxIiwidXNlcm5hbWUiOiJ6aGFuZ3NhbiIsImlhdCI6MTcwNTQwMDAwMCwiZXhwIjoxNzA1NDA3MjAwfQ.mock_signature',
        token_type: 'Bearer',
        expires_in: 7200,
        refresh_token: 'refresh_token_mock'
    }

    return {
        code: 200,
        data: tokenData,
        message: 'success'
    }
})

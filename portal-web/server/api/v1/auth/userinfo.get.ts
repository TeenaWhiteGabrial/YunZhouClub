/**
 * 获取用户信息
 * GET /api/v1/auth/userinfo
 */
import type { UserProfile } from '~~/shared/types/user'
import { userMockData } from '~~/server/mock/user.mock'

export default defineEventHandler(async (): Promise<ApiResponse<UserProfile>> => {
    return {
        code: 200,
        data: userMockData.userInfo,
        message: 'success'
    }
})

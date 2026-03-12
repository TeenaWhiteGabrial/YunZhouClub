/**
 * 更新用户信息
 * POST /api/v1/user/profile
 */
import type { UpdateProfileParams, UserProfile } from '~~/shared/types/user'
import { userMockData } from '~~/server/mock/user.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<UserProfile>> => {
    const body = await readBody<UpdateProfileParams>(event)

    // 更新用户信息
    if (body.nickname) {
        userMockData.userInfo.nickname = body.nickname
    }
    if (body.avatar) {
        userMockData.userInfo.avatar = body.avatar
    }
    if (body.phone) {
        userMockData.userInfo.phone = body.phone
    }
    if (body.email) {
        userMockData.userInfo.email = body.email
    }

    return {
        code: 200,
        data: userMockData.userInfo,
        message: '更新成功'
    }
})

/**
 * 获取问答详情（门户）
 * GET /api/v1/portal/questions/:id
 */
import type { Question } from '~~/shared/types/community'
import { communityMockData } from '~~/server/mock/community.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<Question>> => {
    const id = getRouterParam(event, 'id')

    if (id === 'q001') {
        // 浏览次数 +1
        communityMockData.questionDetail.viewCount += 1
        return {
            code: 200,
            data: communityMockData.questionDetail,
            message: 'success'
        }
    }

    return {
        code: 404,
        data: {} as Question,
        message: '问题不存在'
    }
})

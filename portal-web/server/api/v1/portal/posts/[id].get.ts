/**
 * 获取实践分享详情（门户）
 * GET /api/v1/portal/posts/:id
 */
import type { Post } from '~~/shared/types/community'
import { communityMockData } from '~~/server/mock/community.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<Post>> => {
    const id = getRouterParam(event, 'id')

    if (id === 'post001') {
        // 浏览次数 +1
        communityMockData.postDetail.viewCount += 1
        return {
            code: 200,
            data: communityMockData.postDetail,
            message: 'success'
        }
    }

    return {
        code: 404,
        data: {} as Post,
        message: '文章不存在'
    }
})

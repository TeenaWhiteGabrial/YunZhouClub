/**
 * 获取热门标签
 * GET /api/v1/portal/tags/hot
 */
import type { HotTagsResponse } from '~~/shared/types/community'
import { communityMockData } from '~~/server/mock/community.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<HotTagsResponse>> => {
    const query = getQuery(event)
    const limit = Number(query.limit) || 20

    // 按使用数量排序，返回热门标签
    const hotTags = [...communityMockData.tags]
        .sort((a, b) => ((b.postCount || 0) + (b.questionCount || 0)) - ((a.postCount || 0) + (a.questionCount || 0)))
        .slice(0, limit)

    return {
        code: 200,
        data: hotTags,
        message: 'success'
    }
})

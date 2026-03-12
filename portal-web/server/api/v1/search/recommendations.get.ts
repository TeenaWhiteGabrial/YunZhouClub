/**
 * 获取首页推荐
 * GET /api/v1/search/recommendations
 */
import type { RecommendationsResponse } from '~~/shared/types/search'
import { knowledgeMockData } from '~~/server/mock/knowledge.mock'
import { communityMockData } from '~~/server/mock/community.mock'

export default defineEventHandler(async (): Promise<ApiResponse<RecommendationsResponse>> => {
    // 模拟推荐数据
    const recommendations: RecommendationsResponse = {
        knowledge: knowledgeMockData.knowledges.slice(0, 3).map(k => ({
            id: k.id,
            title: k.title,
            reason: '基于您的浏览历史'
        })),
        posts: communityMockData.posts.slice(0, 3).map(p => ({
            id: p.id,
            title: p.title,
            reason: '热门技术文章'
        }))
    }

    return {
        code: 200,
        data: recommendations,
        message: 'success'
    }
})

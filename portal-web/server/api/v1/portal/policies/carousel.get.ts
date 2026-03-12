/**
 * 获取政策轮播数据（首页）
 * GET /api/v1/portal/policies/carousel
 */
import type { PolicyCarouselResponse } from '~~/shared/types/policy'
import { policyMockData } from '~~/server/mock/policy.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<PolicyCarouselResponse>> => {
    const query = getQuery(event)
    const limit = Number(query.limit) || 5

    const carousel = policyMockData.carousel.slice(0, limit)

    return {
        code: 200,
        data: carousel,
        message: 'success'
    }
})

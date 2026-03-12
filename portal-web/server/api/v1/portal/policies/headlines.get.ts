/**
 * 获取政策速递（首页）
 * GET /api/v1/portal/policies/headlines
 */
import type { PolicyHeadlinesResponse } from '~~/shared/types/policy'
import { policyMockData } from '~~/server/mock/policy.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<PolicyHeadlinesResponse>> => {
    const query = getQuery(event)
    const limit = Number(query.limit) || 10

    const headlines = policyMockData.policies.slice(0, limit).map(policy => ({
        id: policy.id,
        title: policy.title,
        docNumber: policy.docNumber,
        publishDate: policy.publishDate,
        coverImage: policy.coverImage,
    }))

    return {
        code: 200,
        data: headlines,
        message: 'success'
    }
})

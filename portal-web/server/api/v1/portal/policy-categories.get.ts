/**
 * 获取政策分类列表
 * GET /api/v1/portal/policy-categories
 */
import type { PolicyCategoryListResponse } from '~~/shared/types/policy'
import { policyMockData } from '~~/server/mock/policy.mock'

export default defineEventHandler(async (): Promise<ApiResponse<PolicyCategoryListResponse>> => {
    return {
        code: 200,
        data: policyMockData.categories,
        message: 'success'
    }
})

/**
 * 获取政策详情（门户）
 * GET /api/v1/portal/policies/:id
 */
import type { Policy } from '~~/shared/types/policy'
import { policyMockData } from '~~/server/mock/policy.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<Policy>> => {
    const id = getRouterParam(event, 'id')

    // 模拟查找政策
    if (id === 'p001') {
        // 浏览次数 +1
        policyMockData.policyDetail.viewCount += 1
        return {
            code: 200,
            data: policyMockData.policyDetail,
            message: 'success'
        }
    }

    return {
        code: 404,
        data: {} as Policy,
        message: '政策不存在'
    }
})

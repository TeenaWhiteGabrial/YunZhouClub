/**
 * 获取发布部门列表
 * GET /api/v1/portal/departments
 */
import type { DepartmentListResponse } from '~~/shared/types/policy'
import { policyMockData } from '~~/server/mock/policy.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<DepartmentListResponse>> => {
    const query = getQuery(event)
    const region = query.region as string

    // 如果有地区筛选，可以返回对应地区的部门
    // 这里简化处理，返回所有部门
    return {
        code: 200,
        data: policyMockData.departments,
        message: 'success'
    }
})

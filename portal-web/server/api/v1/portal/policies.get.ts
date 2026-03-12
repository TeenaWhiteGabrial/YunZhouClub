/**
 * 获取政策列表（门户）
 * GET /api/v1/portal/policies
 */
import type { PolicyListResponse, PolicyListParams } from '~~/shared/types/policy'
import { policyMockData } from '~~/server/mock/policy.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<PolicyListResponse>> => {
    const query = getQuery<PolicyListParams>(event)

    const {
        categoryId,
        region,
        department,
        keyword,
        sortBy = 'publishDate',
        sortOrder = 'desc',
        page = 1,
        pageSize = 10
    } = query

    // 过滤数据
    let filteredPolicies = policyMockData.policies.filter(policy => {
        if (categoryId && policy.categoryId !== categoryId) return false
        if (region && policy.region !== region) return false
        if (department && policy.department !== department) return false
        if (keyword && !policy.title.includes(keyword) && !policy.summary?.includes(keyword)) return false
        return true
    })

    // 排序
    filteredPolicies.sort((a, b) => {
        let comparison = 0
        if (sortBy === 'publishDate') {
            comparison = new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime()
        } else if (sortBy === 'viewCount') {
            comparison = a.viewCount - b.viewCount
        } else if (sortBy === 'downloadCount') {
            comparison = a.downloadCount - b.downloadCount
        }
        return sortOrder === 'desc' ? -comparison : comparison
    })

    // 分页
    const total = filteredPolicies.length
    const startIndex = (Number(page) - 1) * Number(pageSize)
    const endIndex = startIndex + Number(pageSize)
    const list = filteredPolicies.slice(startIndex, endIndex)

    return {
        code: 200,
        data: {
            total,
            list
        },
        message: 'success'
    }
})

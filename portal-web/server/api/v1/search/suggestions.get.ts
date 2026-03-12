/**
 * 搜索建议
 * GET /api/v1/search/suggestions
 */
import type { SearchSuggestionsResponse } from '~~/shared/types/search'
import { policyMockData } from '~~/server/mock/policy.mock'
import { knowledgeMockData } from '~~/server/mock/knowledge.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<SearchSuggestionsResponse>> => {
    const query = getQuery(event)
    const keyword = query.keyword as string
    const limit = Number(query.limit) || 5

    if (!keyword) {
        return {
            code: 400,
            data: [],
            message: '关键词不能为空'
        }
    }

    const suggestions: SearchSuggestionsResponse = []

    // 从政策标题中获取建议
    policyMockData.policies.forEach(policy => {
        if (policy.title.includes(keyword) && suggestions.length < limit) {
            suggestions.push({
                text: policy.title,
                type: 'document',
                id: policy.id
            })
        }
    })

    // 从知识标题中获取建议
    knowledgeMockData.knowledges.forEach(knowledge => {
        if (knowledge.title.includes(keyword) && suggestions.length < limit) {
            suggestions.push({
                text: knowledge.title,
                type: 'document',
                id: knowledge.id
            })
        }
    })

    // 添加关键词建议
    if (suggestions.length < limit) {
        suggestions.push({
            text: keyword,
            type: 'keyword',
            count: 10
        })
    }

    return {
        code: 200,
        data: suggestions.slice(0, limit),
        message: 'success'
    }
})

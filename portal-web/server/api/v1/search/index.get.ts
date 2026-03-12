/**
 * 智能搜索
 * GET /api/v1/search
 */
import type { SearchResponse, SearchParams } from '~~/shared/types/search'
import { policyMockData } from '~~/server/mock/policy.mock'
import { knowledgeMockData } from '~~/server/mock/knowledge.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<SearchResponse>> => {
    const query = getQuery<SearchParams>(event)

    const { keyword, type = 'all', page = 1, pageSize = 10 } = query

    if (!keyword) {
        return {
            code: 400,
            data: {} as SearchResponse,
            message: '搜索关键词不能为空'
        }
    }

    const results: Array<{
        id: string
        type: 'policy' | 'knowledge'
        title: string
        highlight: string
        score: number
        metadata: Record<string, string>
    }> = []

    // 搜索政策
    if (type === 'all' || type === 'policy') {
        policyMockData.policies.forEach(policy => {
            if (policy.title.includes(keyword) || policy.summary?.includes(keyword)) {
                const score = policy.title.includes(keyword) ? 0.95 : 0.8
                results.push({
                    id: policy.id,
                    type: 'policy',
                    title: policy.title,
                    highlight: policy.title.replace(keyword, `<em>${keyword}</em>`),
                    score,
                    metadata: {
                        docNumber: policy.docNumber,
                        publishDate: policy.publishDate
                    }
                })
            }
        })
    }

    // 搜索知识
    if (type === 'all' || type === 'knowledge') {
        knowledgeMockData.knowledges.forEach(knowledge => {
            if (knowledge.title.includes(keyword)) {
                const score = 0.9
                results.push({
                    id: knowledge.id,
                    type: 'knowledge',
                    title: knowledge.title,
                    highlight: knowledge.title.replace(keyword, `<em>${keyword}</em>`),
                    score,
                    metadata: {
                        version: knowledge.version,
                        docTypeName: knowledge.docTypeName
                    }
                })
            }
        })
    }

    // 按相关性排序
    results.sort((a, b) => b.score - a.score)

    // 分页
    const total = results.length
    const startIndex = (Number(page) - 1) * Number(pageSize)
    const endIndex = startIndex + Number(pageSize)
    const list = results.slice(startIndex, endIndex)

    // 生成搜索建议
    const suggestions = [keyword, `${keyword}技术`, `${keyword}方案`]

    return {
        code: 200,
        data: {
            total,
            list,
            suggestions
        },
        message: 'success'
    }
})

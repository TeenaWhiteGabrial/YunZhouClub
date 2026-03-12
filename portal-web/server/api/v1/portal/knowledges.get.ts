/**
 * 获取知识列表（门户）
 * GET /api/v1/portal/knowledges
 */
import type { KnowledgeListResponse, KnowledgeListParams } from '~~/shared/types/knowledge'
import { knowledgeMockData } from '~~/server/mock/knowledge.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<KnowledgeListResponse>> => {
    const query = getQuery<KnowledgeListParams>(event)

    const {
        projectStageId,
        productModuleId,
        techStackId,
        languageId,
        docTypeId,
        keyword,
        page = 1,
        pageSize = 10
    } = query

    // 过滤数据
    let filteredKnowledges = knowledgeMockData.knowledges.filter(knowledge => {
        if (projectStageId && knowledge.projectStageId !== projectStageId) return false
        if (productModuleId && knowledge.productModuleId !== productModuleId) return false
        if (techStackId && !knowledge.techStackIds?.includes(techStackId)) return false
        if (languageId && knowledge.author.userId !== languageId) return false
        if (docTypeId && knowledge.docTypeId !== docTypeId) return false
        if (keyword && !knowledge.title.includes(keyword)) return false
        return true
    })

    // 分页
    const total = filteredKnowledges.length
    const startIndex = (Number(page) - 1) * Number(pageSize)
    const endIndex = startIndex + Number(pageSize)
    const list = filteredKnowledges.slice(startIndex, endIndex)

    return {
        code: 200,
        data: {
            total,
            list
        },
        message: 'success'
    }
})

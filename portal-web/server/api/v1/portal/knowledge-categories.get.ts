/**
 * 获取知识分类列表（门户）
 * GET /api/v1/portal/knowledge-categories
 */
import type { KnowledgeCategories } from '~~/shared/types/knowledge'
import { knowledgeMockData } from '~~/server/mock/knowledge.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<KnowledgeCategories>> => {
    const query = getQuery(event)
    const dimension = query.dimension as string

    // 如果指定了维度，只返回对应维度的分类
    if (dimension) {
        const result = {
            projectStage: dimension === 'projectStage' ? knowledgeMockData.categories.projectStage : [],
            productModule: dimension === 'productModule' ? knowledgeMockData.categories.productModule : [],
            techStack: dimension === 'techStack' ? knowledgeMockData.categories.techStack : [],
            language: dimension === 'language' ? knowledgeMockData.categories.language : [],
            docType: dimension === 'docType' ? knowledgeMockData.categories.docType : []
        }
        return {
            code: 200,
            data: result,
            message: 'success'
        }
    }

    // 返回所有分类维度
    return {
        code: 200,
        data: knowledgeMockData.categories,
        message: 'success'
    }
})

/**
 * 获取知识版本历史
 * GET /api/v1/portal/knowledges/:id/versions
 */
import type { KnowledgeVersionListResponse } from '~~/shared/types/knowledge'
import { knowledgeMockData } from '~~/server/mock/knowledge.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<KnowledgeVersionListResponse>> => {
    const id = getRouterParam(event, 'id')

    if (id === 'k001') {
        return {
            code: 200,
            data: knowledgeMockData.versions,
            message: 'success'
        }
    }

    return {
        code: 404,
        data: [],
        message: '知识不存在'
    }
})

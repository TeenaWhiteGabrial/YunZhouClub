/**
 * 获取知识详情（门户）
 * GET /api/v1/portal/knowledges/:id
 */
import type { Knowledge } from '~~/shared/types/knowledge'
import { knowledgeMockData } from '~~/server/mock/knowledge.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<Knowledge>> => {
    const id = getRouterParam(event, 'id')

    // 模拟查找知识
    if (id === 'k001') {
        // 浏览次数 +1
        knowledgeMockData.knowledgeDetail.viewCount += 1
        return {
            code: 200,
            data: knowledgeMockData.knowledgeDetail,
            message: 'success'
        }
    }

    return {
        code: 404,
        data: {} as Knowledge,
        message: '知识不存在'
    }
})

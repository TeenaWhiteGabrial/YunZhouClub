/**
 * 获取问答列表（门户）
 * GET /api/v1/portal/questions
 */
import type { QuestionListResponse, QuestionListParams } from '~~/shared/types/community'
import { communityMockData } from '~~/server/mock/community.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<QuestionListResponse>> => {
    const query = getQuery<QuestionListParams>(event)

    const {
        tagId,
        status,
        keyword,
        sortBy = 'latest',
        page = 1,
        pageSize = 10
    } = query

    // 过滤数据
    let filteredQuestions = communityMockData.questions.filter(question => {
        if (tagId && !question.tags.some(t => t.id === tagId)) return false
        if (status && question.status !== status) return false
        if (keyword && !question.title.includes(keyword) && !question.summary.includes(keyword)) return false
        return true
    })

    // 排序
    if (sortBy === 'latest') {
        filteredQuestions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    } else if (sortBy === 'hot') {
        filteredQuestions.sort((a, b) => b.viewCount - a.viewCount)
    } else if (sortBy === 'unanswered') {
        filteredQuestions.sort((a, b) => a.answerCount - b.answerCount)
    }

    // 分页
    const total = filteredQuestions.length
    const startIndex = (Number(page) - 1) * Number(pageSize)
    const endIndex = startIndex + Number(pageSize)
    const list = filteredQuestions.slice(startIndex, endIndex)

    return {
        code: 200,
        data: {
            total,
            list
        },
        message: 'success'
    }
})

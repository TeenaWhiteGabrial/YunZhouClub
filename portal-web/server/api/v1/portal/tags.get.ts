/**
 * 获取标签列表
 * GET /api/v1/portal/tags
 */
import type { TagListResponse, TagListParams } from '~~/shared/types/community'
import { communityMockData } from '~~/server/mock/community.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<TagListResponse>> => {
    const query = getQuery<TagListParams>(event)

    const {
        keyword,
        sortBy = 'name',
        page = 1,
        pageSize = 20
    } = query

    // 过滤数据
    let filteredTags = communityMockData.tags.filter(tag => {
        if (keyword && !tag.name.includes(keyword)) return false
        return true
    })

    // 排序
    if (sortBy === 'name') {
        filteredTags.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'count') {
        filteredTags.sort((a, b) => (b.postCount || 0) + (b.questionCount || 0) - ((a.postCount || 0) + (a.questionCount || 0)))
    }

    // 分页
    const total = filteredTags.length
    const startIndex = (Number(page) - 1) * Number(pageSize)
    const endIndex = startIndex + Number(pageSize)
    const list = filteredTags.slice(startIndex, endIndex)

    return {
        code: 200,
        data: {
            total,
            list
        },
        message: 'success'
    }
})

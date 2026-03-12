/**
 * 获取实践分享列表（门户）
 * GET /api/v1/portal/posts
 */
import type { PostListResponse, PostListParams } from '~~/shared/types/community'
import { communityMockData } from '~~/server/mock/community.mock'

export default defineEventHandler(async (event): Promise<ApiResponse<PostListResponse>> => {
    const query = getQuery<PostListParams>(event)

    const {
        tagId,
        authorId,
        keyword,
        sortBy = 'latest',
        page = 1,
        pageSize = 10
    } = query

    // 过滤数据
    let filteredPosts = communityMockData.posts.filter(post => {
        if (tagId && !post.tags.some(t => t.id === tagId)) return false
        if (authorId && post.author.userId !== authorId) return false
        if (keyword && !post.title.includes(keyword) && !post.summary.includes(keyword)) return false
        return true
    })

    // 排序
    if (sortBy === 'latest') {
        filteredPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    } else if (sortBy === 'hot') {
        filteredPosts.sort((a, b) => b.likeCount - a.likeCount)
    } else if (sortBy === 'viewCount') {
        filteredPosts.sort((a, b) => b.viewCount - a.viewCount)
    }

    // 分页
    const total = filteredPosts.length
    const startIndex = (Number(page) - 1) * Number(pageSize)
    const endIndex = startIndex + Number(pageSize)
    const list = filteredPosts.slice(startIndex, endIndex)

    return {
        code: 200,
        data: {
            total,
            list
        },
        message: 'success'
    }
})

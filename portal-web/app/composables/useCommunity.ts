import type {
    PostListResponse,
    PostListParams,
    Post,
    QuestionListResponse,
    QuestionListParams,
    Question,
    TagListResponse,
    TagListParams,
    HotTagsResponse,
    CreatePostParams,
    CreateQuestionParams,
    CreateAnswerParams,
    LikeResponse,
    BestAnswerResponse
} from '~~/shared/types/community'

/**
 * 技术交流社区相关接口封装
 */
export function useCommunity() {
    const config = useRuntimeConfig()
    const baseURL =  '/community/v1'

    // ========== 实践分享 ==========

    /**
     * 获取实践分享列表
     */
    const getPostList = (params: PostListParams) =>
        useSimpleFetch<PostListResponse>(`${baseURL}/portal/posts`, {
            method: 'GET',
            query: params
        })

    /**
     * 获取实践分享详情
     */
    const getPostDetail = (id: string) =>
        useSimpleFetch<Post>(`${baseURL}/portal/posts/${id}`, {
            method: 'GET'
        })

    /**
     * 创建实践分享
     */
    const createPost = (data: CreatePostParams) =>
        useSimpleFetch<{ id: string; title: string }>(`${baseURL}/portal/posts`, {
            method: 'POST',
            body: data
        })

    /**
     * 更新实践分享
     */
    const updatePost = (id: string, data: Partial<CreatePostParams>) =>
        useSimpleFetch<null>(`${baseURL}/portal/posts/${id}/update`, {
            method: 'POST',
            body: data
        })

    /**
     * 删除实践分享
     */
    const deletePost = (id: string) =>
        useSimpleFetch<null>(`${baseURL}/portal/posts/${id}/delete`, {
            method: 'POST'
        })

    /**
     * 点赞实践分享
     */
    const likePost = (id: string) =>
        useSimpleFetch<LikeResponse>(`${baseURL}/portal/posts/${id}/like`, {
            method: 'POST'
        })

    /**
     * 取消点赞实践分享
     */
    const unlikePost = (id: string) =>
        useSimpleFetch<LikeResponse>(`${baseURL}/portal/posts/${id}/unlike`, {
            method: 'POST'
        })

    // ========== 技术问答 ==========

    /**
     * 获取问答列表
     */
    const getQuestionList = (params: QuestionListParams) =>
        useSimpleFetch<QuestionListResponse>(`${baseURL}/portal/questions`, {
            method: 'GET',
            query: params
        })

    /**
     * 获取问答详情
     */
    const getQuestionDetail = (id: string) =>
        useSimpleFetch<Question>(`${baseURL}/portal/questions/${id}`, {
            method: 'GET'
        })

    /**
     * 创建问题
     */
    const createQuestion = (data: CreateQuestionParams) =>
        useSimpleFetch<{ id: string; title: string }>(`${baseURL}/portal/questions`, {
            method: 'POST',
            body: data
        })

    /**
     * 更新问题
     */
    const updateQuestion = (id: string, data: Partial<CreateQuestionParams>) =>
        useSimpleFetch<null>(`${baseURL}/portal/questions/${id}/update`, {
            method: 'POST',
            body: data
        })

    /**
     * 删除问题
     */
    const deleteQuestion = (id: string) =>
        useSimpleFetch<null>(`${baseURL}/portal/questions/${id}/delete`, {
            method: 'POST'
        })

    /**
     * 创建回答
     */
    const createAnswer = (questionId: string, data: CreateAnswerParams) =>
        useSimpleFetch<{ id: string }>(`${baseURL}/portal/questions/${questionId}/answers`, {
            method: 'POST',
            body: data
        })

    /**
     * 更新回答
     */
    const updateAnswer = (answerId: string, data: { content: string }) =>
        useSimpleFetch<null>(`${baseURL}/portal/answers/${answerId}/update`, {
            method: 'POST',
            body: data
        })

    /**
     * 删除回答
     */
    const deleteAnswer = (answerId: string) =>
        useSimpleFetch<null>(`${baseURL}/portal/answers/${answerId}/delete`, {
            method: 'POST'
        })

    /**
     * 设置最佳答案
     */
    const setBestAnswer = (questionId: string, answerId: string) =>
        useSimpleFetch<BestAnswerResponse>(`${baseURL}/portal/questions/${questionId}/answers/${answerId}/best`, {
            method: 'POST'
        })

    /**
     * 点赞回答
     */
    const likeAnswer = (answerId: string) =>
        useSimpleFetch<LikeResponse>(`${baseURL}/portal/answers/${answerId}/like`, {
            method: 'POST'
        })

    /**
     * 取消点赞回答
     */
    const unlikeAnswer = (answerId: string) =>
        useSimpleFetch<LikeResponse>(`${baseURL}/portal/answers/${answerId}/unlike`, {
            method: 'POST'
        })

    // ========== 标签 ==========

    /**
     * 获取标签列表
     */
    const getTagList = (params: TagListParams) =>
        useSimpleFetch<TagListResponse>(`${baseURL}/portal/tags`, {
            method: 'GET',
            query: params
        })

    /**
     * 获取热门标签
     */
    const getHotTags = (limit?: number) =>
        useSimpleFetch<HotTagsResponse>(`${baseURL}/portal/tags/hot`, {
            method: 'GET',
            query: { limit }
        })

    return {
        // 实践分享
        getPostList,
        getPostDetail,
        createPost,
        updatePost,
        deletePost,
        likePost,
        unlikePost,
        // 技术问答
        getQuestionList,
        getQuestionDetail,
        createQuestion,
        updateQuestion,
        deleteQuestion,
        createAnswer,
        updateAnswer,
        deleteAnswer,
        setBestAnswer,
        likeAnswer,
        unlikeAnswer,
        // 标签
        getTagList,
        getHotTags
    }
}

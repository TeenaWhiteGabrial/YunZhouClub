import type {
    KnowledgeListResponse,
    KnowledgeListParams,
    Knowledge,
    KnowledgeCategories,
    KnowledgeVersionListResponse,
    VersionCompareResponse
} from '~~/shared/types/knowledge'

/**
 * 知识管理相关接口封装
 */
export function useKnowledge() {
    const config = useRuntimeConfig()
    const baseURL = '/community/v1'

    /**
     * 获取知识分类列表
     */
    const getKnowledgeCategories = (dimension?: string) =>
        useSimpleFetch<KnowledgeCategories>(`${baseURL}/portal/knowledge-categories`, {
            method: 'GET',
            query: { dimension }
        })

    /**
     * 获取知识列表
     */
    const getKnowledgeList = (params: KnowledgeListParams) =>
        useSimpleFetch<KnowledgeListResponse>(`${baseURL}/portal/knowledges`, {
            method: 'GET',
            query: params
        })

    /**
     * 获取知识详情
     */
    const getKnowledgeDetail = (id: string) =>
        useSimpleFetch<Knowledge>(`${baseURL}/portal/knowledges/${id}`, {
            method: 'GET'
        })

    /**
     * 获取知识版本历史
     */
    const getKnowledgeVersions = (id: string) =>
        useSimpleFetch<KnowledgeVersionListResponse>(`${baseURL}/portal/knowledges/${id}/versions`, {
            method: 'GET'
        })

    /**
     * 获取知识版本对比
     */
    const compareKnowledgeVersions = (id: string, oldVersionId: string, newVersionId: string) =>
        useSimpleFetch<VersionCompareResponse>(`${baseURL}/portal/knowledges/${id}/versions/compare`, {
            method: 'GET',
            query: { oldVersionId, newVersionId }
        })

    return {
        getKnowledgeCategories,
        getKnowledgeList,
        getKnowledgeDetail,
        getKnowledgeVersions,
        compareKnowledgeVersions
    }
}

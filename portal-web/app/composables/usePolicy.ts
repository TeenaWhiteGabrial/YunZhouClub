import type {
    PolicyListResponse,
    PolicyListParams,
    Policy,
    PolicyCarouselResponse,
    PolicyHeadlinesResponse,
    PolicyCategoryListResponse,
    DepartmentListResponse
} from '~~/shared/types/policy'

/**
 * 政策相关接口封装
 */
export function usePolicy() {
    const config = useRuntimeConfig()
    const baseURL = '/community/v1'

    /**
     * 获取政策列表
     */
    const getPolicyList = (params: PolicyListParams) =>
        useSimpleFetch<PolicyListResponse>(`${baseURL}/portal/policies`, {
            method: 'GET',
            query: params
        })

    /**
     * 获取政策详情
     */
    const getPolicyDetail = (id: string) =>
        useSimpleFetch<Policy>(`${baseURL}/portal/policies/${id}`, {
            method: 'GET'
        })

    /**
     * 获取政策轮播数据（首页）
     */
    const getPolicyCarousel = (limit?: number) =>
        useSimpleFetch<PolicyCarouselResponse>(`${baseURL}/portal/policies/carousel`, {
            method: 'GET',
            query: { limit }
        })

    /**
     * 获取政策速递（首页）
     */
    const getPolicyHeadlines = (limit?: number) =>
        useSimpleFetch<PolicyHeadlinesResponse>(`${baseURL}/portal/policies/headlines`, {
            method: 'GET',
            query: { limit }
        })

    /**
     * 获取政策分类列表
     */
    const getPolicyCategories = () =>
        useSimpleFetch<PolicyCategoryListResponse>(`${baseURL}/portal/policy-categories`, {
            method: 'GET'
        })

    /**
     * 获取发布部门列表
     */
    const getDepartments = (region?: string) =>
        useSimpleFetch<DepartmentListResponse>(`${baseURL}/portal/departments`, {
            method: 'GET',
            query: { region }
        })

    return {
        getPolicyList,
        getPolicyDetail,
        getPolicyCarousel,
        getPolicyHeadlines,
        getPolicyCategories,
        getDepartments
    }
}

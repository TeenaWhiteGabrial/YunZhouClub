/**
 * 门户 API 接口封装
 * 仅包含门户端接口，不包含管理后台接口
 */

import type { ApiResponse } from '~~/shared/types/response'

// ============== 类型定义 ==============

/** 分页响应数据结构 */
export interface PaginatedResponse<T> {
  total: number
  list: T[]
}

/** 政策列表项 */
export interface PolicyItem {
  id: string
  title: string
  docNumber: string
  department: string
  categoryId: string
  categoryName: string
  region: string
  publishDate: string
  summary: string
  hasInterpretation: boolean
  viewCount: number
  downloadCount: number
}

/** 政策详情 */
export interface PolicyDetail {
  id: string
  title: string
  docNumber: string
  department: string
  categoryId: string
  categoryName: string
  region: string
  publishDate: string
  content: string
  attachments: {
    id: string
    name: string
    url: string
    size: number
  }[]
  interpretation?: {
    id: string
    content: string
    images: string[]
  }
  viewCount: number
  downloadCount: number
  isFavorited: boolean
}

/** 轮播图数据 */
export interface PolicyCarouselItem {
  id: string
  title: string
  docNumber: string
  publishDate: string
  bannerImage: string
}

/** 政策速递项 */
export interface PolicyHeadlineItem {
  id: string
  title: string
  docNumber: string
  publishDate: string
}

/** 分类项 */
export interface CategoryItem {
  id: string
  name: string
  parentId?: string | null
  children?: CategoryItem[]
}

/** 部门项 */
export interface DepartmentItem {
  id: string
  name: string
}

/** 知识列表项 */
export interface KnowledgeItem {
  id: string
  title: string
  version: string
  docTypeId: string
  docTypeName: string
  projectStageId: string
  projectStageName: string
  permissionLevel: string
  updatedAt: string
  author: {
    userId: string
    nickname: string
  }
  viewCount: number
  downloadCount: number
  hasAttachment: boolean
}

/** 知识详情 */
export interface KnowledgeDetail {
  id: string
  title: string
  version: string
  content: string
  docTypeId: string
  docTypeName: string
  projectStageId: string
  productModuleId?: string
  techStackIds?: string[]
  languageId?: string
  permissionLevel: string
  permissionLevelName: string
  status: string
  author: {
    userId: string
    nickname: string
  }
  attachments: {
    id: string
    name: string
    url: string
    size: number
  }[]
  viewCount: number
  downloadCount: number
  isFavorited: boolean
  hasPermission: boolean
}

/** 知识分类 */
export interface KnowledgeCategories {
  projectStage?: CategoryItem[]
  productModule?: CategoryItem[]
  techStack?: CategoryItem[]
  language?: CategoryItem[]
  docType?: CategoryItem[]
}

/** 版本历史项 */
export interface VersionItem {
  versionId: string
  version: string
  changeSummary: string
  author: {
    userId: string
    nickname: string
  }
  createdAt: string
}

// ============== 查询参数类型 ==============

export interface PolicyListQuery {
  categoryId?: string
  region?: string
  department?: string
  keyword?: string
  sortBy?: string
  sortOrder?: string
  page?: number
  pageSize?: number
}

export interface KnowledgeListQuery {
  projectStageId?: string
  productModuleId?: string
  techStackId?: string
  languageId?: string
  docTypeId?: string
  keyword?: string
  page?: number
  pageSize?: number
}

// ============== API 函数 ==============

/**
 * 获取政策列表
 */
export async function getPolicyList(query: PolicyListQuery = {}) {
  return await useSimpleFetch<ApiResponse<PaginatedResponse<PolicyItem>>>('/api/v1/portal/policies', {
    method: 'GET',
    query
  })
}

/**
 * 获取政策详情
 */
export async function getPolicyDetail(id: string) {
  return await useSimpleFetch<ApiResponse<PolicyDetail>>(`/api/v1/portal/policies/${id}`, {
    method: 'GET'
  })
}

/**
 * 获取政策轮播数据
 */
export async function getPolicyCarousel(limit: number = 5) {
  return await useSimpleFetch<ApiResponse<PolicyCarouselItem[]>>(
    '/api/v1/portal/policies/carousel',
    {
      method: 'GET',
      query: { limit }
    }
  )
}

/**
 * 获取政策速递
 */
export async function getPolicyHeadlines(limit: number = 10) {
  return await useSimpleFetch<ApiResponse<PolicyHeadlineItem[]>>(
    '/api/v1/portal/policies/headlines',
    {
      method: 'GET',
      query: { limit }
    }
  )
}

/**
 * 获取政策分类列表
 */
export async function getPolicyCategories() {
  return await useSimpleFetch<ApiResponse<CategoryItem[]>>(
    '/api/v1/portal/policy-categories',
    {
      method: 'GET'
    }
  )
}

/**
 * 获取发布部门列表
 */
export async function getDepartments(region?: string) {
  return await useSimpleFetch<ApiResponse<DepartmentItem[]>>(
    '/api/v1/portal/departments',
    {
      method: 'GET',
      query: region ? { region } : {}
    }
  )
}

/**
 * 获取知识分类列表
 */
export async function getKnowledgeCategories(dimension?: string) {
  const query: Record<string, string> = {}
  if (dimension) {
    query.dimension = dimension
  }
  return await useSimpleFetch<ApiResponse<KnowledgeCategories>>(
    '/api/v1/portal/knowledge-categories',
    {
      method: 'GET',
      query
    }
  )
}

/**
 * 获取知识列表
 */
export async function getKnowledgeList(query: KnowledgeListQuery = {}) {
  return await useSimpleFetch<ApiResponse<PaginatedResponse<KnowledgeItem>>>(
    '/api/v1/portal/knowledges',
    {
      method: 'GET',
      query
    }
  )
}

/**
 * 获取知识详情
 */
export async function getKnowledgeDetail(id: string) {
  return await useSimpleFetch<ApiResponse<KnowledgeDetail>>(
    `/api/v1/portal/knowledges/${id}`,
    {
      method: 'GET'
    }
  )
}

/**
 * 获取知识版本历史
 */
export async function getKnowledgeVersions(id: string) {
  return await useSimpleFetch<ApiResponse<VersionItem[]>>(
    `/api/v1/portal/knowledges/${id}/versions`,
    {
      method: 'GET'
    }
  )
}

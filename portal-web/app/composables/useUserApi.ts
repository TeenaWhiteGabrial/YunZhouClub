/**
 * 用户中心 API 接口封装
 */

import type { ApiResponse } from '~~/shared/types/response'
import type { PaginatedResponse } from './usePortalApi'

// ============== 类型定义 ==============

/** 用户信息 */
export interface UserInfo {
  userId: string
  username: string
  nickname: string
  avatar: string
  phone: string
  email: string
  role: string
  docPermissionLevel: string
  createdAt: string
  lastLoginAt: string
}

/** 更新用户信息请求参数 */
export interface UpdateProfileParams {
  nickname?: string
  avatar?: string
  phone?: string
  email?: string
}

/** 收藏列表项 */
export interface FavoriteItem {
  favoriteId: string
  type: string
  resource: {
    id: string
    title: string
    docNumber?: string
    publishDate?: string
  }
  favoritedAt: string
}

/** 收藏列表查询参数 */
export interface FavoritesQuery {
  type?: string
  page?: number
  pageSize?: number
}

/** 浏览历史项 */
export interface HistoryItem {
  historyId: string
  type: string
  resource: {
    id: string
    title: string
  }
  viewedAt: string
  viewDuration?: number
}

/** 浏览历史查询参数 */
export interface HistoryQuery {
  type?: string
  startDate?: string
  endDate?: string
  page?: number
  pageSize?: number
}

/** 插入浏览历史参数 */
export interface InsertHistoryParams {
  type: string
  resourceId: string
  viewDuration?: number
}

/** 收藏/取消收藏参数 */
export interface ToggleFavoriteParams {
  type: string
  resourceId: string
}

/** 收藏响应 */
export interface ToggleFavoriteResponse {
  favoriteId: string
  isFavorited: boolean
}

/** 清除历史响应 */
export interface ClearHistoryResponse {
  deletedCount: number
}

// ============== API 函数 ==============

/**
 * 获取用户信息
 */
export async function getUserInfo() {
  return await useSimpleFetch<ApiResponse<UserInfo>>(
    '/api/v1/auth/userinfo',
    {
      method: 'GET'
    }
  )
}

/**
 * 更新用户信息
 */
export async function updateProfile(params: UpdateProfileParams) {
  return await useSimpleFetch<ApiResponse<UserInfo>>(
    '/api/v1/user/profile',
    {
      method: 'POST',
      body: params
    }
  )
}

/**
 * 获取收藏列表
 */
export async function getFavorites(query: FavoritesQuery = {}) {
  return await useSimpleFetch<ApiResponse<PaginatedResponse<FavoriteItem>>>(
    '/api/v1/user/favorites',
    {
      method: 'GET',
      query
    }
  )
}

/**
 * 添加收藏
 */
export async function addFavorite(params: ToggleFavoriteParams) {
  return await useSimpleFetch<ApiResponse<ToggleFavoriteResponse>>(
    '/api/v1/user/favorite',
    {
      method: 'POST',
      body: params
    }
  )
}

/**
 * 取消收藏
 */
export async function cancelFavorite(params: ToggleFavoriteParams) {
  return await useSimpleFetch<ApiResponse<ToggleFavoriteResponse>>(
    '/api/v1/user/favorite/cancel',
    {
      method: 'POST',
      body: params
    }
  )
}

/**
 * 获取浏览历史
 */
export async function getHistory(query: HistoryQuery = {}) {
  return await useSimpleFetch<ApiResponse<PaginatedResponse<HistoryItem>>>(
    '/api/v1/user/history',
    {
      method: 'GET',
      query
    }
  )
}

/**
 * 插入浏览历史
 */
export async function insertHistory(params: InsertHistoryParams) {
  return await useSimpleFetch<ApiResponse<{ historyId: string; viewedAt: string }>>(
    '/api/v1/user/history/insert',
    {
      method: 'POST',
      body: params
    }
  )
}

/**
 * 清除浏览历史
 */
export async function clearHistory(historyIds?: string[]) {
  return await useSimpleFetch<ApiResponse<ClearHistoryResponse>>(
    '/api/v1/user/history/clear',
    {
      method: 'POST',
      body: historyIds ? { historyIds } : {}
    }
  )
}

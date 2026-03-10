
import type { FetchOptions, ResponseType } from 'ofetch'

/**
 * 简单请求
 * @param url 
 * @param options 
 * @returns 
 */
interface SimpleFetchOptions<T extends ResponseType = 'json'> extends FetchOptions<T> {
    noToken?: boolean,
    withBear?: boolean,
    /** 手动添加配置表里的baseURL */
    addBaseUrl?: boolean,
    /** 添加项目基础路由 */
    withBaseRouter?: boolean
}

function createErrorResult(message: string) {
    return {
        code: 500,
        message,
        msg: message,
        data: null
    }
}

function attachAuthHeader(headers: HeadersInit | undefined, token: string | null) {
    const headerMap = new Headers(headers as any ?? {})
    if (token && !headerMap.has('Authorization')) {
        // headerMap.set('Authorization', `Bearer ${token}`)
        headerMap.set('Authorization', token)
    }
    return Object.fromEntries(headerMap.entries())
}

function validateResponsePayload(payload: unknown) {
    if (payload === null || payload === undefined) {
        throw new Error('响应数据为空')
    }

    if (typeof payload === 'object' && !Array.isArray(payload)) {
        const hasCode = Object.prototype.hasOwnProperty.call(payload, 'code')
        // 如果对象有 code 属性，验证其值是否有效
        if (hasCode) {
            const codeValue = (payload as any).code
            if (codeValue === undefined || codeValue === null) {
                throw new Error('响应数据格式不正确: code 值为空')
            }
        }
        // 如果对象有 data 属性，验证其值是否有效
        if (Object.prototype.hasOwnProperty.call(payload, 'data')) {
            const dataValue = (payload as any).data
            if (dataValue === undefined) {
                throw new Error('响应数据格式不正确: data 值为 undefined')
            }
        }
    }
}

function callMaybeArrayHook(hook: any, ctx: any) {
    if (!hook) return
    if (Array.isArray(hook)) {
        for (const fn of hook) {
            fn(ctx)
        }
        return
    }
    hook(ctx)
}

export async function useSimpleFetch<R = any, T extends ResponseType = 'json'>(
    url: string,
    options: SimpleFetchOptions<T> = {}
) {
    const config = useRuntimeConfig()
    const authStore = useAuthStore()
    const rawOptions: Record<string, any> = { ...options }
    const tokenType = config.public.tokenType

    // 处理token逻辑
    let token = null
    if (!rawOptions.noToken) {
        // 只有当不需要禁用token时才处理
        if (authStore.token) {
            // 如果有token
            if (tokenType) {
                // 如果有token类型，格式化为 "类型 token"
                token = `${tokenType} ${authStore.token}`
            } else {
                // 否则直接使用token
                token = authStore.token
            }
        }
    }

    const originalOnResponse = rawOptions.onResponse
    const originalOnResponseError = rawOptions.onResponseError

    delete rawOptions.noToken
    delete rawOptions.onResponse
    delete rawOptions.onResponseError
    const commonHeaders = attachAuthHeader(rawOptions.headers, token)
    delete rawOptions.headers

    const handleError = (err: unknown) => {
        console.error('useSimpleFetch 错误:', err)
        const message = err instanceof Error ? err.message : '未知错误'
        return createErrorResult(message) as R
    }

    try {
        // 处理 baseURL：如果是绝对 URL，删除 baseURL；否则使用配置中的 apiBase（如果有）或当前域名
        const isAbsoluteUrl = url.startsWith('http://') || url.startsWith('https://')
        if (isAbsoluteUrl) {
            delete rawOptions.baseURL
        } else if (!rawOptions.baseURL) {
            // 使用配置的baseURL
            if (rawOptions.addBaseUrl && config.public.apiBase){
                rawOptions.baseURL = config.public.apiBase
            // 使用当前域名，不加基础路由
            } else if (import.meta.client && !rawOptions.withBaseRouter){
                rawOptions.baseURL = `${window.location.protocol}//${window.location.host}`
            } 
            // 剩下的是使用当前域名+基础路由
        }
        const fetchOptions: Record<string, any> = {
            ...rawOptions,
            headers: commonHeaders,
            onResponse(context: any) {
                validateResponsePayload(context.response._data)
                callMaybeArrayHook(originalOnResponse, context)
            },
            onResponseError(context: any) {
                console.error('API 请求错误:', context.error)
                callMaybeArrayHook(originalOnResponseError, context)
            }
        }

        // 统一使用 $fetch，因为这是一个"简单请求"函数
        // $fetch 在客户端和服务端都可以正常工作，不会创建响应式状态
        // 如果需要响应式数据获取，应该直接使用 useFetch 或 useAsyncData
        try {
            const response:any = await $fetch<R>(url, fetchOptions)
            validateResponsePayload(response)
            if(response?.code === 401){
                const res = await ElMessageBox.confirm(
                    '登录已过期，是否重新登录？',
                    'warning',
                    {
                        title:'登录已过期',
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning',
                    }
                ).catch((err)=>{console.log('登录已过期',err)})
                if(res){
                    await goLogout()
                    await goLoginPage()
                }
            }
            return response
        } catch (fetchError) {
            return handleError(fetchError)
        }
    } catch (err) {
        return handleError(err)
    }
}
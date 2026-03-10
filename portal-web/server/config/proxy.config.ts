export interface ProxyRouteConfig {
  /**
   * 需要匹配的路径前缀，例如 `/prod-api`
   */
  prefix: string
  /**
   * 目标服务地址，例如 `http://dev.example.com`
   */
  target: string
  /**
   * 是否在转发时去掉前缀（默认去掉）
   */
  stripPrefix?: boolean
  /**
   * 是否修改 Host 头为目标地址
   */
  changeOrigin?: boolean
  /**
   * 是否启用当前代理
   */
  enabled?: boolean
}

/**
 * 代理配置表
 */
export const proxyTable: ProxyRouteConfig[] = [
  {
    prefix: '/prod-api',
    target: process.env.NUXT_PROXY_PROD_API ?? 'http://devtest.inspuriip.com:30005',
    stripPrefix: false,  
    changeOrigin: true,
    enabled: true
  },
  {
    prefix: '/prod-base',
    target: process.env.NUXT_PROXY_PROD_BASE ?? 'http://devtest.inspuriip.com:30006',
    stripPrefix: true,
    changeOrigin: true,
    enabled: false
  },
  {
    prefix: '/uoc',
    target: process.env.NUXT_PROXY_PROD_BASE ?? 'http://dev221.inspur.com:8008',
    stripPrefix: false,
    changeOrigin: true,
    enabled: false
  }
]
/**
 * 解析代理配置，是否启用代理
 * @param pathname 请求路径
 * @returns 是否启用代理
 */
export function resolveProxyConfig(pathname: string) {
  // 只有在开发环境才启用代理，生产环境不启用
  if (process.env.NODE_ENV === 'development'){
    return proxyTable.find(route => route.enabled !== false && pathname.startsWith(route.prefix))
  } else {
    return false
  }
}


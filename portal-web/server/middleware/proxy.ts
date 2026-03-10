/**
 * 代理中间件
 * 用于将特定路径的请求转发到配置的目标服务器
 */

// 导入H3框架的核心函数
import { defineEventHandler, getRequestURL } from 'h3'
// 导入代理配置解析函数
import { resolveProxyConfig } from '../config/proxy.config'
// 导入Node.js的http和https模块
import http from 'http'
import https from 'https'

/**
 * 定义代理事件处理器
 * @param {Object} event - 请求事件对象
 */
export default defineEventHandler(async (event) => {
  // 获取完整的请求URL
  const url = getRequestURL(event)
  
  // 根据请求路径匹配代理配置
  const matched = resolveProxyConfig(url.pathname)
  
  // 如果没有匹配的代理配置，则直接返回，不进行代理
  if (!matched) {
    return
  }
  
  // 解构代理配置参数
  const { 
    target,       // 目标服务器地址
    prefix,       // 代理路径前缀
    stripPrefix = true,  // 是否移除前缀（默认：是）
    changeOrigin = true  // 是否修改请求头中的Origin（默认：是）
  } = matched
  
  // 构建代理后的路径：如果需要移除前缀，则从请求路径中删除前缀部分
  const path = stripPrefix ? url.pathname.slice(prefix.length) || '/' : url.pathname
  
  // 构建完整的代理URL：使用目标服务器地址作为基础，拼接路径和查询参数
  const proxiedUrl = new URL(path + url.search, target)
  
  // 如果需要修改Origin，则规范化请求头
  const headers = changeOrigin ? normalizeHeaders(event.node.req.headers, proxiedUrl.host) : event.node.req.headers

  // 统一使用http/https模块处理所有请求
  await handleProxy(event, proxiedUrl, headers)
})

/**
 * 处理所有请求的代理转发
 * @param {Object} event - 请求事件对象
 * @param {URL} proxiedUrl - 代理目标URL
 * @param {Object} headers - 请求头
 */
async function handleProxy(event: any, proxiedUrl: URL, headers: any) {
  const clientReq = event.node.req
  const clientRes = event.node.res

  // 确定使用http还是https模块
  const httpModule = proxiedUrl.protocol === 'https:' ? https : http

  // 构建代理请求选项
  const proxyOptions: http.RequestOptions = {
    hostname: proxiedUrl.hostname,
    port: proxiedUrl.port,
    path: proxiedUrl.pathname + proxiedUrl.search,
    method: clientReq.method,
    headers: headers,
    // 设置超时时间为300秒（5分钟）
    timeout: 300000
  }

  // 创建代理请求
  const proxyReq = httpModule.request(proxyOptions, (proxyRes) => {
    // 设置响应头
    clientRes.writeHead(proxyRes.statusCode || 500, proxyRes.headers)
    
    // 转发响应体
    proxyRes.pipe(clientRes)
    
    // 处理响应结束
    proxyRes.on('end', () => {
      clientRes.end()
    })
  })

  // 处理代理请求错误
  proxyReq.on('error', (err) => {
    console.error('代理请求错误:', err)
    if (!clientRes.headersSent) {
      clientRes.writeHead(500, { 'Content-Type': 'application/json' })
    }
    clientRes.end(JSON.stringify({ 
      code: 500, 
      message: '代理请求失败: ' + err.message 
    }))
  })

  // 处理代理请求超时
  proxyReq.on('timeout', () => {
    console.error('代理请求超时')
    proxyReq.destroy()
    if (!clientRes.headersSent) {
      clientRes.writeHead(504, { 'Content-Type': 'application/json' })
    }
    clientRes.end(JSON.stringify({ 
      code: 504, 
      message: '代理请求超时' 
    }))
  })

  // 转发请求体
  clientReq.pipe(proxyReq)
  
  // 处理请求结束
  clientReq.on('end', () => {
    proxyReq.end()
  })

  // 确保事件流正确处理
  event._handled = true
}

/**
 * 规范化请求头
 * @param {Object} incomingHeaders - 原始请求头
 * @param {string} host - 目标服务器主机名
 * @returns {Object} 规范化后的请求头
 */
function normalizeHeaders(
  incomingHeaders: import('http').IncomingHttpHeaders,
  host: string,
) {
  // 创建新的请求头对象
  const headers: Record<string, string> = {}

  // 遍历原始请求头，将其转换为键值对格式
  for (const [key, value] of Object.entries(incomingHeaders)) {
    // 对于文件上传请求，特别注意Content-Type头
    // multipart/form-data类型的请求需要完整保留boundary信息
    if (key.toLowerCase() === 'content-type' && typeof value === 'string') {
      headers[key] = value // 完整保留Content-Type头（包括boundary）
    } 
    // 处理其他字符串类型的头信息
    else if (typeof value === 'string') {
      headers[key] = value
    } 
    // 处理数组类型的头信息
    else if (Array.isArray(value)) {
      headers[key] = value.join(',')
    }
  }

  // 修改Host头为目标服务器的主机名
  headers.host = host

  // 保留Content-Length头以确保请求体大小信息正确传递
  // 注意：某些情况下，Content-Length可能会由底层传输自动处理
  
  // 返回规范化后的请求头
  return headers
}


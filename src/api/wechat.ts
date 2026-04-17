/**
 * 微信登录 API 服务
 */

import { getWechatAuthUrl, isWechatBrowser } from '@/config/wechat'

/**
 * 发起微信登录
 */
export const wechatLogin = () => {
  // 判断是否在微信浏览器中
  if (isWechatBrowser()) {
    // 微信浏览器中，使用微信 JS-SDK 登录（需要后端配合）
    console.log('微信浏览器环境，使用 JS-SDK 登录')
    return wechatBrowserLogin()
  }

  // 普通浏览器，跳转到微信授权页面
  const authUrl = getWechatAuthUrl()
  window.location.href = authUrl
}

/**
 * 微信浏览器内登录
 * 需要后端提供微信 JS-SDK 签名
 */
const wechatBrowserLogin = async () => {
  // TODO: 调用后端接口获取微信 JS-SDK 签名
  // 后端需要通过微信 JS-SDK 获取签名配置

  // 示例：假设后端返回了配置信息
  // const config = await fetchWechatJSSDKConfig()

  // 模拟跳转微信授权（实际在微信中会有不同的处理方式）
  const authUrl = getWechatAuthUrl()
  window.location.href = authUrl
}

/**
 * 处理微信登录回调
 * @param code 微信授权返回的 code
 * @returns 用户信息
 */
export const handleWechatCallback = async (code: string) => {
  try {
    // TODO: 替换为实际的 API 调用
    // 将 code 发送到后端，后端用 code 换取 access_token 和用户信息

    /*
    const response = await fetch('/api/wechat/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
    const data = await response.json()
    return data
    */

    // 模拟登录成功
    await new Promise(resolve => setTimeout(resolve, 1000))

    // 返回模拟的用户信息
    return {
      success: true,
      user: {
        id: 'wechat_' + code.substring(0, 8),
        name: '微信用户',
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        openid: code,
      },
      token: 'mock_token_' + Date.now(),
    }
  } catch (error) {
    console.error('微信登录失败:', error)
    throw error
  }
}

/**
 * 检查 URL 中的微信登录回调参数
 * @returns code 或 null
 */
export const checkWechatCallback = (): string | null => {
  const url = new URL(window.location.href)
  const code = url.searchParams.get('code')
  const state = url.searchParams.get('state')

  // 如果有 code，清除 URL 中的敏感参数
  if (code) {
    // 清除 code 和 state 参数，保留其他参数
    const cleanUrl = window.location.pathname
    window.history.replaceState({}, '', cleanUrl)
  }

  return code
}

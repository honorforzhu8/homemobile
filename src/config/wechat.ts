/**
 * 微信登录配置
 * 需要在微信开放平台 https://open.weixin.qq.com/ 注册应用获取
 */

// 微信开放平台 AppID（需要在微信开放平台申请）
export const WECHAT_APP_ID = 'your_wechat_app_id'

// 微信开放平台 AppSecret（需要在微信开放平台申请）
export const WECHAT_APP_SECRET = 'your_wechat_app_secret'

// 授权回调地址（需要在微信开放平台配置）
export const WECHAT_REDIRECT_URI = encodeURIComponent(
  window.location.origin + '/wechat-callback'
)

// 微信授权 scopes
export const WECHAT_SCOPE = 'snsapi_userinfo' // snsapi_userinfo（需用户授权）或 snsapi_base（静默授权）

// 微信授权页面 URL
export const getWechatAuthUrl = () => {
  const appId = WECHAT_APP_ID
  const redirectUri = WECHAT_REDIRECT_URI
  const scope = WECHAT_SCOPE
  const state = 'wechat_login'

  return `https://open.weixin.qq.com/connect/oauth2/authorize?appid=${appId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&state=${state}#wechat_redirect`
}

// 判断是否在微信浏览器中
export const isWechatBrowser = () => {
  const ua = navigator.userAgent.toLowerCase()
  return ua.indexOf('micromessenger') > -1
}

// 微信 JS-SDK 初始化配置（用于微信内网页）
export const WECHAT_JS_SDK_CONFIG = {
  debug: false,
  appId: WECHAT_APP_ID,
  timestamp: 0,
  nonceStr: '',
  signature: '',
  jsApiList: ['checkJsApi', 'getLocation'],
}

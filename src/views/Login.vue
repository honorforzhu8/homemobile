<template>
  <div class="login-view">
    <!-- 头部 Logo -->
    <div class="header text-center">
      <svg class="logo-svg" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
        <path d="M512 0C229.2 0 0 229.2 0 512s229.2 512 512 512 512-229.2 512-512S794.8 0 512 0zm0 896c-212 0-384-172-384-384S300 128 512 128s384 172 384 384-172 384-384 384z"/>
        <path d="M680 320H344c-17.7 0-32 14.3-32 32v320c0 17.7 14.3 32 32 32h336c17.7 0 32-14.3 32-32V352c0-17.7-14.3-32-32-32zm-168 80c17.7 0 32 14.3 32 32s-14.3 32-32 32-32-14.3-32-32 14.3-32 32-32z" fill="#d9381e"/>
        <text x="512" y="580" font-size="300" text-anchor="middle" fill="#d9381e" font-family="Arial" font-weight="bold" dy=".3em">家</text>
      </svg>
      <div class="app-name">成家立业</div>
    </div>

    <!-- 标签切换 -->
    <div class="tab-switcher">
      <div
        class="tab-btn"
        :class="{ active: isLoginMode }"
        @click="switchMode('login')"
      >
        登录
      </div>
      <div
        class="tab-btn"
        :class="{ active: !isLoginMode }"
        @click="switchMode('register')"
      >
        注册
      </div>
    </div>

    <!-- 登录表单 -->
    <div v-show="isLoginMode" class="form-section">
      <div class="input-group">
        <input
          v-model="loginForm.phone"
          type="tel"
          class="input-field"
          placeholder="手机号"
          maxlength="11"
        >
      </div>
      <div class="input-group">
        <input
          v-model="loginForm.password"
          :type="showLoginPwd ? 'text' : 'password'"
          class="input-field"
          placeholder="密码"
        >
        <span class="toggle-password" @click="showLoginPwd = !showLoginPwd">
          {{ showLoginPwd ? '🙈' : '👁️' }}
        </span>
      </div>
      <v-btn
        block
        size="large"
        color="primary"
        class="primary-btn"
        :loading="loading"
        @click="handleLogin"
      >
        登录
      </v-btn>

      <!-- 其他登录方式 -->
      <div class="other-login">
        <div class="divider"><span>其他方式</span></div>
        <div class="social-icon" @click="handleWechatLogin">
          <svg viewBox="0 0 24 24"><path d="M8.5,13.5A1.5,1.5 0 1,1 10,15A1.5,1.5 0 0,1 8.5,13.5M14.5,13.5A1.5,1.5 0 1,1 16,15A1.5,1.5 0 0,1 14.5,13.5M17,11H17A6,6 0 0,0 11,5H7A6,6 0 0,0 1,11C1,14.5 3.5,17.4 6.8,17.9L6,20.5L9.6,18A6,6 0 0,0 11,18H17A6,6 0 0,0 23,12A6,6 0 0,0 17,11M7,8A1,1 0 1,1 6,9A1,1 0 0,1 7,8M16.5,9A1.5,1.5 0 1,1 18,7.5A1.5,1.5 0 0,1 16.5,9M20,11H20A6,6 0 0,0 14,5H12A6,6 0 0,0 6,11C6,14.5 8.5,17.4 11.8,17.9L11,20.5L14.6,18A6,6 0 0,0 16,18H20A6,6 0 0,0 26,12A6,6 0 0,0 20,11Z" /></svg>
        </div>
      </div>
    </div>

    <!-- 注册表单 -->
    <div v-show="!isLoginMode" class="form-section">
      <div class="input-group">
        <input
          v-model="registerForm.phone"
          type="tel"
          class="input-field"
          placeholder="手机号"
          maxlength="11"
          @input="checkPhone"
        >
      </div>
      <div class="input-group verify-row">
        <input
          v-model="registerForm.code"
          type="text"
          class="input-field"
          placeholder="验证码"
          maxlength="6"
        >
        <button
          class="verify-btn"
          :disabled="!canSendCode || countdown > 0"
          @click="sendVerifyCode"
        >
          {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
        </button>
      </div>
      <div class="input-group">
        <input
          v-model="registerForm.password"
          :type="showRegPwd ? 'text' : 'password'"
          class="input-field"
          placeholder="设置密码 (6-16位)"
        >
        <span class="toggle-password" @click="showRegPwd = !showRegPwd">
          {{ showRegPwd ? '🙈' : '👁️' }}
        </span>
      </div>

      <!-- 协议勾选 -->
      <div class="agreement">
        <input v-model="agreed" type="checkbox" id="agreeCheck">
        <label for="agreeCheck">
          我已阅读并同意
          <a href="javascript:void(0)" @click="openAgreement('agreement')">《用户协议》</a> 和
          <a href="javascript:void(0)" @click="openAgreement('policy')">《隐私政策》</a>
        </label>
      </div>

      <v-btn
        block
        size="large"
        color="primary"
        class="primary-btn"
        :loading="loading"
        :disabled="!agreed"
        @click="handleRegister"
      >
        注册
      </v-btn>
    </div>

    <!-- 协议弹窗 -->
    <v-dialog v-model="showAgreementModal" fullscreen>
      <v-card>
        <v-toolbar color="white">
          <v-btn icon @click="showAgreementModal = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title class="text-center">
            <div class="modal-tabs">
              <span
                class="modal-tab"
                :class="{ active: agreementType === 'agreement' }"
                @click="agreementType = 'agreement'"
              >
                用户协议
              </span>
              <span
                class="modal-tab"
                :class="{ active: agreementType === 'policy' }"
                @click="agreementType = 'policy'"
              >
                隐私政策
              </span>
            </div>
          </v-toolbar-title>
          <div style="width: 48px"></div>
        </v-toolbar>

        <v-card-text class="modal-body">
          <!-- 用户协议内容 -->
          <article v-show="agreementType === 'agreement'" class="doc-article">
            <h1 class="doc-title">成家立业用户服务协议</h1>
            <span class="doc-update">更新日期：2023年10月24日</span>

            <h2 class="doc-h2">1. 协议的范围</h2>
            <p class="doc-p">本协议是您与成家立业运营方之间关于您下载、安装、注册、登录、使用本软件所订立的协议。</p>

            <h2 class="doc-h2">2. 账号注册与管理</h2>
            <p class="doc-p">您确认，在您完成注册程序时，您应当是具备完全民事权利能力和完全民事行为能力的自然人。</p>

            <h2 class="doc-h2">3. 用户个人信息保护</h2>
            <p class="doc-p">保护用户个人信息是成家立业的一项基本原则。我们将按照本协议及《隐私政策》的规定收集、使用您的信息。</p>

            <h2 class="doc-h2">4. 用户行为规范</h2>
            <p class="doc-p">您在使用本服务时，必须遵守中华人民共和国相关法律法规的规定，不得发布违法信息。</p>

            <h2 class="doc-h2">5. 作品规范</h2>
            <p class="doc-p">成家立业鼓励用户创作、分享优质的生活内容。用户发布的<b>作品</b>（包括但不限于文字、图片、视频、音频等）由用户自行承担责任。</p>
            <p class="doc-p">用户在成家立业发布<b>作品</b>时，应确保拥有该<b>作品</b>的完整知识产权或已获得合法授权。若因您发布的<b>作品</b>侵犯第三方合法权益，成家立业有权采取删除等措施。</p>

            <h2 class="doc-h2">6. 知识产权</h2>
            <p class="doc-p">成家立业是本软件的知识产权权利人。未经成家立业书面许可，您不得以任何形式使用成家立业的商标、品牌标识。</p>

            <h2 class="doc-h2">7. 协议终止</h2>
            <p class="doc-p">您同意并授权成家立业有权在您违反协议时，暂停或终止向您提供服务。</p>
          </article>

          <!-- 隐私政策内容 -->
          <article v-show="agreementType === 'policy'" class="doc-article">
            <h1 class="doc-title">成家立业隐私政策</h1>
            <span class="doc-update">生效日期：2023年10月24日</span>

            <h2 class="doc-h2">引言</h2>
            <p class="doc-p">成家立业深知个人信息对您的重要性，并会尽全力保护您的个人信息安全可靠。</p>

            <h2 class="doc-h2">1. 信息收集</h2>
            <p class="doc-p">我们会收集您的手机号码以用于注册登录。</p>

            <h2 class="doc-h2">2. 作品发布与互动</h2>
            <p class="doc-p">当您发布<b>作品</b>、评论时，我们需要收集您的头像、昵称、发布内容信息。</p>

            <h2 class="doc-h2">3. 搜索功能</h2>
            <p class="doc-p">当您使用搜索功能时，我们会收集您的查询关键字，以便为您提供更精准的<b>作品</b>推荐。</p>

            <h2 class="doc-h2">4. 信息保护</h2>
            <p class="doc-p">我们已使用符合业界标准的安全防护措施保护您的个人信息。</p>

            <h2 class="doc-h2">5. 权利</h2>
            <p class="doc-p">您拥有访问、更正、删除您的个人信息的权利。</p>
          </article>
        </v-card-text>

        <v-card-actions class="modal-footer">
          <v-btn variant="outlined" block @click="showAgreementModal = false">
            关闭
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Toast 提示 -->
    <v-snackbar v-model="toast.show" :timeout="2000" location="top">
      {{ toast.message }}
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()

// 模式切换
const isLoginMode = ref(true)

// 登录表单
const loginForm = reactive({
  phone: '',
  password: '',
})
const showLoginPwd = ref(false)

// 注册表单
const registerForm = reactive({
  phone: '',
  code: '',
  password: '',
})
const showRegPwd = ref(false)

// 状态
const loading = ref(false)
const agreed = ref(false)
const countdown = ref(0)
const canSendCode = ref(false)

// 协议弹窗
const showAgreementModal = ref(false)
const agreementType = ref<'agreement' | 'policy'>('agreement')

// Toast
const toast = reactive({
  show: false,
  message: '',
})

function showToast(msg: string) {
  toast.message = msg
  toast.show = true
}

function switchMode(mode: 'login' | 'register') {
  isLoginMode.value = mode === 'login'
}

function validatePhone(phone: string) {
  return /^1[3-9]\d{9}$/.test(phone)
}

function checkPhone() {
  canSendCode.value = validatePhone(registerForm.phone)
}

function sendVerifyCode() {
  if (countdown.value > 0 || !canSendCode.value) return

  // 模拟发送验证码
  showToast('验证码已发送: 123456')
  countdown.value = 60
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}

async function handleLogin() {
  const { phone, password } = loginForm

  // 测试账号：honortest / homecareer123
  if (phone === 'honortest' && password === 'homecareer123') {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 800))

    appStore.setUser({
      id: 'test001',
      name: '测试用户',
      avatar: '',
    })

    loading.value = false
    showToast('登录成功！')
    router.push('/')
    return
  }

  if (!validatePhone(phone)) {
    showToast('请输入正确的手机号')
    return
  }
  if (!password) {
    showToast('请输入密码')
    return
  }

  loading.value = true

  // 模拟登录请求
  await new Promise(resolve => setTimeout(resolve, 1500))

  // 登录成功
  appStore.setUser({
    id: '1',
    name: phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'),
    avatar: '',
  })

  loading.value = false
  showToast('登录成功！')

  // 返回首页（推荐页面）
  router.push('/')
}

async function handleRegister() {
  const { phone, code, password } = registerForm

  if (!validatePhone(phone)) {
    showToast('请输入正确的手机号')
    return
  }
  if (!code) {
    showToast('请输入验证码')
    return
  }
  if (password.length < 6 || password.length > 16) {
    showToast('密码长度需为6-16位')
    return
  }
  if (!agreed.value) {
    showToast('请阅读并勾选协议')
    return
  }

  loading.value = true

  // 模拟注册请求
  await new Promise(resolve => setTimeout(resolve, 1500))

  loading.value = false
  showToast('注册成功！请登录')

  // 切换到登录模式
  loginForm.phone = phone
  loginForm.password = ''
  switchMode('login')
}

function handleWechatLogin() {
  // 微信登录
  import('@/api/wechat').then(({ wechatLogin }) => {
    wechatLogin()
  })
}

function openAgreement(type: 'agreement' | 'policy') {
  agreementType.value = type
  showAgreementModal.value = true
}
</script>

<style scoped lang="scss">
.login-view {
  min-height: 100vh;
  background: #f2f2f7;
  padding: 40px 24px 40px;
}

.header {
  margin-bottom: 30px;
}

.logo-svg {
  width: 60px;
  height: 60px;
  fill: #d9381e;
  filter: drop-shadow(0 4px 6px rgba(217, 56, 30, 0.2));
}

.app-name {
  font-size: 28px;
  font-weight: 700;
  color: #1c1c1e;
  margin-top: 12px;
  letter-spacing: -0.5px;
}

.tab-switcher {
  display: flex;
  margin-bottom: 25px;
  background: rgba(0, 0, 0, 0.05);
  padding: 4px;
  border-radius: 12px;
}

.tab-btn {
  flex: 1;
  padding: 10px 0;
  text-align: center;
  font-size: 15px;
  font-weight: 500;
  color: #8e8e93;
  cursor: pointer;
  background: none;
  border: none;
  border-radius: 8px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);

  &.active {
    color: #1c1c1e;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    font-weight: 600;
  }
}

.input-group {
  margin-bottom: 16px;
  position: relative;
}

.input-field {
  width: 100%;
  padding: 16px;
  font-size: 17px;
  border: none;
  background-color: #fff;
  border-radius: 14px;
  color: #1c1c1e;
  transition: background-color 0.2s;
  outline: none;

  &:focus {
    background-color: #ffffff;
    box-shadow: 0 0 0 2px rgba(217, 56, 30, 0.1);
  }

  &::placeholder {
    color: #c7c7cc;
  }
}

.verify-row {
  display: flex;
  gap: 10px;

  .input-field {
    flex: 1;
  }
}

.verify-btn {
  padding: 0 15px;
  font-size: 14px;
  color: #d9381e;
  background: none;
  border: none;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;

  &:disabled {
    color: #c7c7cc;
  }
}

.primary-btn {
  width: 100%;
  padding: 4px;
  margin-top: 20px;
  border-radius: 14px;
  font-size: 17px;
  font-weight: 600;
}

.toggle-password {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #999;
  font-size: 18px;
  user-select: none;
}

.agreement {
  margin-top: 16px;
  display: flex;
  align-items: flex-start;
  font-size: 13px;
  color: #8e8e93;
  line-height: 1.4;

  input {
    accent-color: #d9381e;
    margin-right: 8px;
    margin-top: 2px;
  }

  a {
    color: #d9381e;
    text-decoration: none;
  }
}

.other-login {
  margin-top: 40px;
  text-align: center;
}

.divider {
  display: flex;
  align-items: center;
  color: #c7c7cc;
  font-size: 13px;
  margin-bottom: 20px;

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 0.5px;
    background: #d1d1d6;
  }

  span {
    padding: 0 10px;
  }
}

.social-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #07c160;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: opacity 0.2s;

  &:active {
    opacity: 0.8;
  }

  svg {
    width: 28px;
    height: 28px;
    fill: #fff;
  }
}

// 协议弹窗样式
.modal-tabs {
  display: flex;
  gap: 20px;
}

.modal-tab {
  font-size: 15px;
  color: #8e8e93;
  cursor: pointer;
  padding-bottom: 4px;
  position: relative;

  &.active {
    color: #1c1c1e;
    font-weight: 600;

    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 50%;
      transform: translateX(-50%);
      width: 20px;
      height: 3px;
      background: #d9381e;
      border-radius: 2px;
    }
  }
}

.modal-body {
  background: #f2f2f7;
}

.doc-article {
  padding-bottom: 80px;
}

.doc-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #000;
}

.doc-update {
  font-size: 12px;
  color: #999;
  margin-bottom: 20px;
  display: block;
}

.doc-h2 {
  font-size: 16px;
  font-weight: 700;
  margin: 25px 0 10px;
  color: #333;
}

.doc-p {
  font-size: 14px;
  line-height: 1.6;
  color: #555;
  margin-bottom: 15px;
  text-align: justify;
}

.modal-footer {
  padding: 16px;
  background: #fff;
}
</style>

<template>
  <div class="callback-view">
    <div class="loading-container">
      <v-progress-circular
        v-if="!error"
        indeterminate
        color="primary"
        size="50"
      ></v-progress-circular>
      <v-icon v-else color="error" size="50">mdi-alert-circle</v-icon>
      <p class="loading-text">{{ error ? error : '正在登录，请稍候...' }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { handleWechatCallback, checkWechatCallback } from '@/api/wechat'

const router = useRouter()
const appStore = useAppStore()
const error = ref('')

onMounted(async () => {
  try {
    // 检查 URL 中的 code 参数
    const code = checkWechatCallback()

    if (!code) {
      // 没有 code，可能用户直接访问了此页面
      error.value = '无效的授权参数'
      setTimeout(() => {
        router.replace('/')
      }, 2000)
      return
    }

    // 处理微信登录回调
    const result = await handleWechatCallback(code)

    if (result.success) {
      // 登录成功，保存用户信息
      appStore.setUser({
        id: result.user.id,
        name: result.user.name,
        avatar: result.user.avatar,
      })

      // 跳转到首页
      router.replace('/home')
    } else {
      error.value = result.message || '登录失败'
      setTimeout(() => {
        router.replace('/')
      }, 2000)
    }
  } catch (err) {
    error.value = '登录失败，请重试'
    setTimeout(() => {
      router.replace('/')
    }, 2000)
  }
})
</script>

<style scoped lang="scss">
.callback-view {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f2f2f7;
}

.loading-container {
  text-align: center;
}

.loading-text {
  margin-top: 20px;
  font-size: 14px;
  color: #666;
}
</style>

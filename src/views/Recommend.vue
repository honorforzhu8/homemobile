<template>
  <div class="home-view">
    <!-- 主内容区 -->
    <div class="content" ref="contentContainer">
      <!-- 头部 -->
      <div class="header">
        <div class="logo-row">
          <div class="logo-motto">
            <img :src="getImageUrl('sslogan.jpeg')" alt="择一业，选一人，终一生！" class="slogan-img" />
          </div>
          <div class="points-share">
            <div class="points">成家币：{{ points }}</div>
            <div class="share-icon" @click="handleShare">
              <v-icon color="#3b82f6">mdi-share-variant</v-icon>
            </div>
          </div>
        </div>

        <!-- 一级菜单 -->
        <div class="menu">
          <div
            v-for="item in menuItems"
            :key="item"
            class="menu-item"
            :class="{ active: isMenuActive(item) }"
            @click="handleMenuClick(item)"
          >{{ item }}</div>
        </div>
      </div>

      <!-- 路由内容区 -->
      <router-view v-slot="{ Component }">
        <component 
          :is="Component" 
          @toast="showToast" 
          @unlock="handleUnlock"
          @photo-click="handlePhotoClick"
          @like="handleLikePhoto"
        />
      </router-view>
    </div>

    <!-- 分享弹窗 -->
    <v-dialog v-model="showShareDialog" max-width="320" content-class="share-dialog">
      <v-card class="share-card">
        <v-card-title class="share-title">分享给好友</v-card-title>
        <v-card-text class="share-options">
          <div class="share-option" @click="shareToWechat">
            <div class="share-icon-wrapper wechat">
              <v-icon color="white" size="28">mdi-wechat</v-icon>
            </div>
            <span>微信好友</span>
          </div>
          <div class="share-option" @click="copyLink">
            <div class="share-icon-wrapper copy">
              <v-icon color="white" size="28">mdi-link</v-icon>
            </div>
            <span>复制链接</span>
          </div>
        </v-card-text>
        <v-card-actions class="share-actions">
          <v-btn block variant="text" @click="showShareDialog = false">取消</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="showCopySuccess" :timeout="2000" location="top" color="success">
      链接已复制到剪贴板
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { mainIcons, menuItems } from '@/data/recommend'

const appStore = useAppStore()
const router = useRouter()
const route = useRoute()

// 当前激活的菜单
const activeMenu = ref('成家')

const points = ref(1850)
const showShareDialog = ref(false)
const showCopySuccess = ref(false)

// 根据当前路由判断菜单激活状态
const isMenuActive = computed(() => (item: string) => {
  const path = route.path
  switch (item) {
    case '成家':
      return path === '/' || path === '/home' || path.startsWith('/home') || path === '/matching'
    case '择业':
      return path === '/career-tab'
    case '朋友':
      return path === '/recommend/friend' || path.startsWith('/recommend/friend')
    default:
      return false
  }
})

function handleShare() { showShareDialog.value = true }

function shareToWechat() {
  showShareDialog.value = false
  showToast('请截图分享给微信好友')
}

function copyLink() {
  const url = window.location.href
  navigator.clipboard.writeText(url).then(() => {
    showShareDialog.value = false
    showCopySuccess.value = true
  }).catch(() => {
    const ta = document.createElement('textarea')
    ta.value = url
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
    showShareDialog.value = false
    showCopySuccess.value = true
  })
}

function getImageUrl(name: string) {
  return new URL(`../assets/images/${name}`, import.meta.url).href
}

function handleIconClick(icon: { label: string }) {
  if (icon.label === '事业有成') router.push('/assessment?from=home')
}

function handleMenuClick(item: string) {
  // 更新当前激活的菜单
  activeMenu.value = item

  switch (item) {
    case '成家':
      router.push('/')
      break
    case '择业':
      router.push('/career-tab')
      break
    case '朋友':
      router.push('/recommend/friend/mizhiyin')
      break
  }
}

// 处理心印测试入口点击
function handleXinyinClick() {
  // 心印测试入口 - 显示性格测评
  router.push('/assessment?from=xinyin')
}

// 处理觅知音测评入口点击
function handleMizhiyinAssessmentClick() {
  // 觅知音入口 - 显示交友/婚恋测评
  router.push('/assessment?from=mizhiyin')
}

// 处理滚动事件 - 已移除，改为在用户信息卡片组件中监听
// function handleScroll() {
//   console.log('滚动事件触发，当前菜单:', activeMenu.value)
//   
//   // 只有在"成家"菜单激活时才检测滚动
//   if (activeMenu.value !== '成家') {
//     console.log('不是成家菜单，跳过')
//     return
//   }
//   
//   // 如果已经跳转过了，不再重复跳转
//   if (hasRedirected) {
//     console.log('已经跳转过了，跳过')
//     return
//   }
//   
//   const scrollTop = contentContainer.value?.scrollTop || window.pageYOffset || document.documentElement.scrollTop || 0
//   console.log('当前滚动距离:', scrollTop)
//   
//   // 当滚动超过200px时，跳转到home页面
//   if (scrollTop > 200) {
//     console.log('滚动超过200px，准备跳转到/home')
//     hasRedirected = true
//     router.push('/home')
//   }
// }

// 处理觅知音页面的照片点击 - 跳转到用户主页
function handlePhotoClick(photo: any) {
  console.log('点击照片:', photo.title)
  // 觅知音页面进入的用户主页显示"对 ta 心动"按钮
  // 使用照片id映射到用户id（简单映射：id 1-6 对应 userId 1-6）
  const userId = photo.id || 1
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}?source=mizhiyin`)
}

// 处理觅知音页面的点赞
function handleLikePhoto(photo: any) {
  console.log('喜欢照片:', photo.title)
}

function handleUnlock(msg: string) {
  showToast(msg)
}

function showToast(message: string) {
  console.log('Toast:', message)
}

onMounted(() => {
  appStore.setPageTitle('推荐')
  
  // 默认加载"成家"页面（不自动跳转，让用户先在当前页面滚动）
  if (route.path === '/') {
    activeMenu.value = '成家'
    // 注意：这里不再自动跳转到 /home，而是让用户在"成家"页面滚动
    // 当用户滚动200px后，handleScroll 函数会自动跳转到 /home
  }
  
  // 添加滚动监听 - 已移除，改为在用户信息卡片组件中监听
  // setTimeout(() => {
  //   if (contentContainer.value) {
  //     contentContainer.value.addEventListener('scroll', handleScroll, { passive: true })
  //     console.log('滚动监听已添加到contentContainer')
  //   } else {
  //     // 如果ref获取失败，回退到window
  //     window.addEventListener('scroll', handleScroll, { passive: true })
  //     console.log('滚动监听已添加到window')
  //   }
  // }, 100)
})

onUnmounted(() => {
  // 移除滚动监听 - 已移除，改为在用户信息卡片组件中监听
  // const target = contentContainer.value || window
  // target.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
.home-view {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.content {
  flex: 1;
  overflow-y: auto;
  background: #fff;
}

.header {
  padding: 20px 20px 15px;
  border-bottom: 1px solid #f0f0f0;
}

.logo-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.slogan-img {
  width: 150px;
  height: 28px;
  object-fit: contain;
}

.points-share {
  display: flex;
  align-items: center;
  gap: 12px;
}

.points {
  font-size: 14px;
  font-weight: 700;
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.1);
  padding: 5px 12px;
  border-radius: 20px;
}

.share-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  &:active { background: #f0f0f0; }
}

.menu {
  display: flex;
  gap: 24px;
}

.menu-item {
  font-size: 15px;
  color: #666;
  padding-bottom: 6px;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
  &.active {
    color: #1a1a1a;
    font-weight: 600;
    border-bottom-color: #3b82f6;
  }
}

// 分享弹窗
.share-card {
  border-radius: 16px !important;
  padding: 8px;
}
.share-title {
  text-align: center;
  font-size: 16px !important;
  font-weight: 600 !important;
}
.share-options {
  display: flex;
  gap: 24px;
  justify-content: center;
  padding: 16px 0 !important;
}
.share-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 13px;
  color: #333;
}
.share-icon-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  &.wechat { background: #07c160; }
  &.copy { background: #3b82f6; }
}
</style>

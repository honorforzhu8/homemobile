<template>
  <div class="home-tab-page" ref="pageContainer">
    <!-- 觅缘功能 - 使用 FateCard 组件 -->
    <FateCard
      v-if="!showWaitingView"
      ref="fateCardRef"
      @sayHi="onSayHi"
      @sendNote="onSendNote"
      @exhausted="onExhausted"
      @shareUser="showToast('分享功能开发中...')"
      @reportUser="showToast('举报功能开发中...')"
      @blockUser="showToast('已屏蔽该用户')"
      @mbtiTest="showToast('查看MBTI合拍度')"
      @privateMessage="showToast('私信功能开发中...')"
      @comment="showToast('查看评论')"
      @likeMoment="showToast('点赞成功')"
      @publish="onPublish"
      @ipInfo="showToast('IP属地信息')"
      @reject="onReject"
      @viewProfile="goToWaitingView"
    />

    <!-- FateWaiting 等待视图 - 卡片耗尽时显示 -->
    <FateWaiting
      v-else
      @back="showWaitingView = false"
      @upgrade="showToast('升级会员功能开发中...')"
      @moreGuests="showToast('更多嘉宾功能开发中...')"
      @matchmaking="showToast('人工牵线功能开发中...')"
      @viewLikes="router.push('/likes')"
      @viewCompatible="showToast('合拍的人功能开发中...')"
      @viewCourse="showToast('恋爱课程功能开发中...')"
      @viewDynamics="router.push('/community')"
    />

    <!-- WhisperModal 弹窗 -->
    <WhisperModal
      v-model:visible="showWhisperModal"
      :user="whisperTargetUser"
      :remaining-count="remainingWhisperCount"
      @send="onWhisperSend"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import FateCard from '@/views/marriage/FateCard.vue'
import FateWaiting from '@/views/marriage/FateWaiting.vue'
import WhisperModal from '@/components/WhisperModal.vue'

const router = useRouter()
const pageContainer = ref<HTMLElement | null>(null)
const fateCardRef = ref<InstanceType<typeof FateCard> | null>(null)

// 声明事件
const emit = defineEmits<{
  (e: 'toast', message: string): void
}>()

// WhisperModal 状态
const showWhisperModal = ref(false)
const remainingWhisperCount = ref(1)
const whisperTargetUser = ref({
  avatar: '',
  nickname: '',
  meta: '',
  age: 0,
})

// 是否显示等待视图
const showWaitingView = ref(false)

// 是否已经跳转
let hasRedirected = false

// 显示提示
const showToast = (msg: string) => {
  console.log('Toast:', msg)
}

// 处理滚动事件
const handleScroll = () => {
  if (hasRedirected) return
  
  const scrollTop = pageContainer.value?.scrollTop || window.pageYOffset || document.documentElement.scrollTop
  console.log('当前滚动距离:', scrollTop)
  
  // 当滚动超过200px时，跳转到home页面
  if (scrollTop > 200) {
    console.log('滚动超过200px，准备跳转到/home')
    hasRedirected = true
    router.push('/home')
  }
}

// 处理说 hi
const onSayHi = (_topic: string) => {
  const currentUser = getCurrentUser()
  whisperTargetUser.value = {
    avatar: currentUser.avatar,
    nickname: currentUser.nickname,
    meta: `${currentUser.age}岁 · ${currentUser.school}`,
    age: currentUser.age,
  }
  showWhisperModal.value = true
}

// 处理发送纸条
const onSendNote = () => {
  const currentUser = getCurrentUser()
  whisperTargetUser.value = {
    avatar: currentUser.avatar,
    nickname: currentUser.nickname,
    meta: `${currentUser.age}岁 · ${currentUser.school}`,
    age: currentUser.age,
  }
  showWhisperModal.value = true
}

// 处理卡片耗尽 - 显示 FateWaiting
const onExhausted = () => {
  showToast('卡片已耗尽')
  // 在当前页面显示 FateWaiting 等待视图
  showWaitingView.value = true
}

// 处理发布
const onPublish = () => {
  router.push('/publish')
}

// 处理拒绝
const onReject = () => {
  showToast('已拒绝')
}

// 跳转到等待视图
const goToWaitingView = () => {
  showWaitingView.value = true
}

// 处理 Whisper 发送
const onWhisperSend = (content: string) => {
  showToast(`悄悄话已发送: ${content}`)
  showWhisperModal.value = false
  remainingWhisperCount.value--
}

// 获取当前用户（模拟数据）
const getCurrentUser = () => {
  return {
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    nickname: '用户昵称',
    age: 25,
    school: '北京大学',
  }
}

// 生命周期钩子
onMounted(() => {
  console.log('HomeTab 组件挂载')
  
  // 添加滚动监听
  const container = pageContainer.value
  if (container) {
    container.addEventListener('scroll', handleScroll, { passive: true })
    console.log('滚动监听已添加到 pageContainer')
  } else {
    window.addEventListener('scroll', handleScroll, { passive: true })
    console.log('滚动监听已添加到 window')
  }
})

onUnmounted(() => {
  console.log('HomeTab 组件卸载')
  
  // 移除滚动监听
  const container = pageContainer.value
  if (container) {
    container.removeEventListener('scroll', handleScroll)
  } else {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>

<style scoped>
.home-tab-page {
  height: 100%;
  width: 100%;
  overflow-y: auto;
  background: linear-gradient(135deg, #ffeef8 0%, #fff5f5 50%, #ffe8f0 100%);
}
</style>
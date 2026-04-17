<template>
  <div class="wechat-share-page">
    <!-- 顶部导航 -->
    <div class="share-header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <span class="header-title">分享到微信</span>
      <div class="placeholder"></div>
    </div>

    <!-- 分享内容预览 -->
    <div class="share-preview">
      <div class="preview-card">
        <div class="preview-header">
          <img :src="shareData.avatar" class="preview-avatar" />
          <div class="preview-info">
            <div class="preview-name">{{ shareData.name }}</div>
            <div class="preview-meta">{{ shareData.meta }}</div>
          </div>
        </div>
        <div class="preview-content">{{ shareData.content }}</div>
        <div v-if="shareData.image" class="preview-image">
          <img :src="shareData.image" />
        </div>
      </div>
    </div>

    <!-- 分享选项 -->
    <div class="share-options">
      <div class="share-title">选择分享方式</div>
      <div class="options-grid">
        <div class="share-option" @click="shareToWechatFriend">
          <div class="option-icon wechat">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.032zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
            </svg>
          </div>
          <span class="option-label">微信好友</span>
        </div>

        <div class="share-option" @click="copyLink">
          <div class="option-icon copy">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
          </div>
          <span class="option-label">复制链接</span>
        </div>
      </div>
    </div>

    <!-- 提示信息 -->
    <div class="share-tips">
      <div class="tip-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <span>分享后好友可以看到你的诚意帖</span>
      </div>
      <div class="tip-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <span>真诚分享，更容易遇到对的人</span>
      </div>
    </div>

    <!-- 取消按钮 -->
    <div class="cancel-section">
      <button class="cancel-btn" @click="goBack">取消</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

// 分享数据
const shareData = ref({
  name: '阳光男孩',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
  meta: '29岁 · 杭州 · 互联网程序员',
  content: '杭州互联网大厂程序员，工作稳定。喜欢打篮球、跑步，保持运动习惯。周末喜欢和朋友聚会或者宅家打游戏。性格偏i但熟了之后可e，希望能遇到志同道合的你。',
  image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
})

// 从路由参数获取分享数据
onMounted(() => {
  const { name, avatar, content, type } = route.query
  if (name) shareData.value.name = name as string
  if (avatar) shareData.value.avatar = avatar as string
  if (content) shareData.value.content = content as string
})

// 返回上一页
const goBack = () => {
  router.back()
}

// 分享给微信好友
const shareToWechatFriend = () => {
  showToast('正在唤起微信...')
  setTimeout(() => {
    showToast('请选择微信好友发送')
  }, 1000)
}



// 复制链接
const copyLink = () => {
  const link = window.location.origin + '/post/1'
  navigator.clipboard.writeText(link).then(() => {
    showToast('链接已复制，快去微信分享吧')
  }).catch(() => {
    showToast('复制失败，请手动复制')
  })
}
</script>

<style scoped>
.wechat-share-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.share-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: #333;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.placeholder {
  width: 40px;
}

.share-preview {
  padding: 20px 16px;
}

.preview-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.preview-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.preview-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.preview-info {
  flex: 1;
}

.preview-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.preview-meta {
  font-size: 13px;
  color: #999;
}

.preview-content {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.preview-image {
  width: 100%;
  height: 160px;
  border-radius: 8px;
  overflow: hidden;
}

.preview-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.share-options {
  background: white;
  padding: 20px 16px;
  margin-bottom: 12px;
}

.share-title {
  font-size: 15px;
  color: #999;
  margin-bottom: 16px;
  text-align: center;
}

.options-grid {
  display: flex;
  justify-content: space-around;
}

.share-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 12px;
  border-radius: 12px;
  transition: background 0.2s;
}

.share-option:active {
  background: #f5f5f5;
}

.option-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.option-icon.wechat {
  background: #07c160;
  color: white;
}

.option-icon.moment {
  background: #07c160;
  color: white;
}

.option-icon.copy {
  background: #f0f0f0;
  color: #666;
}

.option-label {
  font-size: 13px;
  color: #666;
}

.share-tips {
  background: white;
  padding: 16px;
  margin-bottom: 12px;
}

.tip-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-size: 13px;
  color: #666;
}

.tip-item:last-child {
  margin-bottom: 0;
}

.cancel-section {
  padding: 16px;
}

.cancel-btn {
  width: 100%;
  padding: 14px;
  background: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  color: #666;
  cursor: pointer;
}

.cancel-btn:active {
  background: #f5f5f5;
}
</style>

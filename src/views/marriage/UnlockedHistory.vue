<template>
  <div class="unlocked-history-page">
    <!-- 顶部标题栏 -->
    <div class="page-header">
      <div class="header-left">
        <button class="back-btn" @click="router.push('/')">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>
      </div>
      <div class="header-center">
        <div class="tabs">
          <span class="tab" @click="goToRecommendRecord">推荐记录</span>
          <span class="tab active">历史解锁</span>
        </div>
      </div>
      <div class="header-right" style="width: 48px;"></div>
    </div>

    <!-- 内容区域 -->
    <div class="content" v-if="unlockedList && unlockedList.length > 0">
      <!-- 解锁记录列表 -->
      <div class="unlock-list">
        <div
          v-for="(item, index) in unlockedList"
          :key="index"
          class="unlock-card"
        >
          <div class="card-content">
            <!-- 用户头像（清晰不模糊） -->
            <div class="user-avatar-wrapper">
              <img
                :src="item.avatar"
                class="user-avatar"
                alt="avatar"
                @error="handleImageError"
              />
            </div>

            <!-- 用户信息 -->
            <div class="user-info">
              <div class="user-nickname">{{ item.nickname }}</div>
              <div class="user-main-info">{{ item.city }} · {{ item.age }}岁 · {{ item.degree }}</div>
              <div class="user-sub-info">{{ item.school }} · {{ item.hometown }}</div>
            </div>
          </div>

          <!-- 标签 -->
          <div class="tags-wrapper">
            <span
              v-for="(tag, tagIndex) in item.tags"
              :key="tagIndex"
              class="tag-btn"
            >
              {{ tag }}
            </span>
          </div>

          <!-- 底部信息 -->
          <div class="card-footer">
            <div class="description">{{ item.description }}</div>
            <div class="view-profile-btn" @click="viewProfile(item)">
              查看主页 
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- 提示文字 -->
      <div class="record-hint">
        <span class="hint-line"></span>
        <span class="hint-text">仅保留90天内的记录</span>
        <span class="hint-line"></span>
      </div>

      <!-- 解锁更多按钮 -->
      <button class="unlock-more-btn" @click="unlockMore">
        解锁更多
      </button>
    </div>
    
    <!-- 无数据提示 -->
    <div v-else class="empty-state">
      <div class="empty-text">暂无解锁记录</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 页面挂载时打印日志
onMounted(() => {
  console.log('UnlockedHistory page mounted, data:', unlockedList.value)
})

// 跳转到推荐记录页面
const goToRecommendRecord = () => {
  router.push('/history')
}

// 查看用户主页
const viewProfile = (item: any) => {
  console.log('查看用户主页:', item)
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${item.id}`)
  router.push(`/user/${item.id}`)
}

// 解锁更多
const unlockMore = () => {
  console.log('解锁更多')
  // 可以打开充值弹窗或跳转到充值页面
}

// 图片加载错误处理
const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="%23e0e0e0"%3E%3Cpath d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/%3E%3C/svg%3E'
}

// 解锁记录数据
const unlockedList = ref<any[]>([
  {
    id: 1001,
    nickname: '樱花小丸子',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    city: '上海',
    age: 27,
    degree: '硕士',
    school: '上海交通大学',
    hometown: '同家乡',
    tags: ['身高165+', '同省老乡', '985/211', '感情观相合', '兴趣相似', '硕博学历'],
    description: '腹有诗书气自华'
  }
])
</script>

<style scoped>
.unlocked-history-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f4f0 0%, #f5ede6 100%);
}

/* 顶部标题栏 */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: linear-gradient(135deg, #5d4037 0%, #4e342e 100%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.back-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.2s;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.tabs {
  display: flex;
  gap: 24px;
}

.tab {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.7);
  padding: 8px 4px;
  cursor: pointer;
  position: relative;
  transition: color 0.3s;
}

.tab.active {
  color: #fff;
  font-weight: 600;
}

.tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: #fff;
  border-radius: 2px;
}

/* 内容区域 */
.content {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 解锁记录列表 */
.unlock-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 解锁卡片 */
.unlock-card {
  background: linear-gradient(135deg, #fff8f5 0%, #fff0eb 100%);
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(139, 69, 19, 0.08);
  border: 1px solid rgba(210, 105, 30, 0.1);
}

.card-content {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

/* 用户头像 */
.user-avatar-wrapper {
  position: relative;
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
}

.user-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 用户信息 */
.user-info {
  flex: 1;
  min-width: 0;
}

.user-nickname {
  font-size: 18px;
  font-weight: 700;
  color: #5d4037;
  margin-bottom: 6px;
}

.user-main-info {
  font-size: 15px;
  font-weight: 500;
  color: #6d4c41;
  margin-bottom: 3px;
}

.user-sub-info {
  font-size: 13px;
  color: #8d6e63;
}

/* 标签 */
.tags-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.tag-btn {
  padding: 5px 12px;
  background: #fff;
  border: 1px solid rgba(210, 105, 30, 0.3);
  color: #8b4513;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

/* 卡片底部 */
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid rgba(210, 105, 30, 0.1);
}

.description {
  font-size: 13px;
  color: #a1887f;
  flex: 1;
}

.view-profile-btn {
  display: flex;
  align-items: center;
  gap: 2px;
  color: #5d4037;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

/* 记录提示 */
.record-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 8px 0;
}

.hint-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(139, 69, 19, 0.2), transparent);
  max-width: 80px;
}

.hint-text {
  font-size: 12px;
  color: #a1887f;
  white-space: nowrap;
}

/* 解锁更多按钮 */
.unlock-more-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #5d4037 0%, #4e342e 100%);
  color: #fff;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  box-shadow: 0 4px 12px rgba(93, 64, 55, 0.3);
}

.unlock-more-btn:hover {
  background: linear-gradient(135deg, #6d4c41 0%, #5d4037 100%);
}

/* 空状态 */
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
}

.empty-text {
  font-size: 16px;
  color: #999;
}
</style>
<template>
  <div class="compatibility-page">
    <!-- 顶部导航 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2.5">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <span class="nav-title">合拍度分析</span>
      <div style="width: 32px"></div>
    </div>

    <!-- 合拍度头部 -->
    <div class="compatibility-header">
      <div class="avatars-container">
        <img :src="user1.avatar" class="comp-avatar avatar-left" alt="" />
        <div class="avatar-sparkle">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#f4a261">
            <path d="M12 2L14.09 8.26L20.18 9.27L15.54 13.97L16.64 20.02L12 17.27L7.36 20.02L8.46 13.97L3.82 9.27L9.91 8.26Z"/>
          </svg>
        </div>
        <img :src="user2.avatar" class="comp-avatar avatar-right" alt="" />
      </div>
      <div class="score-section">
        <div class="score-number">{{ compatibilityScore }}%</div>
        <div class="score-label">合拍度</div>
      </div>
    </div>

    <!-- 合拍度内容区域 -->
    <div class="compatibility-content">
      <!-- MBTI 合拍度 -->
      <div class="match-section mbti-section">
        <div class="section-label-row">
          <span class="section-label-text">MBTI</span>
          <div class="section-deco-icon mbti-deco">
            <svg width="40" height="40" viewBox="0 0 100 100">
              <text x="50" y="60" text-anchor="middle" font-size="48" font-weight="bold" opacity="0.15" fill="#6c63ff">M</text>
            </svg>
          </div>
        </div>
        <div class="mbti-compare-grid">
          <div class="mbti-card">
            <div class="mbti-user-info">
              <img :src="user1.avatar" class="mbti-user-avatar" alt="" />
              <span class="mbti-type">{{ user1.mbti }} {{ user1.mbtiTitle }}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#999"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
            </div>
            <p class="mbti-desc clickable" @click="goToMbtiDetail(user1.id)">{{ mbtiMatch.user1Desc }}</p>
          </div>
          <div class="mbti-card">
            <div class="mbti-user-info">
              <img :src="user2.avatar" class="mbti-user-avatar" alt="" />
              <span class="mbti-type">{{ user2.mbti }} {{ user2.mbtiTitle }}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#999"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
            </div>
            <p class="mbti-desc clickable" @click="goToMbtiDetail(user2.id, 'ENFP')">{{ mbtiMatch.user2Desc }}</p>
          </div>
        </div>
      </div>

      <!-- 依恋风格 -->
      <div class="match-section attachment-section">
        <div class="section-label-row">
          <span class="section-label-text attachment-text">依恋风格</span>
          <div class="section-deco-icon attach-deco">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="#f4a261" opacity="0.2">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
        </div>
        <div class="attachment-compare-grid">
          <div class="attachment-card">
            <div class="attach-user-info">
              <img :src="user1.avatar" class="attach-avatar" alt="" />
              <span class="attach-type">{{ attachmentMatch.user1Type }}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#999"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
            </div>
            <p class="attach-desc">{{ attachmentMatch.user1Desc }}</p>
          </div>
          <div class="attachment-card">
            <div class="attach-user-info">
              <img :src="user2.avatar" class="attach-avatar" alt="" />
              <span class="attach-type">{{ attachmentMatch.user2Type }}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#999"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
            </div>
            <p class="attach-desc clickable" @click="goToMbtiDetail(user2.id)">{{ attachmentMatch.user2Desc }}</p>
          </div>
        </div>
      </div>

      <!-- 大五人格 -->
      <div class="match-section bigfive-section">
        <div class="section-label-row">
          <span class="section-label-text bigfive-text">大五人格</span>
          <div class="section-deco-icon five-deco">
            <svg width="36" height="36" viewBox="0 0 80 80" opacity="0.15" fill="#4a90d9">
              <circle cx="25" cy="30" r="10"/>
              <rect x="45" y="20" width="8" height="25" rx="4"/>
              <circle cx="65" cy="50" r="8"/>
            </svg>
          </div>
        </div>
        <div class="bigfive-compare-grid">
          <div class="bigfive-card">
            <div class="bf-user-info">
              <img :src="user1.avatar" class="bf-avatar" alt="" />
              <span class="bf-type">{{ bigFiveMatch.user1Type }}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#999"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
            </div>
            <p class="bf-desc">{{ bigFiveMatch.user1Desc }}</p>
          </div>
          <div class="bigfive-card">
            <div class="bf-user-info">
              <img :src="user2.avatar" class="bf-avatar" alt="" />
              <span class="bf-type">{{ bigFiveMatch.user2Type }}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#999"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
            </div>
            <p class="bf-desc">{{ bigFiveMatch.user2Desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-action-area">
      <button class="test-more-btn" @click="goToTest">
        参与更多测试 >
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usersData } from '@/data/user-profile'

const router = useRouter()
const route = useRoute()

// 获取两个用户的ID（默认：当前用户 id:5 与匹配用户）
const userId1 = Number(route.query.u1) || 5
const userId2 = Number(route.query.u2) || 1

const user1 = computed(() => usersData[userId1] || usersData[5])
const user2 = computed(() => usersData[userId2] || usersData[1])

// 合拍度分数 (基于MBTI组合计算)
const compatibilityScore = computed(() => {
  const m1 = user1.value.mbti || ''
  const m2 = user2.value.mbti || ''
  // 简单的MBTI匹配算法
  const scoreMap: Record<string, number> = {
    'ESFJ-INFP': 88,
    'ESFJ-INTJ': 85,
    'INFJ-ENFP': 92,
    'INTJ-ESFJ': 85,
    'ENFP-INFJ': 92,
    'INFP-ESFJ': 88,
  }
  const key1 = `${m1}-${m2}`
  const key2 = `${m2}-${m1}`
  return scoreMap[key1] || scoreMap[key2] || Math.floor(Math.random() * 20 + 72)
})

// MBTI 匹配描述
const mbtiMatch = computed(() => {
  const descs: Record<string, { user1Desc: string; user2Desc: string }> = {
    'ESFJ-INTJ': { user1Desc: '"美好的恋爱，是相互宠爱"', user2Desc: '"被爱的双方可以不断变得更好"' },
  }
  const key = `${user1.value.mbti}-${user2.value.mbti}`
  return descs[key] || {
    user1Desc: `"美好的恋爱，是相互宠爱"`,
    user2Desc: `"被爱的双方可以不断变得更好"`
  }
})

// 依恋风格匹配
const attachmentMatch = computed(() => ({
  user1Type: '焦虑型依恋',
  user2Type: '安全型依恋',
  user1Desc: '你永远不用担心ta会不回你消息',
  user2Desc: '懂得换位思考，充分尊重彼此的想法'
}))

// 大五人格匹配
const bigFiveMatch = computed(() => ({
  user1Type: '可靠维系型',
  user2Type: '温暖主动型',
  user1Desc: '"认真收藏你的笑容，小心珍藏所有"',
  user2Desc: '"不计回报，全心全意为你付出"'
}))

const goBack = () => router.back()

const goToTest = () => router.push('/assessment/jung')
const goToMbtiDetail = (uid: number, theme?: string) => {
  const query = theme ? `?uid=${uid}&theme=${theme}` : `?uid=${uid}`
  router.push(`/mbti-detail${query}`)
}
</script>

<style scoped>
.compatibility-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #faf6ee 0%, #f5f0e8 40%, #fff 70%);
}

/* 导航 */
.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: transparent;
}
.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(255,255,255,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.nav-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

/* 头部 */
.compatibility-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px 8px;
}
.avatars-container {
  display: flex;
  align-items: center;
  position: relative;
}
.comp-avatar {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #fff;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.avatar-right {
  margin-left: -12px;
}
.avatar-sparkle {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  background: white;
  border-radius: 50%;
  padding: 2px;
  box-shadow: 0 2px 8px rgba(244,162,97,0.3);
}
.score-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.score-number {
  font-size: 52px;
  font-weight: 800;
  color: #b8860b;
  line-height: 1;
  letter-spacing: -2px;
}
.score-label {
  padding: 4px 16px;
  border-radius: 20px;
  background: linear-gradient(135deg, #e8b86d 0%, #d49547 100%);
  color: white;
  font-size: 14px;
  font-weight: 600;
  margin-top: 4px;
}

/* 内容区 */
.compatibility-content {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.match-section {
  background: white;
  border-radius: 16px;
  padding: 18px 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}
.section-label-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}
.section-label-text {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.section-label-text.mbti-text { color: #6c63ff; }
.section-label-text.attachment-text { color: #e07c44; }
.section-label-text.bigfive-text { color: #4a90d9; }
.section-deco-icon {
  margin-left: auto;
  opacity: 0.6;
}

/* MBTI卡片 */
.mbti-compare-grid,
.attachment-compare-grid,
.bigfive-compare-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.mbti-card,
.attachment-card,
.bigfive-card {
  background: #fafafa;
  border-radius: 12px;
  padding: 14px;
}
.mbti-user-info,
.attach-user-info,
.bf-user-info {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}
.mbti-user-avatar,
.attach-avatar,
.bf-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  object-fit: cover;
}
.mbti-type,
.attach-type,
.bf-type {
  font-size: 13px;
  font-weight: 700;
  color: #333;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mbti-desc,
.attach-desc,
.bf-desc {
  font-size: 12.5px;
  color: #666;
  line-height: 1.55;
  margin: 0;
}
.mbti-desc.clickable,
.attach-desc.clickable {
  cursor: pointer;
}
.mbti-desc.clickable:active,
.attach-desc.clickable:active {
  color: #6c63ff;
}

/* 底部按钮 */
.bottom-action-area {
  padding: 20px 24px 40px;
  display: flex;
  justify-content: center;
}
.test-more-btn {
  padding: 14px 56px;
  border: none;
  border-radius: 28px;
  background: linear-gradient(135deg, #f0e0cc 0%, #e8cdb5 100%);
  color: #8b6914;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 1px;
}
</style>

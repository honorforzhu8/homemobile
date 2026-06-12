<template>
  <div class="assessment-page">
    <!-- 顶部导航栏 -->
    <div class="header-bar">
      <button class="back-btn" @click="goBack">
        <v-icon size="24">mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">测评列表</div>
      <div class="header-placeholder"></div>
    </div>

    <!-- 顶部提示卡片 -->
    <div class="top-notice">
      <div class="notice-title">请先完成以下测评</div>
      <div class="notice-list">
        <div class="notice-item">荣格认知功能八维测评</div>
        <div class="notice-item">亲密关系测评</div>
        <div class="notice-item">爱情风格测评</div>
      </div>
    </div>

    <!-- 推荐测评标题 -->
    <div class="section-title">推荐测评</div>

    <!-- 测评列表 -->
    <div class="assessment-list">
      <!-- 荣格认知功能八维测评 -->
      <div class="assessment-card">
        <div class="card-left-border" style="background: #10b981;"></div>
        <div class="card-content-wrapper">
          <div class="card-name">荣格认知功能八维测评</div>
        </div>
        <button class="action-btn btn-start" @click="startTest('jung')">
          <v-icon size="14">mdi-play-circle</v-icon>
          <span>开始测评</span>
        </button>
      </div>

      <!-- 亲密关系 -->
      <div class="assessment-card">
        <div class="card-left-border" style="background: #ff9500;"></div>
        <div class="card-content-wrapper">
          <div class="card-name">亲密关系</div>
          <div class="card-status">
            <v-icon size="12">mdi-clock-outline</v-icon>
            <span>未完成</span>
          </div>
        </div>
        <button class="action-btn btn-continue" @click="startTest('intimacy')">
          <v-icon size="14">mdi-play</v-icon>
          <span>继续测评</span>
        </button>
      </div>

      <!-- 爱情风格 -->
      <div class="assessment-card">
        <div class="card-left-border" style="background: #8b5cf6;"></div>
        <div class="card-content-wrapper">
          <div class="card-name">爱情风格</div>
        </div>
        <button class="action-btn btn-start" @click="startTest('love-style')">
          <v-icon size="14">mdi-play-circle</v-icon>
          <span>开始测评</span>
        </button>
      </div>

      <!-- 婚恋价值 - 未解锁 -->
      <div class="assessment-card card-locked">
        <div class="card-left-border" style="background: #c7c7cc;"></div>
        <div class="card-content-wrapper">
          <div class="card-name">婚恋价值</div>
        </div>
        <button class="action-btn btn-locked" disabled>
          <v-icon size="14">mdi-lock</v-icon>
          <span>未解锁</span>
        </button>
      </div>
    </div>

    <!-- 激励文字 -->
    <div class="inspiring-text">
      <v-icon size="18" color="#FF9500">mdi-heart</v-icon>
      <span>择一人，爱一生，懂彼此</span>
    </div>

    <!-- 底部导航 -->
    <div class="bottom-nav">
      <div class="nav-item active" @click="viewReports">
        <v-icon size="20">mdi-chart-bar</v-icon>
        <span>查看报告</span>
      </div>
      <div class="nav-item" @click="goToMatch">
        <v-icon size="20">{{ matchNavIcon }}</v-icon>
        <span>{{ matchNavText }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

// 获取来源参数
const fromSource = router.currentRoute.value.query.from as string

const goBack = () => {
  if (fromSource === 'mizhiyin') {
    router.push('/community?topTab=friends&activeFriendsSubTab=mizhiyin')
  } else if (fromSource === 'career') {
    router.push('/community?topTab=career&careerSubTab=part-time')
  } else if (fromSource === 'xinyin') {
    router.push('/')
  } else {
    router.back()
  }
}

const startTest = (testId: string) => {
  const query = new URLSearchParams()
  if (testId === 'intimacy') query.set('continue', 'true')
  if (fromSource) query.set('from', fromSource)
  const qs = query.toString()
  router.push(`/assessment/${testId}${qs ? '?' + qs : ''}`)
}

const viewReports = () => {
  router.push('/report-list')
}

const goToMatch = () => {
  if (fromSource === 'career') {
    router.push('/career-recommend')
  } else if (fromSource === 'mizhiyin') {
    router.push('/zhiyin-match')
  } else if (fromSource === 'xinyin') {
    router.push('/marriage-reports')
  } else {
    router.push('/marriage-reports')
  }
}

// 底部导航第二个按钮的图标和文字
const matchNavIcon = fromSource === 'career' ? 'mdi-briefcase' : 'mdi-heart-circle'
const matchNavText = fromSource === 'career' ? '职业匹配' : fromSource === 'xinyin' ? '心印匹配' : '知音匹配'
</script>

<style scoped>
.assessment-page {
  min-height: 100vh;
  background: #f0f2f5;
  padding: 16px;
}

/* 顶部导航栏 */
.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding: 8px 0;
}

.back-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border: none;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.back-btn:active {
  opacity: 0.8;
}

.header-title {
  font-size: 18px;
  font-weight: 600;
  color: #1d1d1f;
}

.header-placeholder {
  width: 40px;
}

/* 顶部提示卡片 */
.top-notice {
  background: linear-gradient(135deg, #00bcd4 0%, #00acc1 100%);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  color: #ffffff;
}

.notice-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
}

.notice-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.notice-item {
  font-size: 14px;
  opacity: 0.95;
}

/* 推荐测评标题 */
.section-title {
  font-size: 18px;
  font-weight: 700;
  color: #1d1d1f;
  margin-bottom: 16px;
}

/* 测评列表 */
.assessment-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 测评卡片 */
.assessment-card {
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 16px;
  padding: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  overflow: hidden;
}

.card-left-border {
  width: 4px;
  align-self: stretch;
  flex-shrink: 0;
}

.card-content-wrapper {
  flex: 1;
  padding: 16px 12px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-name {
  font-size: 16px;
  font-weight: 600;
  color: #1d1d1f;
}

.card-status {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  color: #ff4d4f;
}

/* 操作按钮 */
.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  margin-right: 16px;
  flex-shrink: 0;
}

.btn-start {
  background: #52c41a;
  color: #ffffff;
}

.btn-start:active {
  opacity: 0.9;
}

.btn-continue {
  background: #1890ff;
  color: #ffffff;
}

.btn-continue:active {
  opacity: 0.9;
}

.btn-locked {
  background: #bfbfbf;
  color: #ffffff;
  cursor: not-allowed;
}

/* 未解锁卡片 */
.card-locked .card-name {
  color: #999999;
}

/* 激励文字 */
.inspiring-text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
  padding: 16px;
  background: #ffffff;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  color: #e91e63;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

/* 底部导航 */
.bottom-nav {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-top: 16px;
  padding: 12px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 32px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #8e8e93;
  font-size: 13px;
  font-weight: 500;
}

.nav-item.active {
  background: #e3f2fd;
  color: #1890ff;
}

.nav-item:not(.active):active {
  background: #f5f5f5;
}
</style>

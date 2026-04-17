<template>
  <div class="customer-service">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">帮助与客服</div>
      <div class="header-right"></div>
    </div>

    <!-- 搜索栏 -->
    <div class="search-bar">
      <div class="search-input-wrapper">
        <v-icon size="20" color="#999">mdi-magnify</v-icon>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="搜索问题关键词"
          @keyup.enter="handleSearch"
        />
      </div>
    </div>

    <!-- 常见问题分类 -->
    <div class="faq-section">
      <h3 class="section-title">常见问题</h3>
      <div class="faq-grid">
        <div 
          v-for="item in faqCategories" 
          :key="item.id"
          class="faq-item"
          @click="viewFaqDetail(item)"
        >
          <v-icon size="24" :color="item.color">{{ item.icon }}</v-icon>
          <span class="faq-name">{{ item.name }}</span>
        </div>
      </div>
    </div>

    <!-- 热门问题列表 -->
    <div class="hot-questions">
      <h3 class="section-title">热门问题</h3>
      <div class="question-list">
        <div 
          v-for="(question, index) in hotQuestions" 
          :key="index"
          class="question-item"
          @click="viewQuestionDetail(question)"
        >
          <span class="question-text">{{ question.title }}</span>
          <v-icon size="18" color="#ccc">mdi-chevron-right</v-icon>
        </div>
      </div>
    </div>

    <!-- 在线客服入口 -->
    <div class="online-service">
      <h3 class="section-title">在线客服</h3>
      <div class="service-cards">
        <div class="service-card" @click="startOnlineChat">
          <div class="service-icon">
            <v-icon size="32" color="#4CAF50">mdi-message-text</v-icon>
          </div>
          <div class="service-info">
            <span class="service-name">在线客服</span>
            <span class="service-status">
              <span class="status-dot online"></span>
              在线
            </span>
          </div>
          <v-icon size="20" color="#ccc">mdi-chevron-right</v-icon>
        </div>

        <div class="service-card" @click="callHotline">
          <div class="service-icon">
            <v-icon size="32" color="#FF6B9D">mdi-phone</v-icon>
          </div>
          <div class="service-info">
            <span class="service-name">客服热线</span>
            <span class="service-desc">400-XXX-XXXX</span>
          </div>
          <v-icon size="20" color="#ccc">mdi-chevron-right</v-icon>
        </div>

        <div class="service-card" @click="sendEmail">
          <div class="service-icon">
            <v-icon size="32" color="#2196F3">mdi-email</v-icon>
          </div>
          <div class="service-info">
            <span class="service-name">邮箱反馈</span>
            <span class="service-desc">qingteng@wepie.com</span>
          </div>
          <v-icon size="20" color="#ccc">mdi-chevron-right</v-icon>
        </div>
      </div>
    </div>

    <!-- 意见反馈 -->
    <div class="feedback-section">
      <button class="feedback-btn" @click="goToFeedback">
        <v-icon size="20" color="#666">mdi-pencil-box-outline</v-icon>
        <span>意见反馈</span>
        <v-icon size="18" color="#ccc">mdi-chevron-right</v-icon>
      </button>
    </div>

    <!-- 服务时间说明 -->
    <div class="service-time">
      <p>客服服务时间：工作日 9:00-18:00</p>
      <p>非工作时间请留言，我们会尽快回复</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')

// FAQ 分类
const faqCategories = ref([
  { id: 1, name: '账号问题', icon: 'mdi-account-circle', color: '#4CAF50' },
  { id: 2, name: '认证相关', icon: 'mdi-shield-check', color: '#2196F3' },
  { id: 3, name: '充值提现', icon: 'mdi-cash-multiple', color: '#FF9800' },
  { id: 4, name: '匹配推荐', icon: 'mdi-heart', color: '#FF6B9D' },
  { id: 5, name: '消息聊天', icon: 'mdi-message', color: '#9C27B0' },
  { id: 6, name: '隐私安全', icon: 'mdi-lock', color: '#607D8B' },
  { id: 7, name: '举报投诉', icon: 'mdi-alert-circle', color: '#F44336' },
  { id: 8, name: '其他问题', icon: 'mdi-help-circle', color: '#00BCD4' },
])

// 热门问题
const hotQuestions = ref([
  { title: '如何修改个人资料？', category: '账号问题' },
  { title: '实名认证失败怎么办？', category: '认证相关' },
  { title: '成家币如何充值？', category: '充值提现' },
  { title: '如何举报不良用户？', category: '举报投诉' },
  { title: '匹配推荐不精准怎么办？', category: '匹配推荐' },
  { title: '如何注销账号？', category: '账号问题' },
  { title: '聊天消息发送失败？', category: '消息聊天' },
  { title: '如何设置隐私权限？', category: '隐私安全' },
])

// 返回
const goBack = () => {
  router.back()
}

// 搜索
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    console.log('搜索:', searchQuery.value)
    // TODO: 实现搜索功能
  }
}

// 查看 FAQ 详情
const viewFaqDetail = (item: any) => {
  console.log('查看 FAQ:', item.name)
  // TODO: 跳转到 FAQ 详情页
}

// 查看问题详情
const viewQuestionDetail = (question: any) => {
  console.log('查看问题:', question.title)
  // TODO: 跳转到问题详情页
}

// 开始在线聊天
const startOnlineChat = () => {
  console.log('开始在线客服聊天')
  // TODO: 接入在线客服系统
}

// 拨打热线
const callHotline = () => {
  window.location.href = 'tel:400-XXX-XXXX'
}

// 发送邮件
const sendEmail = () => {
  window.location.href = 'mailto:qingteng@wepie.com'
}

// 去意见反馈
const goToFeedback = () => {
  router.push('/feedback-box')
}
</script>

<style scoped>
.customer-service {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20px;
}

/* 顶部导航 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  text-align: center;
  flex: 1;
}

.header-right {
  width: 36px;
}

/* 搜索栏 */
.search-bar {
  padding: 12px 16px;
  background: white;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #f5f5f5;
  border-radius: 20px;
}

.search-input-wrapper input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #333;
  outline: none;
}

.search-input-wrapper input::placeholder {
  color: #999;
}

/* 常见问题分类 */
.faq-section {
  background: white;
  padding: 16px;
  margin-bottom: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.faq-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.faq-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 8px;
}

.faq-item:active {
  background: #f5f5f5;
}

.faq-name {
  font-size: 12px;
  color: #666;
  text-align: center;
}

/* 热门问题 */
.hot-questions {
  background: white;
  padding: 16px;
  margin-bottom: 12px;
}

.question-list {
  display: flex;
  flex-direction: column;
}

.question-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
}

.question-item:last-child {
  border-bottom: none;
}

.question-text {
  font-size: 14px;
  color: #333;
  flex: 1;
}

/* 在线客服 */
.online-service {
  background: white;
  padding: 16px;
  margin-bottom: 12px;
}

.service-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.service-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f9f9f9;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.service-card:active {
  background: #f0f0f0;
}

.service-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 12px;
}

.service-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.service-name {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.service-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #4CAF50;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4CAF50;
}

.service-desc {
  font-size: 13px;
  color: #999;
}

/* 意见反馈 */
.feedback-section {
  background: white;
  padding: 16px;
  margin-bottom: 12px;
}

.feedback-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #f9f9f9;
  border: none;
  border-radius: 12px;
  cursor: pointer;
}

.feedback-btn span {
  flex: 1;
  font-size: 15px;
  color: #333;
  text-align: left;
}

/* 服务时间 */
.service-time {
  padding: 16px;
  text-align: center;
}

.service-time p {
  font-size: 12px;
  color: #999;
  margin: 4px 0;
}
</style>

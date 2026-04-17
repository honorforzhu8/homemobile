<template>
  <div class="user-detail">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-right">
        <button class="more-btn">
          <v-icon>mdi-dots-horizontal</v-icon>
        </button>
      </div>
    </div>

    <!-- 用户信息头部 -->
    <div class="user-header">
      <div class="header-bg"></div>
      <div class="user-basic">
        <div class="user-avatar-large">
          <img :src="user.avatar" :alt="user.name" />
          <ImageOverlay :opacity="0.25" :blur="2" :icon="null" />
        </div>
        <div class="user-title">
          <div class="name-row">
            <span class="user-name">{{ user.name }}</span>
            <span class="verify-badge">
              <v-icon size="12" color="white">mdi-check</v-icon>
              四重认证
            </span>
          </div>
          <div class="user-subtitle">{{ user.age }}岁 · {{ user.school }} · {{ user.occupation }}</div>
          <div class="match-score-badge" v-if="user.matchScore">
            <v-icon size="14" color="#FF6B9D">mdi-heart</v-icon>
            合拍度 {{ user.matchScore }}%
          </div>
        </div>
      </div>
    </div>

    <!-- 用户标签 -->
    <div class="user-tags-section">
      <div class="tags-row">
        <span class="tag-item" v-for="(tag, index) in user.tags" :key="index">
          {{ tag }}
        </span>
      </div>
    </div>

    <!-- 个人简介 -->
    <div class="user-bio card">
      <div class="section-title">关于我</div>
      <p>{{ user.aboutMe }}</p>
    </div>

    <!-- 基本信息 -->
    <div class="basic-info card">
      <div class="section-title">基本信息</div>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">身高</span>
          <span class="info-value">{{ user.height }}cm</span>
        </div>
        <div class="info-item">
          <span class="info-label">体重</span>
          <span class="info-value">{{ user.weight }}kg</span>
        </div>
        <div class="info-item">
          <span class="info-label">星座</span>
          <span class="info-value">{{ user.zodiac }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">MBTI</span>
          <span class="info-value">{{ user.mbti }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">家乡</span>
          <span class="info-value">{{ user.hometown }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">现居</span>
          <span class="info-value">{{ user.location }}</span>
        </div>
      </div>
    </div>

    <!-- 更多资料 -->
    <div class="more-info card">
      <div class="section-title">更多资料</div>
      <div class="info-list">
        <div class="info-row">
          <span class="row-label">婚姻状况</span>
          <span class="row-value">{{ user.maritalStatus }}</span>
        </div>
        <div class="info-row">
          <span class="row-label">有无子女</span>
          <span class="row-value">{{ user.hasChild }}</span>
        </div>
        <div class="info-row">
          <span class="row-label">是否想要孩子</span>
          <span class="row-value">{{ user.wantChild }}</span>
        </div>
        <div class="info-row">
          <span class="row-label">住房情况</span>
          <span class="row-value">{{ user.houseStatus }}</span>
        </div>
        <div class="info-row">
          <span class="row-label">购车情况</span>
          <span class="row-value">{{ user.carStatus }}</span>
        </div>
        <div class="info-row">
          <span class="row-label">年收入</span>
          <span class="row-value">{{ user.salary }}</span>
        </div>
      </div>
    </div>

    <!-- 兴趣爱好 -->
    <div class="interests card">
      <div class="section-title">兴趣爱好</div>
      <div class="interests-list">
        <span class="interest-tag" v-for="(interest, index) in user.interests" :key="index">
          {{ interest }}
        </span>
      </div>
    </div>

    <!-- 照片区域 -->
    <div class="photo-section card">
      <div class="section-title">照片</div>
      <div class="photos-grid">
        <div class="photo-item locked" v-for="(photo, index) in user.photos" :key="index">
          <img :src="photo" alt="photo" />
          <ImageOverlay v-if="index > 0" />
        </div>
      </div>
    </div>

    <!-- 底部解锁栏 -->
    <div class="unlock-bar">
      <div class="btn-group-left">
        <button class="yo-message-btn" @click="openWhisperModal">
          <span class="yo-text-btn">yo</span>
          <span class="message-text-btn">私信</span>
        </button>
      </div>
      <div class="btn-group-right">
        <button class="unlock-btn">
          <v-icon size="18">mdi-thumb-up</v-icon>
          解锁 (30🪙)
        </button>
        <span class="limited-tag">限时优惠</span>
      </div>
    </div>

    <!-- WhisperModal 弹窗 -->
    <WhisperModal
      v-model:visible="showWhisperModal"
      :user="selectedUser"
      :remaining-count="1"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import ImageOverlay from '@/components/ImageOverlay.vue'
import WhisperModal from '@/components/WhisperModal.vue'

const router = useRouter()
const route = useRoute()

const userId = route.params.id

// WhisperModal 状态
const showWhisperModal = ref(false)
const selectedUser = ref({
  avatar: '',
  nickname: '',
  meta: '',
})

const user = ref({
  id: userId,
  name: '梦瑶',
  age: 24,
  gender: '女',
  location: '上海',
  school: '上海大学',
  education: '本科',
  occupation: '设计师',
  company: '某互联网公司',
  salary: '15-20万',
  height: 168,
  weight: 52,
  zodiac: '天秤座',
  mbti: 'INFJ',
  hometown: '杭州',
  maritalStatus: '未婚',
  hasChild: '无',
  wantChild: '想要孩子',
  houseStatus: '租房',
  carStatus: '无车',
  avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop',
  bio: '95后设计师，喜欢摄影、旅行和美食。性格温和，待人真诚，希望找到一个志同道合的伴侣。',
  aboutMe: '我是一名UI设计师，工作稳定，生活规律。平时喜欢周末去周边城市旅行，记录生活中的美好瞬间。期待遇到一个成熟稳重、有上进心的你。',
  interests: ['摄影', '旅行', '美食', '瑜伽', '看电影'],
  tags: ['年薪15w+', '有留学经历', '喜欢旅行', '重视家庭'],
  photos: [
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop',
    'https://images.unsplash.com/photo-1523264763681-309a78e49a98?w=400&h=500&fit=crop'
  ],
  verified: true,
  verifyInfo: ['实名认证', '学历认证', '工作认证', '房产认证'],
  matchScore: 93
})

const goBack = () => {
  router.back()
}

// 打开私信弹窗
const openWhisperModal = () => {
  const meta = []
  if (user.value.age) meta.push(`${user.value.age}岁`)
  if (user.value.location) meta.push(user.value.location)
  if (user.value.occupation) meta.push(user.value.occupation)
  if (user.value.school) meta.push(user.value.school)

  selectedUser.value = {
    avatar: user.value.avatar,
    nickname: user.value.name,
    meta: meta.join(' · '),
  }
  showWhisperModal.value = true
}
</script>

<style scoped>
.user-detail {
  min-height: 100vh;
  background: #f5f5f5;
  position: relative;
  padding-bottom: 120px;
}

/* 顶部导航 */
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  z-index: 100;
}

.back-btn,
.more-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
}

/* 用户信息头部 */
.user-header {
  position: relative;
  padding-top: 60px;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 24px 24px;
}

.user-basic {
  position: relative;
  padding: 0 20px;
  display: flex;
  align-items: flex-end;
  gap: 16px;
}

.user-avatar-large {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
  position: relative;
}

.user-avatar-large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-avatar-large :deep(.image-overlay) {
  border-radius: 50%;
}

.user-title {
  padding-bottom: 8px;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.user-name {
  font-size: 24px;
  font-weight: 600;
  color: white;
}

.verify-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  background: #4a90e2;
  border-radius: 12px;
  font-size: 12px;
  color: white;
}

.user-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
}

/* 用户标签 */
.user-tags-section {
  background: white;
  margin: 16px;
  padding: 16px;
  border-radius: 16px;
}

.tags-row {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.tags-row:last-child {
  margin-bottom: 0;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  background: #f8f0ff;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
}

.tag-icon {
  font-size: 16px;
}

/* 个人简介 */
.card {
  background: white;
  margin: 0 16px 16px;
  padding: 16px;
  border-radius: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.user-bio p {
  font-size: 15px;
  line-height: 1.8;
  color: #666;
  margin: 0;
}

/* 合拍度标签 */
.match-score-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
  font-size: 13px;
  color: #FF6B9D;
  background: rgba(255, 107, 157, 0.1);
  padding: 4px 10px;
  border-radius: 12px;
  width: fit-content;
}

/* 基本信息网格 */
.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-label {
  font-size: 12px;
  color: #999;
}

.info-value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

/* 更多资料列表 */
.info-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.row-label {
  font-size: 14px;
  color: #999;
}

.row-value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

/* 兴趣爱好 */
.interests-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.interest-tag {
  padding: 8px 16px;
  background: #f0f0f0;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
}

/* 照片区域 */
.photo-section {
  margin: 0 16px 16px;
}

.photos-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.photo-item {
  position: relative;
  aspect-ratio: 3/4;
  border-radius: 12px;
  overflow: hidden;
}

.photo-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 底部解锁栏 */
.unlock-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom));
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.btn-group-left {
  flex-shrink: 0;
}

.btn-group-right {
  flex: 1;
  position: relative;
}

.yo-message-btn {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 4px 10px 4px 4px;
  border: none;
  background: transparent;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.yo-message-btn:hover {
  background: rgba(102, 126, 234, 0.1);
}

.yo-text-btn {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  font-size: 9px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.message-text-btn {
  color: #667eea;
  font-size: 12px;
  font-weight: 500;
  padding: 2px 4px;
}

.unlock-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.limited-tag {
  position: absolute;
  top: -10px;
  right: 12px;
  padding: 4px 10px;
  background: #ffd93d;
  color: #333;
  font-size: 12px;
  border-radius: 12px;
  font-weight: 500;
}

.unlock-tip {
  display: none;
}
</style>

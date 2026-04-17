<template>
  <div class="profile-header">
    <!-- 固定顶部栏 -->
    <div class="fixed-header">
      <div class="fixed-header-top">
        <button class="fixed-back-btn" @click="goBack">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <div class="fixed-user-info" v-if="user">
          <img :src="user.avatar" class="fixed-avatar" :alt="user.nickname" />
          <span class="fixed-nickname">{{ user.nickname }}</span>
        </div>
        <button class="fixed-more-btn" @click="$emit('showMore')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#333">
            <circle cx="12" cy="5" r="2"/>
            <circle cx="12" cy="12" r="2"/>
            <circle cx="12" cy="19" r="2"/>
          </svg>
        </button>
      </div>
      
      <!-- 固定的 Tab 导航 -->
      <div class="fixed-tabs">
        <div 
          class="fixed-tab-item" 
          :class="{ active: activeTab === 'about' }" 
          @click="$emit('update:activeTab', 'about')"
        >
          关于我
        </div>
        <div 
          class="fixed-tab-item" 
          :class="{ active: activeTab === 'moments' }" 
          @click="$emit('update:activeTab', 'moments')"
        >
          动态<span v-if="user?.momentsCount" class="fixed-tab-count">{{ user.momentsCount }}</span>
        </div>
      </div>
    </div>

    <!-- 用户信息卡片 - 只在关于我 Tab 显示 -->
    <div class="user-info-card" v-if="user && activeTab === 'about'">
      <div class="user-info-main">
        <img :src="user.avatar" class="user-info-avatar" :alt="user.nickname" />
        <div class="user-info-right">
          <div class="user-info-top">
            <span class="user-info-nickname">{{ user.nickname }}</span>
            <div class="user-cert-badge" v-if="user.verify">
              <svg class="cert-icon" width="14" height="14" viewBox="0 0 24 24" fill="white">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              <span>{{ user.verify }}</span>
            </div>
          </div>
          <div class="user-info-bottom">
            <span class="user-info-detail">{{ user.age }}岁 · {{ user.school?.split(' · ')[0] }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 个性标签区域 - 只在关于我 Tab 显示 -->
    <div class="profile-tags-section" v-if="user?.tags?.length && activeTab === 'about'">
      <div class="profile-tags-row">
        <div 
          v-for="(tag, index) in displayTags" 
          :key="index" 
          class="profile-tag"
          :class="{ 'tag-warning': tag.text?.includes('拒绝') }"
        >
          <span v-if="tag.icon" class="tag-icon">{{ tag.icon }}</span>
          <span>{{ tag.text }}</span>
        </div>
      </div>
    </div>

    <!-- 个人简介 - 只在关于我 Tab 显示 -->
    <div class="profile-bio-section" v-if="user?.introList?.length && activeTab === 'about'">
      <div class="bio-list">
        <div v-for="(item, index) in user.introList" :key="index" class="bio-item">
          <span v-if="item.icon" class="bio-item-icon">{{ item.icon }}</span>
          <span class="bio-item-text">{{ item.text }}</span>
        </div>
      </div>
      <!-- yo 按钮 - 点击发送个人简介 -->
      <button 
        v-if="user?.introList?.length" 
        class="bio-yo-btn" 
        @click="$emit('sendHi', 'bio', user.introList)"
      >
        yo
      </button>
    </div>

    <!-- 动态 Tab 占位 - 避免内容被固定顶部栏遮挡 -->
    <div v-if="activeTab === 'moments'" class="moments-spacer"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { User } from '@/data/user-profile'

const props = defineProps<{
  user: User | null
  activeTab: 'about' | 'moments'
}>()

const emit = defineEmits<{
  'showMore': []
  'update:activeTab': [tab: 'about' | 'moments']
  'sendHi': [contentType: string, contentData: any]
}>()

const router = useRouter()

// 将标签按行分组显示（最多5个）
const displayTags = computed(() => {
  return props.user?.tags?.slice(0, 5) || []
})

const goBack = () => {
  router.back()
}
</script>

<style scoped>
.profile-header {
  position: relative;
}

/* 固定顶部栏 */
.fixed-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: white;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.fixed-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  height: 56px;
}

.fixed-back-btn,
.fixed-more-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.fixed-user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fixed-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.fixed-nickname {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

/* 固定 Tab 栏 */
.fixed-tabs {
  display: flex;
  align-items: center;
  padding: 0 16px 12px;
  gap: 24px;
  border-bottom: 1px solid #f0f0f0;
}

.fixed-tab-item {
  font-size: 15px;
  font-weight: 500;
  color: #999;
  cursor: pointer;
  position: relative;
  padding-bottom: 8px;
}

.fixed-tab-item.active {
  color: #333;
  font-weight: 600;
}

.fixed-tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: #07c160;
  border-radius: 2px;
}

.fixed-tab-count {
  font-size: 13px;
  color: #999;
  margin-left: 4px;
}

/* 用户信息卡片 */
.user-info-card {
  margin: 16px;
  margin-top: 116px; /* 为固定顶部栏留空间 */
  padding: 16px;
  background: transparent;
  position: relative;
  z-index: 1;
}

/* 动态 Tab 时的占位 */
.moments-spacer {
  margin-top: 116px; /* 为固定顶部栏留空间 */
}

.user-info-main {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.user-info-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 4px solid #fff;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-info-right {
  flex: 1;
  padding-top: 8px;
}

.user-info-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.user-info-nickname {
  font-size: 22px;
  font-weight: 600;
  color: #333;
}

.user-cert-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 500;
}

.user-cert-badge .cert-icon {
  width: 14px;
  height: 14px;
}

.user-info-bottom {
  display: flex;
  align-items: center;
}

.user-info-detail {
  font-size: 14px;
  color: #666;
  background: rgba(255, 255, 255, 0.7);
  padding: 6px 14px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

/* 个性标签区域 */
.profile-tags-section {
  margin: 0 16px 16px;
  padding: 0 16px;
}

.profile-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.profile-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.9);
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 14px;
  color: #333;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.profile-tag.tag-warning {
  background: rgba(255, 245, 245, 0.9);
  color: #666;
}

.tag-icon {
  font-size: 16px;
}

/* 个人简介区域 */
.profile-bio-section {
  margin: 0 16px 20px;
  padding: 16px 20px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid #f0f0f0;
  position: relative;
}

.bio-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bio-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 15px;
  color: #333;
  line-height: 1.8;
}

.bio-item-icon {
  flex-shrink: 0;
  font-size: 14px;
}

.bio-item-text {
  flex: 1;
}

.bio-text {
  font-size: 15px;
  color: #333;
  line-height: 1.8;
  margin: 0 0 12px;
}

.bio-text:last-child {
  margin-bottom: 0;
}

/* 简介区域 yo 按钮 */
.bio-yo-btn {
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #8b7ad8;
  border: none;
  color: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139, 122, 216, 0.4);
  transition: all 0.2s;
}

.bio-yo-btn:hover {
  background: #7a69c7;
  transform: scale(1.05);
}
</style>

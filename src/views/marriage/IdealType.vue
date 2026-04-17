<template>
  <div class="ideal-type-section">
    <div v-if="!hasSelectedIdealType" class="ideal-type-container">
      <div class="floating-tags">
        <span class="float-tag tag-1">气质女神</span>
        <span class="float-tag tag-2">已购房</span>
        <span class="float-tag tag-3">独生子女</span>
        <span class="float-tag tag-4">体制内家庭</span>
        <span class="float-tag tag-5">985</span>
      </div>
      <div class="ideal-content">
        <div class="ideal-subtitle">YOUR IDEAL TYPE</div>
        <h2 class="ideal-title">
          精准筛选理想型，<br />
          只看你想要的人 🎯
        </h2>
        <div class="silhouette-container">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop"
            alt="理想型"
            class="silhouette-image"
          />
          <button class="select-ideal-btn-overlay" @click="onSelectIdealType">
            选择理想型
          </button>
        </div>
      </div>
      <div class="ideal-footer"></div>
    </div>
    <div v-else class="ideal-filter-results">
      <div class="filter-conditions-bar">
        <div class="filter-conditions">
          <span class="condition-tag location">📍{{ idealTypeLocation }}</span>
          <span class="condition-tag age">{{ idealTypeAgeRange }}</span>
          <span v-for="tag in idealTypeTags" :key="tag" class="condition-tag">{{ tag }}</span>
        </div>
        <button class="reselect-btn" @click="hasSelectedIdealType = false; onSelectIdealType()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          修改
        </button>
      </div>
      <div class="ideal-results-list">
        <div
          v-for="(user, index) in filteredUsers"
          :key="index"
          class="ideal-result-card"
          @click="viewUserDetail(user)"
        >
          <div class="result-card-header">
            <div class="avatar-wrapper">
              <img :src="user.avatar" class="result-avatar" :alt="user.nickname" />
              <div class="avatar-overlay"></div>
            </div>
            <div class="result-user-info">
              <div class="result-name-line">
                <span class="result-name">{{ user.nickname }}</span>
                <span class="result-age">{{ user.age }}岁</span>
                <span class="result-edu">{{ user.education }}</span>
              </div>
              <div class="result-school">{{ user.school }} · {{ user.income || user.job }}</div>
            </div>
          </div>
          <div class="result-tags">
            <span v-for="tag in user.matchTags" :key="tag" class="result-tag">{{ tag }}</span>
          </div>
          <div class="result-footer">
            <span class="result-desc">{{ user.description }}</span>
            <span class="unlock-text" @click.stop="$emit('openCoinRecharge')">解锁ta ></span>
          </div>
        </div>
      </div>
      <div class="unlock-all-section">
        <button class="unlock-all-btn" @click="$emit('openCoinRecharge')">
          解锁全部
          <span class="discount-badge">优惠10%</span>
        </button>
      </div>
    </div>

    <IdealTypeFilterModal
      v-model="showIdealTypeModal"
      @confirm="handleIdealTypeConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'
import { generateFilteredUsers, users } from './data'
import type { FilteredUser } from './types'
import IdealTypeFilterModal from '@/components/IdealTypeFilterModal.vue'

const router = useRouter()
const { showToast } = useToast()

defineEmits<{
  (e: 'openCoinRecharge'): void
}>()

const hasSelectedIdealType = ref(false)
const idealTypeTags = ref<string[]>([])
const idealTypeLocation = ref('广州')
const idealTypeAgeRange = ref('22岁-27岁')
const filteredUsers = ref<FilteredUser[]>([])
const showIdealTypeModal = ref(false)

const onSelectIdealType = () => {
  showIdealTypeModal.value = true
}

const handleIdealTypeConfirm = (tags: string[], location: string, age: string) => {
  idealTypeTags.value = tags
  idealTypeLocation.value = location
  idealTypeAgeRange.value = age
  filteredUsers.value = generateFilteredUsers(tags, location, age)
  hasSelectedIdealType.value = true
  showToast(`已为您找到 ${filteredUsers.value.length} 位符合条件的人选`)
}

const viewUserDetail = (user: FilteredUser) => {
  const fullUser = users.find(u => u.nickname === user.nickname)
  if (fullUser) {
    // 理想型页面进入的用户主页显示"悄悄话+喜欢"按钮
    // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
    sessionStorage.removeItem(`match_user_${fullUser.id}`)
    router.push(`/user/${fullUser.id}?source=ideal`)
  } else {
    showToast(`查看 ${user.nickname} 的详情`)
  }
}
</script>

<style scoped>
.ideal-type-section {
  width: 100%;
  height: calc(100vh - 120px);
  background: linear-gradient(180deg, #8b4557 0%, #6b3545 100%);
  position: relative;
  overflow: hidden;
}

.ideal-type-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  padding: 40px 20px 120px;
}

.floating-tags {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  pointer-events: none;
}

.float-tag {
  position: absolute;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.tag-1 { top: 25%; right: 15%; transform: rotate(15deg); }
.tag-2 { top: 38%; right: 8%; transform: rotate(10deg); }
.tag-3 { top: 52%; right: 5%; transform: rotate(8deg); }
.tag-4 { bottom: 30%; left: 8%; transform: rotate(-15deg); }
.tag-5 { bottom: 22%; left: 18%; transform: rotate(-10deg); }

.ideal-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  z-index: 10;
}

.ideal-subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  letter-spacing: 4px;
  margin-bottom: 16px;
}

.ideal-title {
  font-size: 22px;
  font-weight: 600;
  color: white;
  line-height: 1.5;
  margin-bottom: 40px;
}

.silhouette-container {
  position: relative;
  width: 260px;
  height: 320px;
  border-radius: 130px 130px 20px 20px;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.2);
}

.silhouette-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  filter: brightness(0.2) contrast(1.4);
  opacity: 0.85;
  transform: scaleX(-1);
}

.ideal-footer {
  padding: 20px 0;
  z-index: 10;
}

.select-ideal-btn-overlay {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 32px);
  background: rgba(255, 228, 220, 0.95);
  color: #8b4557;
  font-size: 15px;
  font-weight: 600;
  padding: 14px 24px;
  border-radius: 24px;
  border: none;
  cursor: pointer;
  z-index: 20;
  backdrop-filter: blur(4px);
}

.select-ideal-btn-overlay:active {
  transform: translateX(-50%) scale(0.98);
  opacity: 0.9;
}

.ideal-filter-results {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 16px;
  max-height: calc(100vh - 140px);
  overflow-y: auto;
  scrollbar-width: none;
  background: white;
  height: calc(100vh - 120px);
}

.ideal-filter-results::-webkit-scrollbar {
  display: none;
}

.filter-conditions-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding: 12px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.filter-conditions {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.condition-tag {
  padding: 6px 12px;
  background: #fff5f2;
  border: 1px solid #ffd9c9;
  border-radius: 16px;
  font-size: 13px;
  color: #8b4557;
}

.condition-tag.location {
  background: #e8f5e9;
  border-color: #a5d6a7;
  color: #2e7d32;
}

.condition-tag.age {
  background: #fff3e0;
  border-color: #ffcc80;
  color: #ef6c00;
}

.reselect-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  background: #f5f5f5;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  white-space: nowrap;
}

.reselect-btn:active {
  background: #e0e0e0;
}

.ideal-results-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 80px;
}

.ideal-result-card {
  background: white;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  cursor: pointer;
}

.ideal-result-card:active {
  transform: scale(0.98);
}

.result-card-header {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.avatar-wrapper {
  position: relative;
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
}

.result-avatar {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  object-fit: cover;
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 12px;
}

.result-user-info {
  flex: 1;
  min-width: 0;
}

.result-name-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.result-name {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.result-age {
  font-size: 14px;
  color: #666;
}

.result-edu {
  font-size: 12px;
  color: #8b4557;
  background: #fff5f2;
  padding: 2px 8px;
  border-radius: 10px;
}

.result-school {
  font-size: 14px;
  color: #888;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.result-tag {
  padding: 8px 16px;
  background: #f8f9fa;
  border-radius: 18px;
  font-size: 13px;
  color: #333;
  border: 1px solid #f0f0f0;
}

.result-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.result-desc {
  font-size: 13px;
  color: #999;
}

.unlock-text {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.unlock-all-section {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  padding: 0 16px;
  z-index: 100;
}

.unlock-all-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #3d1f2b 0%, #5a2d3d 100%);
  color: white;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 28px;
  cursor: pointer;
  position: relative;
  box-shadow: 0 4px 16px rgba(61, 31, 43, 0.3);
}

.unlock-all-btn:active {
  transform: scale(0.98);
}

.discount-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: linear-gradient(135deg, #ff9800 0%, #ff6b35 100%);
  color: white;
  font-size: 12px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
}
</style>

<template>
  <div class="ideal-type-history-page">
    <!-- 顶部标题栏 -->
    <div class="page-header">
      <div class="header-left">
        <v-btn
          variant="text"
          icon="mdi-arrow-left"
          @click="router.push('/home?subMenu=ideal')"
          size="large"
          color="#fff"
        ></v-btn>
      </div>
      <div class="header-center">
        <div class="tabs">
          <span class="tab active">推荐记录</span>
          <span class="tab" @click="router.push('/unlocked-history')">历史解锁</span>
        </div>
      </div>
      <div class="header-right" style="width: 48px;"></div>
    </div>

    <!-- 内容区域 -->
    <div class="content">
      <!-- 推荐记录列表 -->
      <div class="recommend-list">
        <div
          v-for="(item, index) in recommendList"
          :key="index"
          class="recommend-card"
        >
          <div class="card-content">
            <!-- 用户头像（高斯模糊） -->
            <div class="user-avatar-wrapper">
              <v-img
                :src="item.avatar"
                class="user-avatar"
                cover
              >
                <template v-slot:placeholder>
                  <div class="d-flex align-center justify-center fill-height">
                    <v-icon size="40" color="grey-lighten-2">mdi-account</v-icon>
                  </div>
                </template>
              </v-img>
              <!-- 模糊遮罩层 -->
              <div class="blur-overlay"></div>
            </div>

            <!-- 用户信息 -->
            <div class="user-info">
              <div class="user-main-info">{{ item.city }} · {{ item.age }}岁 · {{ item.degree }}</div>
              <div class="user-sub-info">{{ item.school }} · 年薪{{ item.salary }}</div>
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
            <div class="unlock-btn" @click="unlockUser(item)">
              解锁ta <v-icon size="14">mdi-chevron-right</v-icon>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 充值弹窗 -->
  <RechargeModal
    v-model="showRechargeModal"
    :target-user="selectedUser"
    @recharge="handleRecharge"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import RechargeModal from '@/components/RechargeModal.vue'

const router = useRouter()

// 弹窗显示状态
const showRechargeModal = ref(false)
const selectedUser = ref<any>(null)

// 解锁用户
const unlockUser = (item: any) => {
  console.log('解锁用户:', item)
  selectedUser.value = item
  showRechargeModal.value = true
}

// 处理充值
const handleRecharge = () => {
  console.log('执行充值')
  // 这里可以添加实际的充值逻辑
  showRechargeModal.value = false
}

// 推荐记录数据
const recommendList = ref([
  {
    id: 1,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    city: '上海',
    age: 29,
    degree: '硕士',
    school: '南开大学',
    salary: '20w+',
    tags: ['身高165+', '985/211', '感情观相合', '兴趣相似', '硕博学历'],
    description: '听你所说，懂你所想'
  },
  {
    id: 2,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    city: '上海',
    age: 28,
    degree: '硕士',
    school: '上海大学',
    salary: '30w+',
    tags: ['985/211', '感情观相合', '兴趣相似', '收入可观', '硕博学历'],
    description: '双商爆表，学霸人设从没崩过'
  },
  {
    id: 3,
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop&crop=face',
    city: '上海',
    age: 30,
    degree: '硕士',
    school: '上海交通大学',
    salary: '30w+',
    tags: ['985/211', '感情观相合', '兴趣相似', '收入可观', '硕博学历'],
    description: '一拍即合的灵魂伴侣'
  }
])
</script>

<style scoped>
.ideal-type-history-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f4f0 0%, #f5ede6 100%);
}

/* 顶部标题栏 */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 4px;
  background: linear-gradient(135deg, #5d4037 0%, #4e342e 100%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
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
}

/* 推荐记录列表 */
.recommend-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 推荐卡片 */
.recommend-card {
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

.blur-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  backdrop-filter: blur(6px);
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
}

/* 用户信息 */
.user-info {
  flex: 1;
  min-width: 0;
}

.user-main-info {
  font-size: 16px;
  font-weight: 600;
  color: #5d4037;
  margin-bottom: 4px;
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

.unlock-btn {
  display: flex;
  align-items: center;
  gap: 2px;
  color: #5d4037;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
</style>
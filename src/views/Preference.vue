<template>
  <div class="preference-view">
    <!-- 顶部导航 -->
    <div class="header">
      <div class="back-btn" @click="goBack">
        <v-icon size="24">mdi-chevron-left</v-icon>
      </div>
      <div class="title">偏好设置</div>
      <div class="save-btn" @click="saveSettings">保存</div>
    </div>

    <!-- 标签切换 -->
    <div class="tab-bar">
      <div
        class="tab-item"
        :class="{ active: activeTab === 'basic' }"
        @click="activeTab = 'basic'"
      >
        基础筛选
      </div>
      <div
        class="tab-item vip-tab"
        :class="{ active: activeTab === 'advanced' }"
        @click="activeTab = 'advanced'"
      >
        高级筛选
      </div>
    </div>

    <!-- 基础筛选内容 -->
    <div v-if="activeTab === 'basic'" class="tab-content">
      <!-- 对方所在城市 -->
      <div class="filter-section">
        <div class="section-header">
          <span class="section-title">对方所在城市</span>
        </div>
        <div class="city-selector">
          <div class="city-tag active">
            <v-icon size="16" color="#8b4557">mdi-map-marker</v-icon>
            <span>{{ selectedCity }}</span>
          </div>
          <div class="add-city-btn" @click="addCity">
            <v-icon size="20" color="#999">mdi-plus</v-icon>
          </div>
        </div>
        <div class="nearby-option">
          <span class="option-text">嘉宾不足时，允许推荐周边城市</span>
          <v-switch
            v-model="settings.allowNearby"
            color="#10b981"
            hide-details
            density="compact"
          />
        </div>
      </div>

      <!-- 对方认证状态 -->
      <div class="filter-section">
        <div class="section-header">
          <span class="section-title">对方认证状态</span>
        </div>
        <div class="verify-options">
          <div
            v-for="option in verifyOptions"
            :key="option.value"
            class="verify-card"
            :class="{ active: selectedVerifies.includes(option.value) }"
            @click="toggleVerify(option.value)"
          >
            <div class="verify-icon">
              <v-icon size="24" :color="option.color">{{ option.icon }}</v-icon>
            </div>
            <span class="verify-label">{{ option.label }}</span>
          </div>
        </div>
      </div>

      <!-- 对方年龄 -->
      <div class="filter-section">
        <div class="section-header">
          <span class="section-title">对方年龄</span>
          <span class="range-value">{{ ageRange[0] }} - {{ ageRange[1] }}</span>
        </div>
        <div class="slider-container">
          <v-range-slider
            v-model="ageRange"
            :min="18"
            :max="60"
            :step="1"
            color="#10b981"
            track-color="#e5e5e5"
            thumb-color="#fff"
            thumb-size="20"
            hide-details
          />
        </div>
        <p class="section-tip">优先为你推荐符合该年龄范围的嘉宾</p>
      </div>

    </div>

    <!-- 高级筛选内容 -->
    <div v-else class="tab-content">
      <!-- VIP 推广卡片 -->
      <div class="vip-promo">
        <div class="promo-mascot">
          <span>🌱</span>
        </div>
        <div class="promo-content">
          <p>开启高级筛选，只看想要的人</p>
        </div>
      </div>

      <!-- 对方身高 -->
      <div class="filter-section">
        <div class="section-header">
          <span class="section-title">对方身高</span>
          <span class="range-value">{{ heightRange[0] }} - {{ heightRange[1] }}</span>
        </div>
        <div class="slider-container">
          <v-range-slider
            v-model="heightRange"
            :min="140"
            :max="200"
            :step="1"
            color="#10b981"
            track-color="#e5e5e5"
            thumb-color="#fff"
            thumb-size="20"
            hide-details
          />
        </div>
      </div>

      <!-- 对方学历 -->
      <div class="filter-section">
        <div class="section-header">
          <span class="section-title">对方学历</span>
        </div>
        <div class="edu-options">
          <div
            v-for="edu in eduOptions"
            :key="edu"
            class="edu-tag"
            :class="{ active: selectedEdu === edu }"
            @click="selectedEdu = edu"
          >
            {{ edu }}
          </div>
        </div>
      </div>

      <!-- 对方家乡 -->
      <div class="filter-section">
        <div class="section-header">
          <span class="section-title">对方家乡</span>
        </div>
        <div class="hometown-options">
          <div
            v-for="option in hometownOptions"
            :key="option"
            class="hometown-tag"
            :class="{ active: selectedHometown === option }"
            @click="selectedHometown = option"
          >
            {{ option }}
          </div>
        </div>
      </div>

      <!-- 谁可以看见我 -->
      <div class="filter-section">
        <div class="section-header">
          <span class="section-title">谁可以看见我</span>
        </div>
        <div class="visibility-options">
          <div
            v-for="option in visibilityOptions"
            :key="option.value"
            class="visibility-item"
          >
            <span class="visibility-label">{{ option.label }}</span>
            <v-switch
              v-model="settings[option.value]"
              color="#10b981"
              hide-details
              density="compact"
            />
          </div>
        </div>
      </div>

      <!-- 开启 VIP 按钮 -->
      <div class="vip-action-section">
        <button class="vip-btn" @click="openVIP">
          即刻开启高级筛选
        </button>
      </div>
    </div>

    <!-- VIP会员弹窗 -->
    <VipMembershipModal
      v-model="showVipModal"
      @confirm="handleVipConfirm"
    />

    <!-- 城市选择弹窗 -->
    <CitySelector
      v-model="showCitySelector"
      :default-province="selectedProvince"
      :default-city="selectedCity"
      @confirm="onCityConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'
import VipMembershipModal from '@/components/VipMembershipModal.vue'
import CitySelector from '@/components/CitySelector.vue'

const router = useRouter()
const { showToast } = useToast()

// VIP 弹窗控制
const showVipModal = ref(false)

const handleVipConfirm = (packageId: number) => {
  const packageNames: Record<number, string> = {
    1: '连续包年',
    2: '连续包季',
    3: '连续包月',
  }
  showToast(`成功开通${packageNames[packageId]}会员！`)
}

// 标签切换
const activeTab = ref('basic')

// 城市选择
const selectedCity = ref('上海')
const selectedProvince = ref('上海')
const showCitySelector = ref(false)
const settings = reactive({
  allowNearby: true,
  showToActive: false,
  showToLiked: false,
  showToLikedOnly: false,
})

// 认证选项
const verifyOptions = [
  { label: '头像认证', value: 'avatar', icon: 'mdi-account-check', color: '#f59e0b' },
  { label: '实名认证', value: 'realname', icon: 'mdi-card-account-details', color: '#3b82f6' },
  { label: '学历认证', value: 'education', icon: 'mdi-school', color: '#10b981' },
]
const selectedVerifies = ref<string[]>([])

function toggleVerify(value: string) {
  const index = selectedVerifies.value.indexOf(value)
  if (index > -1) {
    selectedVerifies.value.splice(index, 1)
  } else {
    selectedVerifies.value.push(value)
  }
}

// 年龄范围
const ageRange = ref([27, 35])

// 身高范围
const heightRange = ref([140, 175])

// 学历选项
const eduOptions = ['专科', '本科', '硕博']
const selectedEdu = ref('本科')

// 家乡选项
const hometownOptions = ['优先同省老乡', '优先当地人']
const selectedHometown = ref('优先同省老乡')

// 可见性选项
const visibilityOptions = [
  { label: '优先让最近活跃的嘉宾看见我', value: 'showToActive' },
  { label: '优先让我喜欢的嘉宾看见我', value: 'showToLiked' },
  { label: '只让我喜欢的嘉宾看见我', value: 'showToLikedOnly' },
]

// 收入选项
const incomeOptions = ['不限', '5k以下', '5k-10k', '10k-20k', '20k-50k', '50k以上']
const selectedIncome = ref('不限')

// 房产选项
const houseOptions = ['不限', '已购房', '未购房']
const selectedHouse = ref('不限')

// 车辆选项
const carOptions = ['不限', '已购车', '未购车']
const selectedCar = ref('不限')

function goBack() {
  router.back()
}

function addCity() {
  showCitySelector.value = true
}

// 城市选择确认
function onCityConfirm(data: { province: string; city: string }) {
  selectedProvince.value = data.province
  selectedCity.value = data.city
}

function saveSettings() {
  // 保存设置逻辑
  console.log('保存设置')
}

function openVIP() {
  showVipModal.value = true
}
</script>

<style scoped lang="scss">
.preference-view {
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 30px;
}

// 顶部导航
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;

  .back-btn {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #333;
  }

  .title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }

  .save-btn {
    padding: 8px 20px;
    background: #10b981;
    color: white;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: opacity 0.2s;

    &:active {
      opacity: 0.8;
    }
  }
}

// 标签栏
.tab-bar {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;

  .tab-item {
    font-size: 16px;
    color: #999;
    cursor: pointer;
    position: relative;
    padding-bottom: 8px;
    transition: color 0.3s;

    &.active {
      color: #10b981;
      font-weight: 600;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 24px;
        height: 3px;
        background: #10b981;
        border-radius: 2px;
      }
    }
  }

  .vip-tab {
    display: flex;
    align-items: center;
    gap: 6px;

    &.active {
      color: #f59e0b;

      &::after {
        background: #f59e0b;
      }
    }
  }

  .vip-badge {
    background: linear-gradient(135deg, #f59e0b, #d97706);
    color: white;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 10px;
  }
}

// 标签内容
.tab-content {
  padding: 12px 16px;
}

// 筛选区块
.filter-section {
  background: #fff;
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 12px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;

  .section-title {
    font-size: 15px;
    font-weight: 600;
    color: #333;
  }

  .range-value {
    font-size: 14px;
    font-weight: 500;
    color: #333;
  }
}

.section-tip {
  font-size: 13px;
  color: #999;
  margin-top: 8px;
}

// 城市选择
.city-selector {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;

  .city-tag {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 12px 20px;
    border: 1.5px solid #e5e5e5;
    border-radius: 24px;
    font-size: 15px;
    color: #333;

    &.active {
      border-color: #8b4557;
      background: #faf5f5;
    }
  }

  .add-city-btn {
    width: 46px;
    height: 46px;
    border: 1.5px solid #e5e5e5;
    border-radius: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
}

.nearby-option {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .option-text {
    font-size: 14px;
    color: #666;
  }
}

// 认证选项
.verify-options {
  display: flex;
  gap: 12px;

  .verify-card {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 16px 12px;
    border: 1.5px solid #e5e5e5;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.2s;

    &.active {
      border-color: #10b981;
      background: #f0fdf4;
    }

    .verify-icon {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #f5f5f5;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .verify-label {
      font-size: 13px;
      color: #666;
    }
  }
}

// 滑块
.slider-container {
  padding: 0 8px;

  :deep(.v-slider-track__fill) {
    background: #10b981 !important;
  }

  :deep(.v-slider-thumb__surface) {
    border: 2px solid #10b981 !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15) !important;
  }
}

// VIP 推广
.vip-promo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0;

  .promo-mascot {
    font-size: 40px;
  }

  .promo-content {
    flex: 1;
    background: linear-gradient(135deg, #d1fae5, #a7f3d0);
    padding: 12px 16px;
    border-radius: 20px;

    p {
      font-size: 14px;
      color: #065f46;
      margin: 0;
    }
  }
}

// 学历选项
.edu-options {
  display: flex;
  gap: 12px;

  .edu-tag {
    flex: 1;
    padding: 14px 20px;
    border: 1.5px solid #e5e5e5;
    border-radius: 24px;
    text-align: center;
    font-size: 15px;
    color: #333;
    cursor: pointer;
    transition: all 0.2s;

    &.active {
      border-color: #10b981;
      color: #10b981;
      background: #f0fdf4;
    }
  }
}

// 对方家乡选项 - 图片风格：灰白简洁
.hometown-options {
  display: flex;
  gap: 12px;

  .hometown-tag {
    flex: 1;
    padding: 12px 16px;
    border: 1px solid #e8e8e8;
    border-radius: 20px;
    text-align: center;
    font-size: 14px;
    color: #666;
    background: #f8f8f8;
    cursor: pointer;
    transition: all 0.2s;

    &.active {
      border-color: #333;
      color: #333;
      background: #fff;
      font-weight: 500;
    }
  }
}

// 可见性选项 - 图片风格：简洁列表
.visibility-options {
  .visibility-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 0;

    &:first-child {
      padding-top: 0;
    }

    &:last-child {
      padding-bottom: 0;
    }

    .visibility-label {
      font-size: 14px;
      color: #333;
    }

    // 调整 switch 样式
    :deep(.v-switch) {
      .v-switch__track {
        background: #e0e0e0;
        opacity: 1;
      }

      .v-selection-control--dirty .v-switch__track {
        background: #10b981;
      }
    }
  }
}

// 收入、房产、车辆选项
.income-options,
.house-options,
.car-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  .income-tag,
  .house-tag,
  .car-tag {
    padding: 10px 16px;
    border: 1.5px solid #e5e5e5;
    border-radius: 20px;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;

    &.active {
      border-color: #10b981;
      color: #10b981;
      background: #f0fdf4;
    }
  }
}

// VIP 按钮 - 图片风格：圆角胶囊按钮
.vip-action-section {
  padding: 24px 0 8px;

  .vip-btn {
    width: 100%;
    padding: 14px 16px;
    background: #1a1a2e;
    color: white;
    border: none;
    border-radius: 24px;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: opacity 0.2s;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>

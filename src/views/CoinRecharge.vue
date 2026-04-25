<template>
  <div class="coin-recharge-page">
    <!-- 顶部导航 -->
    <div class="header">
      <div class="back-btn" @click="goBack">
        <v-icon icon="mdi-chevron-left" size="28" color="#333"></v-icon>
      </div>
      <div class="page-title">成家币</div>
      <div class="help-btn" @click="showHelp">
        <v-icon icon="mdi-help-circle-outline" size="24" color="#666"></v-icon>
      </div>
    </div>

    <!-- 用户信息区域 -->
    <div class="user-info-section">
      <div class="avatar">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Man&backgroundColor=b6e3f4" alt="用户头像" />
      </div>
      <div class="user-details">
        <div class="user-name">成家币余额</div>
        <div class="coin-balance">{{ coinBalance }} <span class="unit">币</span></div>
      </div>
      <div class="view-details-btn" @click="goToCoinDetail">
        <span>查看明细</span>
        <v-icon icon="mdi-chevron-right" size="16" color="#666"></v-icon>
      </div>
    </div>

    <!-- 充值套餐 -->
    <div class="packages-section">
      <div class="packages-scroll">
        <div 
          v-for="(pkg, index) in packages" 
          :key="index"
          class="package-card"
          :class="{ active: selectedPackage === index }"
          @click="selectedPackage = index"
        >
          <div v-if="pkg.tag" class="package-tag">{{ pkg.tag }}</div>
          <div class="package-amount">{{ pkg.amount }}</div>
          <div class="package-price">
            <span class="price-unit">¥</span>{{ pkg.price }}
          </div>
          <div v-if="pkg.discount" class="package-discount">{{ pkg.discount }}</div>
          <div v-if="pkg.benefit" class="package-benefit">{{ pkg.benefit }}</div>
        </div>
      </div>
    </div>

    <!-- 成家币用途 -->
    <div class="uses-section">
      <div class="section-title">成家币8大用途</div>
      <div class="uses-grid">
        <div 
          v-for="(use, index) in coinUses" 
          :key="index"
          class="use-item"
          @click="showUseDetail(use)"
        >
          <div class="use-icon" :style="{ backgroundColor: use.color }">
            <v-icon icon="mdi-chat" size="24" color="white"></v-icon>
          </div>
          <div class="use-name">{{ use.name }}</div>
        </div>
      </div>
    </div>

    <!-- 充值按钮 -->
    <div class="recharge-button-section">
      <button class="recharge-btn" @click="confirmRecharge">
        立即充值
      </button>
    </div>

    <!-- 协议说明 -->
    <div class="agreement-section">
      <label class="checkbox-label">
        <input type="checkbox" v-model="agreementChecked" />
        <span class="checkbox-text">同意《成家币充值服务协议》</span>
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()

// 成家币余额
const coinBalance = ref(4)

// 选中的套餐索引
const selectedPackage = ref(1)

// 协议是否同意
const agreementChecked = ref(false)

// 充值套餐数据
const packages = [
  {
    amount: '1000',
    price: 99,
    tag: '尝新首选',
    benefit: '=10枚悄悄话',
    discount: null
  },
  {
    amount: '3000',
    price: 268,
    tag: '最多人选',
    benefit: null,
    discount: '8.9折'
  },
  {
    amount: '6000',
    price: 428,
    tag: '节省最多',
    benefit: null,
    discount: '7.1折'
  },
  {
    amount: '10000',
    price: 699,
    tag: '尊享优惠',
    benefit: null,
    discount: '7.0折'
  }
]

// 成家币用途
const coinUses = [
  { name: '送悄悄话', color: '#667eea' },
  { name: '揭秘喜欢', color: '#ff7f50' },
  { name: '解锁访客', color: '#f06292' },
  { name: '提升曝光', color: '#ffd700' },
  { name: '解锁精选', color: '#e91e63' },
  { name: '更多推荐嘉宾', color: '#4caf50' },
  { name: '匿名解锁', color: '#2196f3' },
  { name: '限定活动', color: '#ff9800' }
]

// 返回
const goBack = () => {
  router.back()
}

// 显示帮助
const showHelp = () => {
  showHelpModal.value = true
}

// 跳转到成家币明细
const goToCoinDetail = () => {
  router.push('/coin-detail')
}

// 显示用途详情
const showUseDetail = (use: any) => {
  showToast(`成家币用途：${use.name}`)
}

// 确认充值
const confirmRecharge = () => {
  if (!agreementChecked.value) {
    showToast('请先同意《成家币充值服务协议》')
    return
  }

  const selectedPkg = packages[selectedPackage.value]
  showToast(`确认充值${selectedPkg.amount}成家币，金额¥${selectedPkg.price}`)
  // TODO: 调用充值接口
}

onMounted(() => {
  // 页面加载时获取用户成家币余额
  // TODO: 调用接口获取余额
})
</script>

<style scoped lang="scss">
.coin-recharge-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20px;
}

// 顶部导航
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn,
.help-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  flex: 1;
  text-align: center;
}

// 用户信息区域
.user-info-section {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  padding: 20px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  background: white;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 14px;
  color: #333;
  margin-bottom: 4px;
}

.coin-balance {
  font-size: 32px;
  font-weight: 600;
  color: #ff6b6b;
  
  .unit {
    font-size: 16px;
    color: #666;
    font-weight: 400;
  }
}

.view-details-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #f5f5f5;
  }
}

// 充值套餐
.packages-section {
  padding: 20px 16px;
  background: white;
  margin: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.packages-scroll {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 10px;
}

.package-card {
  min-width: 140px;
  padding: 16px;
  background: white;
  border: 2px solid #f0f0f0;
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-2px);
  }

  &.active {
    border-color: #ff6b6b;
    box-shadow: 0 4px 12px rgba(255, 107, 107, 0.2);
  }
}

.package-tag {
  display: inline-block;
  background: #ffd93d;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 8px;
}

.package-amount {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.package-price {
  font-size: 18px;
  color: #333;
  margin-bottom: 4px;
  
  .price-unit {
    font-size: 14px;
    color: #666;
  }
}

.package-discount {
  font-size: 12px;
  color: #ff6b6b;
  font-weight: 600;
}

.package-benefit {
  font-size: 12px;
  color: #666;
}

// 成家币用途
.uses-section {
  padding: 20px 16px;
  background: white;
  margin: 0 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.uses-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.use-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
}

.use-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.use-name {
  font-size: 12px;
  color: #333;
  text-align: center;
}

// 充值按钮
.recharge-button-section {
  padding: 20px 16px;
  background: white;
  margin: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.recharge-btn {
  width: 100%;
  background: #333;
  color: white;
  padding: 16px;
  border: none;
  border-radius: 28px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #555;
  }
}

// 协议说明
.agreement-section {
  padding: 0 16px;
  margin: 16px;
  text-align: center;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 13px;
  color: #666;
}

.checkbox-text {
  text-decoration: underline;
}
</style>

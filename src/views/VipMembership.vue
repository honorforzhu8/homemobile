<template>
  <div class="vip-page">
    <!-- 顶部导航 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#333" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1 class="page-title">成家立业会员</h1>
      <div class="placeholder"></div>
    </div>

    <!-- 头部区域 -->
    <div class="vip-header">
      <div class="avatar-stack">
        <div class="avatar-item" v-for="(avatar, index) in avatars" :key="index">
          <img :src="avatar" alt="用户头像" />
        </div>
        <div class="refresh-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" stroke-width="2">
            <path d="M23 4v6h-6M1 20v-6h6"/>
            <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
          </svg>
        </div>
      </div>
      <h2 class="vip-title">{{ pageTitle.title }}</h2>
      <p class="vip-subtitle">{{ pageTitle.subtitle }}</p>
    </div>

    <!-- 会员套餐 -->
    <div class="packages-section">
      <div class="packages-scroll">
        <div 
          v-for="pkg in vipPackages" 
          :key="pkg.id"
          class="package-card"
          :class="{ active: selectedPackage === pkg.id }"
          @click="selectedPackage = pkg.id"
        >
          <div v-if="pkg.tag" class="package-tag">{{ pkg.tag }}</div>
          <div class="package-type">{{ pkg.type }}</div>
          <div class="package-month">
            <span class="month-num">{{ pkg.months }}</span>
            <span class="month-unit">个月</span>
          </div>
          <div class="package-price-month">¥{{ pkg.monthPrice }}/月</div>
          <div class="package-total">¥{{ pkg.totalPrice }}</div>
        </div>
      </div>
    </div>

    <!-- 会员特权 -->
    <div class="privileges-section">
      <div class="section-title">成家立业会员专属特权</div>
      <div class="privileges-list">
        <div class="privilege-item" v-for="(privilege, index) in privileges" :key="index">
          <div class="privilege-icon-circle">
            <v-icon size="18" color="white">{{ privilege.icon }}</v-icon>
          </div>
          <span class="privilege-text">{{ privilege.text }}</span>
        </div>
      </div>
    </div>

    <!-- 支付方式 -->
    <div class="payment-section">
      <div class="payment-left">
        <div class="alipay-icon">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <rect x="2" y="4" width="20" height="16" rx="2" fill="#1677FF"/>
            <text x="12" y="15" text-anchor="middle" fill="white" font-size="10" font-weight="bold">支</text>
          </svg>
        </div>
        <span class="payment-name">支付宝支付</span>
      </div>
      <span class="more-payment">更多支付方式 ></span>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-section">
      <button class="subscribe-btn" @click="handleSubscribe">
        同意协议并开通
      </button>
      <div class="agreement">
        <div class="checkbox" :class="{ checked: agreeToTerms }" @click="agreeToTerms = !agreeToTerms">
          <svg v-if="agreeToTerms" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="white" stroke-width="3">
            <path d="M5 12l5 5L20 7"/>
          </svg>
        </div>
        <span class="agreement-text">
          同意《成家立业会员协议》及《连续订阅会员服务协议》，享{{ getSelectedPackagePrice }}订阅优惠价（原价{{ getOriginalPrice }}），可随时取消自动续费
        </span>
      </div>
    </div>

    <!-- 确认开通弹窗 -->
    <div v-if="showConfirmModal" class="confirm-modal-overlay" @click="showConfirmModal = false">
      <div class="confirm-modal" @click.stop>
        <button class="confirm-close-btn" @click="showConfirmModal = false">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#999" stroke-width="2">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
        <h3 class="confirm-title">确认开通会员</h3>
        <p class="confirm-desc">
          您将开通<span class="highlight">{{ selectedPackageType }}</span>会员，
          支付金额为<span class="highlight">¥{{ selectedPackagePrice }}</span>。
          购买成功后将自动开启自动续费功能。
        </p>
        <div class="confirm-actions">
          <button class="confirm-cancel" @click="showConfirmModal = false">
            取消
          </button>
          <button class="confirm-confirm" @click="confirmSubscribe">
            确认开通
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

// 根据来源页面显示不同的标题
const pageTitle = computed(() => {
  const from = route.query.from as string
  const count = route.query.count as string

  switch (from) {
    case 'likesMe':
      return {
        title: '查看谁喜欢我',
        subtitle: '解锁喜欢你的人，主动出击'
      }
    case 'recentViewers':
      return {
        title: '查看访客',
        subtitle: '揭秘是谁看过你'
      }
    default:
      return {
        title: '回看3天推荐嘉宾',
        subtitle: '点错了也能找回'
      }
  }
})

const avatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
]

const vipPackages = [
  { id: 1, type: '连续包年', months: 12, monthPrice: 47.3, totalPrice: 568, tag: '专属2.4折' },
  { id: 2, type: '连续包季', months: 3, monthPrice: 106, totalPrice: 318, tag: '专属5.4折' },
  { id: 3, type: '连续包月', months: 1, monthPrice: 198, totalPrice: 198, tag: '尝新首选' },
]

const selectedPackage = ref(1)
const agreeToTerms = ref(false)
const showConfirmModal = ref(false)
const isPaying = ref(false)

// 计算属性：获取选中套餐价格
const getSelectedPackagePrice = computed(() => {
  const pkg = vipPackages.find(p => p.id === selectedPackage.value)
  return pkg?.totalPrice || 0
})

const getOriginalPrice = computed(() => {
  const originalPrices = {
    1: 688, // 年卡原价
    2: 418, // 季卡原价
    3: 268, // 月卡原价
  }
  return originalPrices[selectedPackage.value] || 0
})

const privileges = [
  { text: '查看谁喜欢我', icon: 'mdi-heart' },
  { text: '查看访客', icon: 'mdi-eye' },
  { text: '每天1个小纸条', icon: 'mdi-note-text' },
  { text: '每天多看10位嘉宾', icon: 'mdi-star' },
  { text: '高级筛选', icon: 'mdi-tune' },
  { text: '优先推荐', icon: 'mdi-lightning-bolt' },
  { text: '隐私保护', icon: 'mdi-lock' },
  { text: '回看', icon: 'mdi-refresh' },
]

const goBack = () => {
  router.back()
}

const goToCoinRecharge = () => {
  showToast('成家币功能已下线')
}

const handleSubscribe = () => {
  if (!agreeToTerms.value) {
    showToast('请先同意服务协议')
    return
  }
  showConfirmModal.value = true
}

const confirmSubscribe = async () => {
  if (isPaying.value) return
  
  const pkg = vipPackages.find(p => p.id === selectedPackage.value)
  if (!pkg) return

  isPaying.value = true

  try {
    // 显示支付处理中
    showToast('正在跳转支付宝...')
    
    // TODO: 调用真实的支付宝支付API
    // const payResult = await alipayService.createOrder({
    //   packageId: pkg.id,
    //   amount: pkg.totalPrice,
    //   type: pkg.type
    // })
    
    // 模拟支付宝支付跳转
    // 实际项目中这里会跳转到支付宝H5支付页面
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // 模拟支付成功
    showToast(`成功开通${pkg.type}会员！`)
    showConfirmModal.value = false
    
    // TODO: 更新用户会员状态
    // await userService.updateVipStatus(pkg.id)
    
  } catch (error) {
    showToast('支付失败，请重试')
    console.error('支付错误:', error)
  } finally {
    isPaying.value = false
  }
}
</script>

<style scoped>
.vip-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #e8f5e9 0%, #f5f5f5 30%, #ffffff 100%);
  padding-bottom: 24px;
}

/* 顶部导航 */
.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: transparent;
}

.back-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.placeholder {
  width: 40px;
}

/* 头部区域 */
.vip-header {
  text-align: center;
  padding: 20px 16px;
}

.avatar-stack {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
}

.avatar-item {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-left: -20px;
}

.avatar-item:first-child {
  margin-left: 0;
}

.avatar-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.refresh-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4CAF50 0%, #81C784 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: -16px;
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

.vip-title {
  font-size: 22px;
  font-weight: 700;
  color: #333;
  margin: 0 0 8px;
}

.vip-subtitle {
  font-size: 15px;
  color: #666;
  margin: 0;
}

/* 会员套餐 */
.packages-section {
  padding: 0 16px 24px;
}

.packages-scroll {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 14px 4px 8px;
  scrollbar-width: none;
}

.packages-scroll::-webkit-scrollbar {
  display: none;
}

.package-card {
  flex: 1;
  min-width: 110px;
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 16px;
  padding: 16px 12px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.package-card.active {
  border-color: #ff8c42;
  background: linear-gradient(180deg, #fff8f0 0%, #ffffff 100%);
  box-shadow: 0 4px 16px rgba(255, 140, 66, 0.15);
}

.package-tag {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #ffb74d 0%, #ff8c42 100%);
  color: white;
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 10px;
  white-space: nowrap;
  font-weight: 500;
  box-shadow: 0 2px 6px rgba(255, 140, 66, 0.3);
  z-index: 1;
}

.package-type {
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
  margin-top: 8px;
}

.package-month {
  margin-bottom: 4px;
}

.month-num {
  font-size: 36px;
  font-weight: 700;
  color: #333;
}

.month-unit {
  font-size: 14px;
  color: #666;
  margin-left: 2px;
}

.package-price-month {
  font-size: 14px;
  color: #ff8c42;
  font-weight: 500;
  margin-bottom: 4px;
}

.package-total {
  font-size: 13px;
  color: #999;
  text-decoration: line-through;
}

/* 会员特权 */
.privileges-section {
  margin: 0 16px 20px;
  background: white;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 14px;
  color: #999;
  text-align: center;
  margin-bottom: 16px;
  position: relative;
}

.section-title::before,
.section-title::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 60px;
  height: 1px;
  background: #e0e0e0;
}

.section-title::before {
  left: 20px;
}

.section-title::after {
  right: 20px;
}

.privileges-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.privilege-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.privilege-icon-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.privilege-text {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

/* 成家币入口 */
.coins-list {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

/* 支付方式 */
.payment-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 16px 16px;
  padding: 12px 0;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
}

.payment-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.alipay-icon {
  width: 24px;
  height: 24px;
}

.payment-name {
  font-size: 14px;
  color: #333;
}

.more-payment {
  font-size: 13px;
  color: #999;
}

/* 底部区域 */
.bottom-section {
  padding: 0 16px;
}

.subscribe-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%);
  color: white;
  font-size: 16px;
  font-weight: 500;
  border: none;
  border-radius: 28px;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 16px rgba(26, 26, 46, 0.3);
  margin-bottom: 12px;
}

.subscribe-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(26, 26, 46, 0.4);
}

.agreement {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.checkbox {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
  margin-top: 2px;
}

.checkbox.checked {
  background: #4CAF50;
  border-color: #4CAF50;
}

.agreement-text {
  font-size: 12px;
  color: #999;
  line-height: 1.5;
}

/* 确认开通弹窗 */
.confirm-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  animation: fadeIn 0.2s ease;
}

.confirm-modal {
  background: white;
  border-radius: 16px;
  width: 280px;
  padding: 24px 20px;
  text-align: center;
  position: relative;
  animation: scaleIn 0.2s ease;
}

.confirm-close-btn {
  position: absolute;
  top: 12px;
  left: 12px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.confirm-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px 0;
}

.confirm-content {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 24px;
}

.confirm-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #1a1a2e 0%, #4CAF50 100%);
  color: white;
  font-size: 15px;
  font-weight: 500;
  border: none;
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.2s;
}

.confirm-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

.confirm-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scaleIn {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>

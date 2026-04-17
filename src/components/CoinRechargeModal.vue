<template>
  <div v-if="modelValue" class="coin-recharge-modal-overlay" @click="closeModal">
    <div class="coin-recharge-modal" @click.stop>
      <!-- 顶部栏 -->
      <div class="modal-header">
        <button class="close-btn" @click="closeModal">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="#666" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <h3 class="modal-title">充值成家币</h3>
        <span class="help-icon">?</span>
      </div>

      <!-- 消耗和余额 -->
      <div class="coin-info">
        <div class="coin-item">
          <span class="label">本次消耗</span>
          <span class="value">{{ consume }} <span class="coin-icon-small">🪙</span></span>
        </div>
        <div class="coin-item">
          <span class="label">余额</span>
          <span class="value">{{ balance }} <span class="coin-icon-small">🪙</span></span>
        </div>
      </div>

      <!-- 提示信息 -->
      <div v-if="tipText" class="tip-box">
        <img :src="userAvatar || defaultAvatar" class="tip-avatar" alt="用户" />
        <div class="tip-content">
          <p class="tip-text">{{ tipText }}</p>
        </div>
      </div>

      <!-- 充值套餐 -->
      <div class="recharge-packages">
        <div
          v-for="pkg in packages"
          :key="pkg.id"
          class="recharge-card"
          :class="{ active: selectedPackage === pkg.id, hot: pkg.hot }"
          @click="selectPackage(pkg.id)"
        >
          <div v-if="pkg.tag" class="package-tag">{{ pkg.tag }}</div>
          <div class="coin-amount">
            <span class="coin-icon">🪙</span>
            <span class="amount">{{ pkg.coin }}</span>
          </div>
          <div v-if="pkg.gift" class="gift-info">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#ff6b81" stroke-width="1.5">
              <path d="M12 8c-1.5-1.5-3-1-3.5.5s.5 3 2 3.5c1.5.5 3-.5 3.5-2s-.5-3.5-2-3.5c-1.5 0-3 1-3 3"/>
              <path d="M12 12c-1 1-2 2.5-2 4"/>
              <path d="M12 12c1 1 2 2.5 2 4"/>
            </svg>
            <span>x{{ pkg.gift }}</span>
          </div>
          <div v-if="pkg.discount" class="discount-tag">{{ pkg.discount }}</div>
          <div class="price">¥{{ pkg.price }}</div>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="payment-method">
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

      <!-- 立即充值按钮 -->
      <button class="recharge-btn" @click="confirmRecharge">立即充值</button>

      <!-- 服务协议 -->
      <div class="agreement">
        <div class="checkbox" :class="{ checked: agreeToTerms }" @click="agreeToTerms = !agreeToTerms">
          <svg v-if="agreeToTerms" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="white" stroke-width="3">
            <path d="M5 12l5 5L20 7"/>
          </svg>
        </div>
        <span class="agreement-text">同意《成家币充值服务协议》</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Package {
  id: number
  coin: number
  price: number
  tag?: string
  gift?: number
  discount?: string
  hot?: boolean
}

const props = defineProps<{
  modelValue: boolean
  consume?: number
  balance?: number
  tipText?: string
  userAvatar?: string
  packages?: Package[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'confirm': [packageId: number]
}>()

const defaultAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'

const defaultPackages: Package[] = [
  { id: 1, coin: 500, price: 52, tag: '低价特惠' },
  { id: 2, coin: 1000, price: 99, tag: '尝新首选', gift: 10 },
  { id: 3, coin: 3000, price: 268, tag: '最多人选', discount: '8.9折', hot: true },
]

const packages = computed(() => props.packages || defaultPackages)
const selectedPackage = ref(3)
const agreeToTerms = ref(false)

const closeModal = () => {
  emit('update:modelValue', false)
}

const selectPackage = (id: number) => {
  selectedPackage.value = id
}

const confirmRecharge = () => {
  if (!agreeToTerms.value) {
    alert('请先同意服务协议')
    return
  }
  emit('confirm', selectedPackage.value)
  closeModal()
}
</script>

<style scoped>
.coin-recharge-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}

.coin-recharge-modal {
  background: white;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  max-height: 85vh;
  overflow-y: auto;
  padding: 20px;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.close-btn {
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.help-icon {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #999;
}

.coin-info {
  display: flex;
  justify-content: space-around;
  padding: 16px;
  background: #f8f8f8;
  border-radius: 12px;
  margin-bottom: 16px;
}

.coin-item {
  text-align: center;
}

.coin-item .label {
  display: block;
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.coin-item .value {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.coin-icon-small {
  font-size: 14px;
}

.tip-box {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #fff5f5;
  border-radius: 12px;
  margin-bottom: 16px;
}

.tip-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.tip-text {
  font-size: 14px;
  color: #666;
  line-height: 1.4;
}

.recharge-packages {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.recharge-card {
  position: relative;
  border: 2px solid #f0f0f0;
  border-radius: 12px;
  padding: 16px 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.recharge-card.active {
  border-color: #ff6b81;
  background: #fff5f5;
}

.recharge-card.hot::before {
  content: '🔥';
  position: absolute;
  top: -8px;
  right: -8px;
  font-size: 16px;
}

.package-tag {
  position: absolute;
  top: -2px;
  left: 50%;
  transform: translateX(-50%);
  background: #ff6b81;
  color: white;
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 10px;
}

.coin-amount {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-bottom: 4px;
}

.coin-icon {
  font-size: 16px;
}

.amount {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.gift-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 12px;
  color: #ff6b81;
  margin-bottom: 4px;
}

.discount-tag {
  position: absolute;
  bottom: 36px;
  right: 4px;
  background: #ff9500;
  color: white;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 8px;
}

.price {
  font-size: 16px;
  font-weight: 600;
  color: #ff6b81;
}

.payment-method {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: #f8f8f8;
  border-radius: 12px;
  margin-bottom: 20px;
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
  font-size: 12px;
  color: #999;
}

.recharge-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #ff6b81 0%, #ff8f9c 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 16px;
}

.agreement {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.checkbox {
  width: 16px;
  height: 16px;
  border: 2px solid #ddd;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.checkbox.checked {
  background: #ff6b81;
  border-color: #ff6b81;
}

.agreement-text {
  font-size: 12px;
  color: #999;
}
</style>

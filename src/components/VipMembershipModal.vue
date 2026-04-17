<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="modal-overlay" @click.self="closeModal">
        <Transition name="slide-up">
          <div v-if="modelValue" class="modal-content">
            <!-- 顶部标题栏 -->
            <div class="modal-header">
              <div class="close-btn" @click="closeModal">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </div>
              <div class="modal-title">成家会员</div>
              <div class="placeholder"></div>
            </div>

            <!-- 页面内容 -->
            <div class="modal-body">
              <!-- 标题区 -->
              <div class="section-title">
                <h2>自定义嘉宾条件</h2>
                <p>精准找寻理想型</p>
              </div>

              <!-- 套餐选择 -->
              <div class="package-section">
                <div class="package-list">
                  <div
                    v-for="pkg in packages"
                    :key="pkg.id"
                    class="package-card"
                    :class="{ active: selectedPackage === pkg.id }"
                    @click="selectedPackage = pkg.id"
                  >
                    <div v-if="pkg.discountTag" class="discount-tag" :class="pkg.tagClass">
                      {{ pkg.discountTag }}
                    </div>
                    <div class="package-type">{{ pkg.type }}</div>
                    <div class="package-duration">
                      <span class="duration-num">{{ pkg.duration }}</span>
                      <span class="duration-unit">个月</span>
                    </div>
                    <div class="package-price">
                      <span class="price-symbol">¥</span>
                      <span class="price-num">{{ pkg.monthlyPrice }}</span>
                      <span class="price-unit">/月</span>
                    </div>
                    <div class="original-price">¥{{ pkg.originalPrice }}</div>
                  </div>
                </div>
              </div>

              <!-- 会员特权标题 -->
              <div class="privilege-header">
                <span>成家会员专属特权</span>
              </div>

              <!-- 特权列表 -->
              <div class="privilege-section">
                <div class="privilege-list">
                  <div v-for="(item, index) in privileges" :key="index" class="privilege-item">
                    <div class="privilege-icon" :class="item.iconClass">
                      <svg v-if="item.icon === 'heart'" width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      <svg v-else-if="item.icon === 'eye'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                      <svg v-else-if="item.icon === 'message'" width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                      </svg>
                      <svg v-else-if="item.icon === 'star'" width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                      <svg v-else-if="item.icon === 'filter'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
                      </svg>
                      <svg v-else-if="item.icon === 'zap'" width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                      </svg>
                      <svg v-else-if="item.icon === 'lock'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                      <svg v-else-if="item.icon === 'refresh'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                        <polyline points="23 4 23 10 17 10"/>
                        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                      </svg>
                      <svg v-else-if="item.icon === 'smile'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                        <line x1="9" y1="9" x2="9.01" y2="9"/>
                        <line x1="15" y1="9" x2="15.01" y2="9"/>
                      </svg>
                    </div>
                    <span class="privilege-text">{{ item.text }}</span>
                  </div>
                </div>
              </div>

              <!-- 帮助链接 -->
              <div class="help-link">
                <span @click="showDiscountHelp">什么是专属折扣？</span>
              </div>

              <!-- 支付方式 -->
              <div class="payment-section">
                <div class="payment-method">
                  <div class="alipay-icon-small">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#1677FF">
                      <text x="4" y="18" font-size="14" font-weight="bold" fill="white">支</text>
                    </svg>
                  </div>
                  <span class="payment-name">支付宝支付</span>
                </div>
                <div class="more-payment" @click="showMorePayment">
                  <span>更多支付方式</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </div>
              </div>

              <!-- 协议勾选 -->
              <div class="agreement-section">
                <div class="agreement-checkbox" :class="{ checked: agreed }" @click="agreed = !agreed">
                  <svg v-if="agreed" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <div class="agreement-text">
                  同意《成家会员协议》及《连续订阅会员服务协议》，
                  <span class="highlight">享{{ selectedPkgInfo.originalPrice }}订阅优惠价（原价{{ selectedPkgInfo.originalTotal }}）</span>，
                  可随时取消自动续费
                </div>
              </div>
            </div>

            <!-- 底部按钮 -->
            <div class="modal-footer">
              <button class="confirm-btn" :disabled="!agreed" @click="confirmSubscribe">
                同意协议并开通
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>

    <!-- 确认开通弹窗 -->
    <Transition name="fade">
      <div v-if="showConfirmModal" class="confirm-modal-overlay" @click.self="closeConfirmModal">
        <div class="confirm-modal">
          <!-- 关闭按钮 -->
          <button class="confirm-close-btn" @click="closeConfirmModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>

          <!-- 标题 -->
          <h3 class="confirm-modal-title">确认开通</h3>

          <!-- 协议说明 -->
          <p class="confirm-agreement-text">
            我已阅读并同意《成家会员协议》及《连续订阅会员服务协议》
          </p>

          <!-- 确认按钮 -->
          <button class="final-confirm-btn" @click="finalConfirm">
            确认协议并开通
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm', packageId: number): void
}>()

const selectedPackage = ref(1)
const agreed = ref(false)
const showConfirmModal = ref(false)

const packages = [
  {
    id: 1,
    type: '连续包年',
    duration: 12,
    monthlyPrice: 41.6,
    originalPrice: 499,
    discountTag: '专属 2.1 折',
    tagClass: 'orange',
  },
  {
    id: 2,
    type: '连续包季',
    duration: 3,
    monthlyPrice: 103,
    originalPrice: 309,
    discountTag: '专属 5.2 折',
    tagClass: 'orange-light',
  },
  {
    id: 3,
    type: '连续包月',
    duration: 1,
    monthlyPrice: 198,
    originalPrice: 198,
    discountTag: '尝新首选',
    tagClass: 'green',
  },
]

const privileges = [
  { icon: 'heart', iconClass: 'green', text: '查看谁喜欢我' },
  { icon: 'eye', iconClass: 'green', text: '查看访客' },
  { icon: 'message', iconClass: 'green', text: '每天 1 个悄悄话' },
  { icon: 'star', iconClass: 'green', text: '每天多看 10 位嘉宾' },
  { icon: 'filter', iconClass: 'green', text: '高级筛选' },
  { icon: 'zap', iconClass: 'green', text: '优先推荐' },
  { icon: 'lock', iconClass: 'green', text: '隐私保护' },
  { icon: 'refresh', iconClass: 'green', text: '回看' },
  { icon: 'smile', iconClass: 'green', text: '每天多看 5 次心动脸' },
]

const selectedPkgInfo = computed(() => {
  const pkg = packages.find(p => p.id === selectedPackage.value)
  return {
    originalPrice: pkg?.originalPrice || 568,
    originalTotal: (pkg?.originalPrice || 568) + 120,
  }
})

const closeModal = () => {
  emit('update:modelValue', false)
}

const showDiscountHelp = () => {
  alert('专属折扣是成家会员为新用户提供的限时优惠价格')
}

const showMorePayment = () => {
  alert('更多支付方式：微信支付、银行卡支付等')
}

const confirmSubscribe = () => {
  if (!agreed.value) return
  showConfirmModal.value = true
}

const finalConfirm = () => {
  emit('confirm', selectedPackage.value)
  showConfirmModal.value = false
  closeModal()
}

const closeConfirmModal = () => {
  showConfirmModal.value = false
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2000;
}

.modal-content {
  width: 100%;
  max-width: 420px;
  max-height: 90vh;
  background: linear-gradient(180deg, #e8f5e9 0%, #f5f5f5 30%, #fff 100%);
  border-radius: 20px 20px 0 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 顶部标题栏 */
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  flex-shrink: 0;
}

.close-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.modal-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.placeholder {
  width: 32px;
}

/* 页面内容 */
.modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 0 20px;
  scrollbar-width: none;
}

.modal-body::-webkit-scrollbar {
  display: none;
}

/* 标题区 */
.section-title {
  text-align: center;
  margin-bottom: 24px;
}

.section-title h2 {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.section-title p {
  font-size: 15px;
  color: #666;
}

/* 套餐选择 */
.package-section {
  margin-bottom: 20px;
}

.package-list {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
  padding-left: 4px;
}

.package-list::-webkit-scrollbar {
  display: none;
}

.package-card {
  flex-shrink: 0;
  width: 105px;
  background: white;
  border-radius: 12px;
  padding: 16px 8px 12px;
  text-align: center;
  border: 2px solid transparent;
  cursor: pointer;
  position: relative;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  scroll-snap-align: start;
  margin-top: 8px;
}

.package-card.active {
  border-color: #ff9500;
  background: #fff9f0;
}

.discount-tag {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 11px;
  box-shadow: 0 2px 6px rgba(255, 140, 66, 0.3);
  z-index: 10;
  font-weight: 500;
  white-space: nowrap;
  line-height: 1.2;
}

.discount-tag.orange {
  background: #ff9500;
  color: white;
}

.discount-tag.orange-light {
  background: #ffb347;
  color: white;
}

.discount-tag.green {
  background: #4caf50;
  color: white;
}

.package-type {
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
  margin-top: 2px;
}

.package-duration {
  margin-bottom: 4px;
}

.duration-num {
  font-size: 32px;
  font-weight: 700;
  color: #333;
}

.duration-unit {
  font-size: 14px;
  color: #333;
}

.package-price {
  margin-bottom: 4px;
}

.price-symbol {
  font-size: 12px;
  color: #ff6b6b;
}

.price-num {
  font-size: 18px;
  font-weight: 600;
  color: #ff6b6b;
}

.price-unit {
  font-size: 12px;
  color: #ff6b6b;
}

.original-price {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
}

/* 会员特权标题 */
.privilege-header {
  text-align: center;
  margin-bottom: 16px;
}

.privilege-header span {
  display: inline-block;
  background: #f0f0f0;
  padding: 6px 16px;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
}

/* 特权列表 */
.privilege-section {
  background: white;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.privilege-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.privilege-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.privilege-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.privilege-icon.green {
  background: #4caf50;
}

.privilege-text {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

/* 帮助链接 */
.help-link {
  text-align: center;
  margin-bottom: 20px;
}

.help-link span {
  font-size: 13px;
  color: #999;
  text-decoration: underline;
  cursor: pointer;
}

/* 支付方式 */
.payment-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 8px;
}

.alipay-icon-small {
  width: 24px;
  height: 24px;
  background: #1677FF;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.payment-name {
  font-size: 14px;
  color: #333;
}

.more-payment {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.more-payment span {
  font-size: 13px;
  color: #999;
}

/* 协议勾选 */
.agreement-section {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.agreement-checkbox {
  width: 18px;
  height: 18px;
  border: 2px solid #ccc;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 2px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.agreement-checkbox.checked {
  background: #4caf50;
  border-color: #4caf50;
}

.agreement-text {
  font-size: 12px;
  color: #999;
  line-height: 1.5;
}

.agreement-text .highlight {
  color: #ff9500;
}

/* 底部按钮 */
.modal-footer {
  padding: 16px 20px;
  background: white;
  border-top: 1px solid #f0f0f0;
  flex-shrink: 0;
}

.confirm-btn {
  width: 100%;
  padding: 16px;
  background: #1a1a2e;
  color: white;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 28px;
  cursor: pointer;
  transition: all 0.3s;
}

.confirm-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.confirm-btn:not(:disabled):active {
  transform: scale(0.98);
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease-out;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}

/* 确认开通弹窗 */
.confirm-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 3000;
}

.confirm-modal {
  width: 100%;
  background: white;
  border-radius: 20px 20px 0 0;
  padding: 20px 24px 32px;
  position: relative;
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.confirm-close-btn {
  position: absolute;
  top: 16px;
  left: 16px;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.confirm-modal-title {
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 16px 0 24px;
}

.confirm-agreement-text {
  text-align: center;
  font-size: 14px;
  color: #999;
  line-height: 1.6;
  margin-bottom: 24px;
  padding: 0 20px;
}

.final-confirm-btn {
  width: 100%;
  padding: 16px;
  background: #4caf50;
  color: white;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 28px;
  cursor: pointer;
  transition: all 0.3s;
}

.final-confirm-btn:active {
  transform: scale(0.98);
  opacity: 0.9;
}
</style>

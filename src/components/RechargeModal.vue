<template>
  <v-dialog
    v-model="show"
    max-width="400"
    persistent
    class="recharge-modal"
  >
    <div class="modal-container">
      <!-- 关闭按钮 -->
      <button class="close-btn" @click="close">
        <v-icon size="20">mdi-close</v-icon>
      </button>

      <!-- 标题 -->
      <div class="modal-header">
        <h3 class="modal-title">充值家园币</h3>
        <v-icon size="16" color="#999" class="help-icon">mdi-help-circle-outline</v-icon>
      </div>

      <!-- 消费信息 -->
      <div class="cost-info">
        <div class="cost-item">
          <span class="cost-label">本次消耗</span>
          <span class="cost-value">200</span>
          <v-icon size="16" color="#ff9500" class="coin-icon">mdi-currency-btc</v-icon>
        </div>
        <div class="balance-item">
          <span class="balance-label">余额</span>
          <span class="balance-value">4</span>
          <v-icon size="16" color="#ff9500" class="coin-icon">mdi-currency-btc</v-icon>
        </div>
      </div>

      <!-- 目标用户信息 -->
      <div class="target-user-card">
        <div class="target-avatar">
          <v-img
            :src="targetUser?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'"
            class="avatar-img"
            cover
          />
          <div class="blur-mask"></div>
        </div>
        <div class="target-info">
          <div class="target-tags">{{ targetUser?.tags?.slice(0, 4).join('·') || '身高165+·同省老乡·985/211·感情观相合' }}</div>
          <div class="target-desc">立即解锁理想型，高效遇见对的人</div>
        </div>
      </div>

      <!-- 充值套餐 -->
      <div class="recharge-plans">
        <div class="plan-card">
          <div class="plan-badge" style="background: #e8f5e9; color: #4caf50;">低价特惠</div>
          <div class="plan-amount">
            <v-icon size="20" color="#ff9500">mdi-currency-btc</v-icon>
            <span class="amount">500</span>
          </div>
          <div class="plan-price">¥52</div>
        </div>

        <div class="plan-card">
          <div class="plan-badge" style="background: #fff3e0; color: #ff9800;">尝新首选</div>
          <div class="plan-amount">
            <v-icon size="20" color="#ff9500">mdi-currency-btc</v-icon>
            <span class="amount">1000</span>
          </div>
          <div class="plan-price-desc">=5个理想型</div>
          <div class="plan-price">¥99</div>
        </div>

        <div class="plan-card hot">
          <div class="plan-badge" style="background: #ff5722; color: #fff;">最多人选</div>
          <div class="plan-amount">
            <v-icon size="20" color="#ff9500">mdi-currency-btc</v-icon>
            <span class="amount">3000</span>
          </div>
          <div class="plan-discount">8.9折</div>
          <div class="plan-price">¥268</div>
        </div>
      </div>

      <!-- 立即充值按钮 -->
      <button class="recharge-btn" @click="recharge">
        立即充值
      </button>

      <!-- 服务协议 -->
      <div class="agreement">
        <input type="checkbox" id="agreement" v-model="agreed" />
        <label for="agreement">同意《家园币充值服务协议》</label>
      </div>
    </div>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  modelValue: boolean
  targetUser?: {
    avatar: string
    tags: string[]
  } | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'recharge'): void
}>()

const agreed = ref(false)

const show = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const close = () => {
  show.value = false
}

const recharge = () => {
  if (!agreed.value) {
    alert('请先同意《成家币充值服务协议》')
    return
  }
  emit('recharge')
}
</script>

<style scoped>
.recharge-modal :deep(.v-overlay__content) {
  max-width: 400px !important;
  width: 100%;
}

.modal-container {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
}

.close-btn {
  position: absolute;
  top: 16px;
  left: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #666;
  z-index: 10;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-bottom: 20px;
  padding-top: 8px;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.help-icon {
  cursor: pointer;
}

/* 消费信息 */
.cost-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
}

.cost-item,
.balance-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.cost-label,
.balance-label {
  font-size: 13px;
  color: #666;
}

.cost-value,
.balance-value {
  font-size: 16px;
  font-weight: 600;
  color: #ff9500;
}

.coin-icon {
  margin-left: 2px;
}

/* 目标用户信息 */
.target-user-card {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 16px;
}

.target-avatar {
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.blur-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  backdrop-filter: blur(4px);
  background: rgba(255, 255, 255, 0.2);
}

.target-info {
  flex: 1;
  min-width: 0;
}

.target-tags {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.target-desc {
  font-size: 13px;
  color: #999;
}

/* 充值套餐 */
.recharge-plans {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}

.plan-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 12px 8px;
  text-align: center;
  position: relative;
  background: #fff;
}

.plan-card.hot {
  border-color: #ff5722;
  background: #fff5f3;
}

.plan-badge {
  position: absolute;
  top: -1px;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 8px;
  font-size: 11px;
  border-radius: 0 0 4px 4px;
  white-space: nowrap;
}

.plan-amount {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  margin-top: 12px;
  margin-bottom: 4px;
}

.amount {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.plan-price-desc {
  font-size: 11px;
  color: #ff5722;
  margin-bottom: 4px;
}

.plan-discount {
  font-size: 13px;
  color: #ff5722;
  font-weight: 500;
  margin-bottom: 4px;
}

.plan-price {
  font-size: 13px;
  color: #666;
}

/* 立即充值按钮 */
.recharge-btn {
  width: 100%;
  padding: 14px;
  background: #1a1a2e;
  color: #fff;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 12px;
}

.recharge-btn:hover {
  background: #2d2d44;
}

/* 服务协议 */
.agreement {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 12px;
  color: #999;
}

.agreement input[type="checkbox"] {
  width: 14px;
  height: 14px;
  cursor: pointer;
}

.agreement label {
  cursor: pointer;
}
</style>
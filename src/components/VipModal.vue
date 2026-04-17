<template>
  <v-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    max-width="400"
    scrollable
    persistent
  >
    <v-card class="vip-modal">
      <!-- 关闭按钮 -->
      <v-btn
        icon
        variant="text"
        size="small"
        class="close-btn"
        @click="closeModal"
      >
        <v-icon>mdi-close</v-icon>
      </v-btn>

      <v-card-text class="modal-body">
        <!-- 标题区 -->
        <div class="section-title">
          <h2>揭秘谁访问了你</h2>
          <p>不错过默默关心你的人</p>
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
              <div class="discount-tag" :class="pkg.discountClass">{{ pkg.discount }}</div>
              <div class="package-type">{{ pkg.type }}</div>
              <div class="package-duration">
                <span class="duration-num">{{ pkg.duration }}</span>
                <span class="duration-unit">个月</span>
              </div>
              <div class="package-price">
                <span class="price-symbol">¥</span>
                <span class="price-num">{{ pkg.price }}</span>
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
            <div v-for="privilege in privileges" :key="privilege.text" class="privilege-item">
              <div class="privilege-icon green">
                <v-icon size="16" color="white">{{ privilege.icon }}</v-icon>
              </div>
              <span class="privilege-text">{{ privilege.text }}</span>
            </div>
          </div>
        </div>

        <!-- 帮助链接 -->
        <div class="help-link">
          <span>什么是专属折扣？</span>
        </div>

        <!-- 支付方式 -->
        <div class="payment-section">
          <div class="payment-method">
            <div class="alipay-icon-small">
              <v-icon color="#1677FF">mdi-alpha-a-circle</v-icon>
            </div>
            <span class="payment-name">支付宝支付</span>
          </div>
          <div class="more-payment">
            <span>更多支付方式</span>
            <v-icon size="16" color="#999">mdi-chevron-right</v-icon>
          </div>
        </div>

        <!-- 协议勾选 -->
        <div class="agreement-section">
          <v-checkbox
            v-model="agreed"
            density="compact"
            hide-details
            color="primary"
          />
          <div class="agreement-text">
            同意《成家会员协议》及《连续订阅会员服务协议》，
            <span class="highlight">享499订阅优惠价（原价619）</span>，
            可随时取消自动续费
          </div>
        </div>
      </v-card-text>

      <!-- 底部按钮 -->
      <v-card-actions class="pa-4 pt-0">
        <v-btn
          block
          color="success"
          size="large"
          rounded="lg"
          :disabled="!agreed"
          @click="handleSubscribe"
        >
          立即订阅
        </v-btn>
      </v-card-actions>
    </v-card>

    <!-- 确认开通弹窗 -->
    <v-dialog v-model="showConfirmModal" max-width="320" persistent>
      <v-card class="confirm-modal">
        <v-btn
          icon
          variant="text"
          size="small"
          class="confirm-close-btn"
          @click="showConfirmModal = false"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
        <v-card-title class="confirm-title">
          确认开通
        </v-card-title>
        <v-card-text class="confirm-content">
          我已阅读并同意《成家会员协议》及《连续订阅会员服务协议》
        </v-card-text>
        <v-card-actions class="confirm-actions">
          <v-btn
            block
            color="success"
            size="large"
            rounded="lg"
            @click="confirmSubscribe"
          >
            确认协议并开通
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const selectedPackage = ref('year')
const agreed = ref(false)
const showConfirmModal = ref(false)

const packages = [
  {
    id: 'year',
    type: '连续包年',
    duration: 12,
    price: 41.6,
    originalPrice: 499,
    discount: '专属 2.1 折',
    discountClass: 'orange'
  },
  {
    id: 'quarter',
    type: '连续包季',
    duration: 3,
    price: 103,
    originalPrice: 309,
    discount: '专属 5.2 折',
    discountClass: 'orange-light'
  },
  {
    id: 'month',
    type: '连续包月',
    duration: 1,
    price: 198,
    originalPrice: 198,
    discount: '尝新首选',
    discountClass: 'green'
  }
]

const privileges = [
  { icon: 'mdi-heart', text: '查看谁喜欢我' },
  { icon: 'mdi-eye', text: '查看访客' },
  { icon: 'mdi-message-text', text: '每天 1 个悄悄话' },
  { icon: 'mdi-star', text: '每天多看 10 位嘉宾' },
  { icon: 'mdi-filter', text: '高级筛选' },
  { icon: 'mdi-lightning-bolt', text: '优先推荐' },
  { icon: 'mdi-lock', text: '隐私保护' },
  { icon: 'mdi-refresh', text: '回看' },
  { icon: 'mdi-emoticon-happy', text: '每天多看 5 次心动脸' }
]

const closeModal = () => {
  emit('update:modelValue', false)
}

const handleSubscribe = () => {
  if (!agreed.value) return
  showConfirmModal.value = true
}

const confirmSubscribe = () => {
  console.log('Subscribe to package:', selectedPackage.value)
  showConfirmModal.value = false
  closeModal()
}
</script>

<script lang="ts">
export default {
  name: 'VipModal'
}
</script>

<style scoped lang="scss">
.vip-modal {
  border-radius: 16px;
  max-height: 90vh;
  overflow: hidden;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 10;
}

.modal-body {
  padding: 16px;
  max-height: calc(90vh - 80px);
  overflow-y: auto;
}

.section-title {
  text-align: center;
  margin-bottom: 20px;
  
  h2 {
    font-size: 20px;
    font-weight: 700;
    color: #333;
    margin-bottom: 4px;
  }
  
  p {
    font-size: 14px;
    color: #999;
    margin: 0;
  }
}

.package-section {
  margin-bottom: 20px;
}

.package-list {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 8px 6px 4px;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.package-card {
  flex-shrink: 0;
  width: 110px;
  background: #f5f5f7;
  border-radius: 12px;
  padding: 12px 8px;
  text-align: center;
  cursor: pointer;
  position: relative;
  border: 2px solid transparent;
  transition: all 0.2s;
  scroll-snap-align: start;

  &.active {
    background: linear-gradient(135deg, #00bfa5 0%, #00acc1 100%);
    color: white;
    border-color: #00bfa5;

    .original-price {
      color: rgba(255, 255, 255, 0.7);
    }

    .discount-tag {
      background: rgba(255, 255, 255, 0.2);
    }
  }

  .discount-tag {
    position: absolute;
    top: -8px;
    right: -4px;
    padding: 3px 8px;
    border-radius: 8px;
    font-size: 10px;
    font-weight: 600;
    color: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
    z-index: 1;

    &.orange {
      background: #ff9800;
    }

    &.orange-light {
      background: #ffb74d;
    }

    &.green {
      background: #4caf50;
    }
  }

  .package-type {
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .package-duration {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 2px;
    margin-bottom: 4px;

    .duration-num {
      font-size: 24px;
      font-weight: 700;
    }

    .duration-unit {
      font-size: 10px;
    }
  }

  .package-price {
    display: flex;
    align-items: baseline;
    justify-content: center;
    margin-bottom: 2px;

    .price-symbol {
      font-size: 12px;
      font-weight: 600;
    }

    .price-num {
      font-size: 18px;
      font-weight: 700;
    }

    .price-unit {
      font-size: 10px;
    }
  }

  .original-price {
    font-size: 11px;
    color: #999;
    text-decoration: line-through;
  }
}

.privilege-header {
  text-align: center;
  margin-bottom: 12px;

  span {
    font-size: 14px;
    font-weight: 600;
    color: #666;
    padding: 4px 12px;
    background: #f0f0f0;
    border-radius: 12px;
  }
}

.privilege-section {
  margin-bottom: 16px;
}

.privilege-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.privilege-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  .privilege-icon {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    &.green {
      background: linear-gradient(135deg, #4caf50 0%, #2e7d32 100%);
    }
  }

  .privilege-text {
    font-size: 11px;
    color: #666;
    text-align: center;
  }
}

.help-link {
  text-align: center;
  margin-bottom: 16px;

  span {
    font-size: 12px;
    color: #999;
    cursor: pointer;

    &:hover {
      color: #666;
    }
  }
}

.payment-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background: #f5f5f7;
  border-radius: 12px;
  margin-bottom: 12px;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 8px;

  .alipay-icon-small {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .payment-name {
    font-size: 14px;
    color: #333;
    font-weight: 500;
  }
}

.more-payment {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;

  span {
    font-size: 13px;
    color: #999;
  }
}

.agreement-section {
  display: flex;
  align-items: flex-start;
  gap: 8px;

  .agreement-text {
    font-size: 12px;
    color: #999;
    line-height: 1.5;

    .highlight {
      color: #ff9800;
      font-weight: 500;
    }
  }
}

// 确认开通弹窗
.confirm-modal {
  border-radius: 16px;
  padding: 24px 20px;
  text-align: center;
  position: relative;
}

.confirm-close-btn {
  position: absolute;
  top: 12px;
  left: 12px;
  color: #999;
}

.confirm-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  padding: 0 0 16px 0 !important;
  justify-content: center;
}

.confirm-content {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  padding: 0 8px 24px 8px !important;
}

.confirm-actions {
  padding: 0 !important;

  .v-btn {
    background: linear-gradient(135deg, #4caf50 0%, #45a049 100%) !important;
    font-weight: 500;
    letter-spacing: 1px;
  }
}
</style>

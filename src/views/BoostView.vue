<template>
  <div class="boost-view">
    <!-- 头部导航 -->
    <div class="nav-header d-flex align-center px-2 py-3">
      <v-btn
        icon
        variant="text"
        density="comfortable"
        @click="goBack"
      >
        <v-icon>mdi-chevron-left</v-icon>
      </v-btn>
      <span class="text-subtitle-1 font-weight-medium ml-1">提升人气</span>
    </div>

    <!-- 顶部横幅 -->
    <div class="boost-banner">
      <div class="banner-tag">被更多人看到</div>
      <h1 class="banner-title">参与曝光计划<br/>为你脱单助力</h1>
      <img 
        src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=300&h=200&fit=crop" 
        alt="boost" 
        class="banner-image"
      />
    </div>

    <!-- 曝光说明 -->
    <v-card class="mx-4 mt-4" flat>
      <v-card-item>
        <template #prepend>
          <v-icon color="success">mdi-lightning-bolt</v-icon>
        </template>
        <v-card-title class="text-subtitle-1">
          海量曝光
          <v-icon size="18" color="grey" class="ml-1">mdi-help-circle-outline</v-icon>
        </v-card-title>
      </v-card-item>
      <v-card-text>
        <div class="benefit-list">
          <div class="benefit-item">
            <span class="bullet">●</span>
            <span class="highlight">海量访客</span>
            <span class="desc">：曝光量即刻激增！助获超量喜欢</span>
          </div>
          <div class="benefit-item">
            <span class="bullet">●</span>
            <span class="highlight">脱颖而出</span>
            <span class="desc">：首页置顶展示，迅速吸引异性</span>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <!-- 曝光次数选择 -->
    <v-card class="mx-4 mt-4" flat>
      <v-card-text>
        <div class="exposure-grid">
          <div
            v-for="option in exposureOptions"
            :key="option.id"
            class="exposure-card"
            :class="{ active: selectedExposure === option.id }"
            @click="selectExposure(option)"
          >
            <div class="exposure-icon-wrapper">
              <div class="exposure-icon-circle" :class="option.colorClass">
                <v-icon size="16" color="white">mdi-lightning-bolt</v-icon>
                <span class="exposure-bonus-inner">+{{ option.bonus }}</span>
              </div>
            </div>
            <div class="exposure-count">{{ option.count }}次</div>
            <div class="exposure-label">曝光</div>
          </div>
        </div>

        <div class="time-hint text-caption text-grey mt-3">
          *预计48小时达成
        </div>
      </v-card-text>
    </v-card>

    <!-- 购买数量选择 -->
    <v-card class="mx-4 mt-4" flat>
      <v-card-text>
        <div class="quantity-grid">
          <div
            v-for="qty in currentQuantityOptions"
            :key="qty.id"
            class="quantity-card"
            :class="{ active: selectedQuantity === qty.id, 'best-value': qty.isBestValue }"
            @click="selectedQuantity = qty.id"
          >
            <div v-if="qty.isBestValue" class="best-value-tag">性价比高</div>
            <div class="quantity-text">买{{ qty.count }}个¥{{ qty.price }}/个</div>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <!-- 费用明细 -->
    <div class="cost-section mx-4 mt-4">
      <div class="cost-row">
        <span class="cost-label">曝光费用</span>
        <span class="cost-price">¥{{ totalPrice }}</span>
      </div>
    </div>

    <!-- 支付方式 -->
    <v-card class="mx-4 mt-4" flat>
      <v-list>
        <v-list-item
          v-for="method in paymentMethods"
          :key="method.id"
          :active="selectedPayment === method.id"
          :disabled="method.id === 'coin' && method.balance && method.balance < totalPrice"
          @click="handlePaymentMethodClick(method)"
        >
          <template #prepend>
            <v-avatar :color="method.id === 'coin' && method.balance && method.balance < totalPrice ? 'grey' : method.color" size="32">
              <v-icon size="18" color="white">{{ method.icon }}</v-icon>
            </v-avatar>
          </template>
          <v-list-item-title :class="{ 'text-grey': method.id === 'coin' && method.balance && method.balance < totalPrice }">
            {{ method.name }}
            <span v-if="method.id === 'coin' && method.balance && method.balance < totalPrice" class="text-error ml-2 text-caption">(余额不足)</span>
          </v-list-item-title>
          <v-list-item-subtitle v-if="method.balance" :class="{ 'text-grey': method.id === 'coin' && method.balance < totalPrice }">
            余额：{{ method.balance }}
          </v-list-item-subtitle>
          <template #append>
            <v-radio
              :model-value="selectedPayment"
              :value="method.id"
              :disabled="method.id === 'coin' && method.balance && method.balance < totalPrice"
              color="success"
              hide-details
            />
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- 底部按钮 -->
    <div class="pa-4 pb-8">
      <v-btn
        block
        color="grey-darken-4"
        size="large"
        rounded="pill"
        @click="handleSubmit"
      >
        立即开启
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useToast } from '@/utils/toast'

const appStore = useAppStore()
const router = useRouter()
const { showToast } = useToast()

const selectedExposure = ref('68')
const selectedQuantity = ref('1')
const selectedPayment = ref('alipay')

// 曝光选项配置 - 根据图片数据
const exposureOptions = [
  { id: '68', count: 68, bonus: 68, colorClass: 'green', time: 60, basePrice: 189 },
  { id: '158', count: 158, bonus: 158, colorClass: 'yellow', time: 60, basePrice: 189 },
  { id: '368', count: 368, bonus: 368, colorClass: 'orange', time: 72, basePrice: 368 },
  { id: '648', count: 648, bonus: 648, colorClass: 'purple', time: 96, basePrice: 648 }
]

// 数量选项配置 - 根据图片数据
const quantityOptionsMap: Record<string, Array<{id: string, count: number, price: number, isBestValue: boolean}>> = {
  '68': [
    { id: '1', count: 1, price: 189, isBestValue: false },
    { id: '3', count: 3, price: 153, isBestValue: true }
  ],
  '158': [
    { id: '1', count: 1, price: 189, isBestValue: false },
    { id: '3', count: 3, price: 153, isBestValue: true }
  ],
  '368': [
    { id: '1', count: 1, price: 368, isBestValue: false },
    { id: '3', count: 3, price: 296, isBestValue: true }
  ],
  '648': [
    { id: '1', count: 1, price: 648, isBestValue: false },
    { id: '3', count: 3, price: 519, isBestValue: true }
  ]
}

const paymentMethods = [
  { id: 'alipay', name: '支付宝支付', icon: 'mdi-alpha-a', color: '#1677FF' },
  { id: 'wechat', name: '微信支付', icon: 'mdi-wechat', color: '#07C160' },
  { id: 'coin', name: '成家币支付', icon: 'mdi-currency-usd-circle', color: '#FFB74D', balance: 34 }
]

// 计算当前曝光选项
const currentExposure = computed(() => {
  return exposureOptions.find(e => e.id === selectedExposure.value) || exposureOptions[0]
})

// 计算预计时间
const estimatedTime = computed(() => {
  return currentExposure.value.time
})

// 计算当前数量选项
const currentQuantityOptions = computed(() => {
  return quantityOptionsMap[selectedExposure.value] || quantityOptionsMap['68']
})

// 选择曝光选项
const selectExposure = (option: typeof exposureOptions[0]) => {
  selectedExposure.value = option.id
  // 重置数量选择为第一个
  selectedQuantity.value = '1'
}

// 处理支付方式点击
const handlePaymentMethodClick = (method: typeof paymentMethods[0]) => {
  // 检查成家币余额是否足够
  if (method.id === 'coin' && method.balance && method.balance < totalPrice.value) {
    // 余额不足，不允许选择
    showToast('成家币余额不足，请选择其他支付方式')
    return
  }
  // 余额足够，允许选择
  selectedPayment.value = method.id
}

// 计算总价
const totalPrice = computed(() => {
  const qty = currentQuantityOptions.value.find(q => q.id === selectedQuantity.value)
  return qty ? qty.count * qty.price : 189
})

// 计算优惠金额
const discountAmount = computed(() => {
  const qty = currentQuantityOptions.value.find(q => q.id === selectedQuantity.value)
  if (!qty) return 0
  const originalPrice = qty.count * currentExposure.value.basePrice
  return originalPrice - totalPrice.value
})

const goBack = () => {
  router.back()
}

const handleSubmit = () => {
  showToast('正在处理支付...')
  // 处理支付逻辑
}

onMounted(() => {
  appStore.setPageTitle('提升人气')
})
</script>

<script lang="ts">
import { onMounted } from 'vue'

export default {
  name: 'BoostView'
}
</script>

<style scoped lang="scss">
.boost-view {
  min-height: 100vh;
  background-color: #f0f7f4;
  padding-bottom: 20px;
}

.nav-header {
  background-color: #f0f7f4;
  position: sticky;
  top: 0;
  z-index: 10;
}

.boost-banner {
  background: linear-gradient(180deg, #d4edda 0%, #f0f7f4 100%);
  padding: 20px;
  position: relative;
  overflow: hidden;

  .banner-tag {
    display: inline-block;
    background: white;
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 12px;
    color: #4caf50;
    margin-bottom: 12px;
  }

  .banner-title {
    font-size: 24px;
    font-weight: 700;
    color: #333;
    line-height: 1.3;
    margin: 0;
  }

  .banner-image {
    position: absolute;
    right: 20px;
    bottom: 0;
    width: 120px;
    height: 120px;
    object-fit: cover;
    border-radius: 8px;
  }
}

.benefit-list {
  padding: 8px 0;
}

.benefit-item {
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 4px;

  .bullet {
    color: #4caf50;
    margin-right: 4px;
  }

  .highlight {
    color: #333;
    font-weight: 600;
  }

  .desc {
    color: #666;
  }
}

.exposure-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.exposure-card {
  background: white;
  border-radius: 12px;
  padding: 16px 4px;
  text-align: center;
  cursor: pointer;
  border: 2px solid #e8e8e8;
  transition: all 0.2s;

  &.active {
    border-color: #4caf50;
    background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%);
  }

  .exposure-icon-wrapper {
    position: relative;
    display: inline-block;
    margin-bottom: 12px;
  }

  .exposure-icon-circle {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
    position: relative;

    &.green {
      background: linear-gradient(135deg, #81c784 0%, #66bb6a 100%);
    }

    &.yellow {
      background: linear-gradient(135deg, #ffd54f 0%, #ffca28 100%);
    }

    &.orange {
      background: linear-gradient(135deg, #ff8a65 0%, #ff7043 100%);
    }

    &.purple {
      background: linear-gradient(135deg, #ba68c8 0%, #ab47bc 100%);
    }

    .v-icon {
      margin-bottom: 2px;
    }

    .exposure-bonus-inner {
      font-size: 10px;
      font-weight: 700;
      color: white;
      text-shadow: 0 1px 2px rgba(0,0,0,0.2);
    }
  }

  .exposure-count {
    font-size: 22px;
    font-weight: 700;
    color: #333;
    margin-bottom: 2px;
  }

  .exposure-label {
    font-size: 14px;
    color: #666;
  }
}

.time-hint {
  text-align: center;
}

.quantity-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.quantity-card {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
  cursor: pointer;
  border: 2px solid #e0e0e0;
  position: relative;
  transition: all 0.2s;

  &.active {
    border-color: #4caf50;
    background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%);
  }

  &.best-value {
    overflow: hidden;
  }

  .best-value-tag {
    position: absolute;
    top: 0;
    right: 0;
    background: linear-gradient(135deg, #ff9800 0%, #ff6b35 100%);
    color: white;
    font-size: 11px;
    padding: 4px 10px;
    border-radius: 0 10px 0 10px;
    font-weight: 500;
  }

  .quantity-text {
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }
}

.cost-section {
  background: white;
  border-radius: 12px;
  padding: 16px 20px;

  .cost-row {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .cost-label {
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }

    .cost-price {
      font-size: 22px;
      font-weight: 700;
      color: #333;
    }
  }
}
</style>

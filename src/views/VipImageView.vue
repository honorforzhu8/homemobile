<template>
  <div class="vip-image-page">
    <!-- 顶部导航 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <v-icon size="24" color="#333">mdi-chevron-left</v-icon>
      </button>
      <div class="placeholder"></div>
    </div>

    <!-- 权益宣传大图 -->
    <div class="vip-banner-section">
      <div class="vip-banner">
        <div class="banner-title">
          <span class="number">9</span>
          <span class="text">大权益加速脱单</span>
          <span class="heart">❤</span>
        </div>
      </div>
    </div>

    <!-- 用户信息卡片 -->
    <div class="user-info-card">
      <div class="user-avatar">
        <img :src="userAvatar" alt="用户头像" />
      </div>
      <div class="user-details">
        <span class="username">{{ username }}</span>
        <span class="vip-status">{{ isVip ? '已开通会员' : '未开通会员' }}</span>
      </div>
    </div>

    <!-- 会员套餐选择 -->
    <div class="packages-section">
      <div class="packages-scroll">
        <div 
          v-for="pkg in packages" 
          :key="pkg.id"
          class="package-card"
          :class="{ active: selectedPackage === pkg.id }"
          @click="selectedPackage = pkg.id"
        >
          <div 
            v-if="pkg.tag" 
            class="package-tag"
            :class="pkg.tagClass"
          >{{ pkg.tag }}</div>
          <div class="package-type">{{ pkg.type }}</div>
          <div class="package-month">
            <span class="month-num">{{ pkg.months }}</span>
            <span class="month-unit">个月</span>
          </div>
          <div class="package-price">¥{{ pkg.price }}/月</div>
          <div class="package-original">¥{{ pkg.original }}</div>
        </div>
      </div>
    </div>

    <!-- 9大特权标题 -->
    <div class="privileges-title">9大特权</div>

    <!-- 特权列表 -->
    <div class="privileges-section">
      <div class="privilege-item">
        <div class="privilege-avatars">
          <img v-for="(avatar, i) in 3" :key="i" :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}&backgroundColor=b6e3f4`" class="avatar-img" />
        </div>
        <div class="privilege-content">
          <div class="privilege-name">
            查看谁喜欢我：<span class="highlight">139人</span>
          </div>
          <div class="privilege-desc">都在等你回应，一键配对聊天</div>
        </div>
      </div>

      <div class="privilege-item">
        <div class="privilege-icon green">
          <v-icon size="18" color="white">mdi-eye</v-icon>
        </div>
        <div class="privilege-content">
          <div class="privilege-name">
            查看访客：<span class="highlight">1075人</span>
            <v-icon size="14" color="#999" class="help-icon">mdi-help-circle-outline</v-icon>
          </div>
          <div class="privilege-desc">揭秘谁看过你，不错过关心你的人</div>
        </div>
      </div>

      <div class="privilege-item">
        <div class="privilege-icon green">
          <span class="icon-text">Hi</span>
        </div>
        <div class="privilege-content">
          <div class="privilege-name">
            每天1个小纸条
            <v-icon size="14" color="#999" class="help-icon">mdi-help-circle-outline</v-icon>
          </div>
          <div class="privilege-desc">私信直达对方首页，让ta马上看见你</div>
        </div>
      </div>

      <div class="privilege-item">
        <div class="privilege-icon green">
          <v-icon size="18" color="white">mdi-star</v-icon>
        </div>
        <div class="privilege-content">
          <div class="privilege-name">
            每天多看10位嘉宾
            <v-icon size="14" color="#999" class="help-icon">mdi-help-circle-outline</v-icon>
          </div>
          <div class="privilege-desc">更多机会，胜人一筹</div>
        </div>
      </div>

      <div class="privilege-item">
        <div class="privilege-icon green">
          <v-icon size="18" color="white">mdi-filter-variant</v-icon>
        </div>
        <div class="privilege-content">
          <div class="privilege-name">高级筛选</div>
          <div class="privilege-desc">自定义嘉宾条件，精准找寻理想型</div>
        </div>
      </div>

      <div class="privilege-item">
        <div class="privilege-icon green">
          <v-icon size="18" color="white">mdi-lightning-bolt</v-icon>
        </div>
        <div class="privilege-content">
          <div class="privilege-name">优先推荐</div>
          <div class="privilege-desc">优先让最近活跃和你喜欢的人看见你</div>
        </div>
      </div>

      <div class="privilege-item">
        <div class="privilege-icon green">
          <v-icon size="18" color="white">mdi-lock</v-icon>
        </div>
        <div class="privilege-content">
          <div class="privilege-name">隐私保护</div>
          <div class="privilege-desc">只让你喜欢的人看见你</div>
        </div>
      </div>

      <div class="privilege-item">
        <div class="privilege-icon green">
          <v-icon size="18" color="white">mdi-history</v-icon>
        </div>
        <div class="privilege-content">
          <div class="privilege-name">回看</div>
          <div class="privilege-desc">回看3天推荐嘉宾，点错了也能找回</div>
        </div>
      </div>

      <div class="privilege-item">
        <div class="privilege-icon green">
          <v-icon size="18" color="white">mdi-emoticon-excited</v-icon>
        </div>
        <div class="privilege-content">
          <div class="privilege-name">每天多看5次心动脸</div>
          <div class="privilege-desc">找到更多合你眼缘的心动嘉宾</div>
        </div>
      </div>
    </div>

    <!-- 什么是专属折扣链接 -->
    <div class="discount-link">
      <span @click="showDiscountInfo">什么是专属折扣？</span>
    </div>

    <!-- 支付方式 -->
    <div class="payment-section">
      <div class="payment-left">
        <div class="alipay-icon">
          <v-icon size="20" color="#1677FF">mdi-alpha-a-box</v-icon>
        </div>
        <span class="payment-name">支付宝支付</span>
      </div>
      <span class="more-payment">更多支付方式 <v-icon size="14">mdi-chevron-right</v-icon></span>
    </div>

    <!-- 底部按钮区域 -->
    <div class="bottom-section">
      <button class="subscribe-btn" @click="handleSubscribe">
        同意协议并开通
      </button>
      <div class="agreement">
        <div class="checkbox" :class="{ checked: agreeToTerms }" @click="agreeToTerms = !agreeToTerms">
          <v-icon v-if="agreeToTerms" size="12" color="white">mdi-check</v-icon>
        </div>
        <span class="agreement-text">
          同意《成家会员协议》{{ selectedPackageData?.agreementText || '' }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCurrentUser } from '@/composables/useCurrentUser'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()
const { currentUser } = useCurrentUser()

const isVip = ref(false)
const agreeToTerms = ref(false)
const selectedPackage = ref(1) // 默认选中连续包月

// 套餐配置 - 6个套餐选项，支持横向滑动
const packages = [
  { 
    id: 4, 
    type: '年卡', 
    months: 12, 
    price: '57.3', 
    original: '688', 
    tag: '专属2.1折',
    tagClass: 'orange',
    agreementText: '及《连续订阅会员服务协议》，享57.3订阅优惠价（原价688），可随时取消自动续费'
  },
  { 
    id: 5, 
    type: '季卡', 
    months: 3, 
    price: '139.3', 
    original: '418', 
    tag: '专属5.2折',
    tagClass: 'orange',
    agreementText: '及《连续订阅会员服务协议》，享139.3订阅优惠价（原价418），可随时取消自动续费'
  },
  { 
    id: 6, 
    type: '月卡', 
    months: 1, 
    price: '268', 
    original: '268', 
    tag: '尝新首选',
    tagClass: 'orange-light',
    agreementText: '及《连续订阅会员服务协议》，享268订阅优惠价（原价268），可随时取消自动续费'
  },
  { 
    id: 3, 
    type: '连续包年', 
    months: 12, 
    price: '47.3', 
    original: '568', 
    tag: '专属2.4折',
    tagClass: 'orange',
    agreementText: '及《连续订阅会员服务协议》，享47.3订阅优惠价（原价568），可随时取消自动续费'
  },
  { 
    id: 2, 
    type: '连续包季', 
    months: 3, 
    price: '106', 
    original: '318', 
    tag: '专属5.4折',
    tagClass: 'orange',
    agreementText: '及《连续订阅会员服务协议》，享106订阅优惠价（原价318），可随时取消自动续费'
  },
  { 
    id: 1, 
    type: '连续包月', 
    months: 1, 
    price: '198', 
    original: '198', 
    tag: '尝新首选',
    tagClass: 'orange-light',
    agreementText: '及《连续订阅会员服务协议》，享198订阅优惠价（原价198），可随时取消自动续费'
  },
]

const selectedPackageData = computed(() => {
  return packages.find(p => p.id === selectedPackage.value)
})

const userAvatar = computed(() => {
  return currentUser.value?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Man&backgroundColor=b6e3f4'
})

const username = computed(() => {
  return currentUser.value?.nickname || '春雪化风'
})

const goBack = () => {
  router.back()
}

const handleSubscribe = () => {
  if (!agreeToTerms.value) {
    showToast('请先同意服务协议')
    return
  }
  showToast('正在跳转支付...')
}

const showDiscountInfo = () => {
  showToast('专属折扣是会员专享优惠价格，比原价更划算！')
}
</script>

<script lang="ts">
export default {
  name: 'VipImageView',
}
</script>

<style scoped lang="scss">
.vip-image-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #b8e0d2 0%, #d4edda 15%, #e8f5e9 25%, #f5f5f5 40%, #ffffff 100%);
  padding-bottom: 140px;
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

.placeholder {
  width: 40px;
}

/* 权益宣传大图 */
.vip-banner-section {
  padding: 0 16px 16px;
}

.vip-banner {
  text-align: center;
  padding: 8px 0;
}

.banner-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  .number {
    font-size: 52px;
    font-weight: 700;
    color: #ff8c42;
    font-style: italic;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
  }

  .text {
    font-size: 24px;
    font-weight: 600;
    color: #2e7d52;
  }

  .heart {
    font-size: 20px;
    color: #ff8c42;
    margin-left: 4px;
  }
}

/* 用户信息卡片 */
.user-info-card {
  margin: 0 16px 16px;
  background: white;
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.user-details {
  display: flex;
  align-items: center;
  gap: 8px;
}

.username {
  font-size: 15px;
  font-weight: 500;
  color: #333;
}

.vip-status {
  font-size: 13px;
  color: #999;
}

/* 会员套餐 */
.packages-section {
  padding: 0 12px 20px;
}

.packages-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 14px 4px 8px;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.package-card {
  flex: 1;
  min-width: 100px;
  max-width: 110px;
  background: white;
  border: 1.5px solid #e8e8e8;
  border-radius: 12px;
  padding: 14px 6px 10px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;

  &.active {
    border-color: #ff8c42;
    background: #fff9f5;
    box-shadow: 0 2px 8px rgba(255, 140, 66, 0.12);
  }
}

.package-tag {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 10px;
  padding: 3px 8px;
  border-radius: 10px;
  white-space: nowrap;
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);

  &.orange {
    background: linear-gradient(135deg, #ff8c42 0%, #ff6b35 100%);
  }

  &.orange-light {
    background: linear-gradient(135deg, #ffb899 0%, #ff9a7a 100%);
  }
}

.package-type {
  font-size: 11px;
  color: #999;
  margin-bottom: 2px;
  margin-top: 4px;
}

.package-month {
  margin-bottom: 2px;

  .month-num {
    font-size: 36px;
    font-weight: 700;
    color: #333;
  }

  .month-unit {
    font-size: 12px;
    color: #666;
  }
}

.package-price {
  font-size: 13px;
  color: #ff8c42;
  font-weight: 500;
  margin-bottom: 2px;
}

.package-original {
  font-size: 11px;
  color: #999;
  text-decoration: line-through;
}

/* 9大特权标题 */
.privileges-title {
  font-size: 16px;
  font-weight: 600;
  color: #666;
  padding: 0 16px 12px;
}

/* 特权列表 */
.privileges-section {
  margin: 0 16px 16px;
  background: white;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}

.privilege-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }

  &:first-child {
    padding-top: 0;
  }
}

.privilege-avatars {
  display: flex;
  align-items: center;
  min-width: 56px;

  .avatar-img {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 2px solid white;
    margin-left: -10px;

    &:first-child {
      margin-left: 0;
    }
  }
}

.privilege-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.green {
    background: #4caf7d;
  }

  .icon-text {
    font-size: 11px;
    color: white;
    font-weight: 600;
  }
}

.privilege-content {
  flex: 1;
}

.privilege-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 4px;

  .highlight {
    color: #4caf7d;
    font-weight: 600;
  }

  .help-icon {
    cursor: pointer;
  }
}

.privilege-desc {
  font-size: 13px;
  color: #999;
}

/* 专属折扣链接 */
.discount-link {
  text-align: center;
  padding: 12px 0 20px;

  span {
    font-size: 14px;
    color: #999;
    text-decoration: underline;
    cursor: pointer;

    &:hover {
      color: #666;
    }
  }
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
  background: #e6f7ff;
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
  font-size: 13px;
  color: #999;
  display: flex;
  align-items: center;
}

/* 底部区域 */
.bottom-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: white;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
}

.subscribe-btn {
  width: 100%;
  padding: 14px;
  background: #1a1a2e;
  color: white;
  font-size: 16px;
  font-weight: 500;
  border: none;
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 12px;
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
  border: 1.5px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
  margin-top: 2px;

  &.checked {
    background: #4caf7d;
    border-color: #4caf7d;
  }
}

.agreement-text {
  font-size: 12px;
  color: #999;
  line-height: 1.5;

  .highlight-price {
    color: #ff8c42;
  }
}
</style>

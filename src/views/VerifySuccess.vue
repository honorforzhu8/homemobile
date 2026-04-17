<template>
  <div class="verify-success-page">
    <div class="success-content">
      <div class="success-icon">
        <v-icon size="80" color="#10b981">mdi-check-circle</v-icon>
      </div>
      <h1 class="success-title">认证成功</h1>
      <p class="success-desc">恭喜您已完成全部认证</p>
      
      <div class="verify-cards">
        <div class="verify-card completed">
          <div class="card-icon">
            <v-icon color="#10b981">mdi-account-check</v-icon>
          </div>
          <div class="card-info">
            <div class="card-title">实名认证</div>
            <div class="card-status">已完成</div>
          </div>
          <v-icon class="check-icon" color="#10b981">mdi-check</v-icon>
        </div>
        
        <div class="verify-card completed">
          <div class="card-icon">
            <v-icon color="#10b981">mdi-school</v-icon>
          </div>
          <div class="card-info">
            <div class="card-title">学历认证</div>
            <div class="card-status">已完成</div>
          </div>
          <v-icon class="check-icon" color="#10b981">mdi-check</v-icon>
        </div>
      </div>

      <div class="benefits-section">
        <h3>认证权益</h3>
        <div class="benefit-list">
          <div class="benefit-item">
            <v-icon color="#4db6ac">mdi-shield-check</v-icon>
            <span>实名标识展示</span>
          </div>
          <div class="benefit-item">
            <v-icon color="#4db6ac">mdi-message-text</v-icon>
            <span>无限私信聊天</span>
          </div>
          <div class="benefit-item">
            <v-icon color="#4db6ac">mdi-account-star</v-icon>
            <span>优先匹配推荐</span>
          </div>
          <div class="benefit-item">
            <v-icon color="#4db6ac">mdi-crown</v-icon>
            <span>专属认证勋章</span>
          </div>
        </div>
      </div>

      <button class="back-home-btn" @click="router.push('/home')">
        进入首页
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped lang="scss">
.verify-success-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #e8f5f3 0%, #f5f5f7 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
}

.success-content {
  text-align: center;
  max-width: 400px;
  width: 100%;
}

.success-icon {
  margin-bottom: 24px;
  animation: scaleIn 0.5s ease;
}

@keyframes scaleIn {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.success-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin-bottom: 8px;
}

.success-desc {
  font-size: 15px;
  color: #999;
  margin-bottom: 32px;
}

.verify-cards {
  margin-bottom: 32px;
}

.verify-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  padding: 20px;
  border-radius: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  .card-icon {
    width: 48px;
    height: 48px;
    background: #e8f5f3;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card-info {
    flex: 1;
    text-align: left;

    .card-title {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin-bottom: 4px;
    }

    .card-status {
      font-size: 13px;
      color: #10b981;
      font-weight: 500;
    }
  }

  .check-icon {
    width: 28px;
    height: 28px;
  }
}

.benefits-section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 20px;
  }
}

.benefit-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #666;
}

.back-home-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #4db6ac, #00897b);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(77, 182, 172, 0.3);
  }
}
</style>

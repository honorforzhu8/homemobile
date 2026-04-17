<template>
  <div class="constructing-page">
    <div class="constructing-content">
      <div class="construction-icon">
        <div class="hard-hat">🚧</div>
      </div>
      <div class="construction-title">正在施工</div>
      <div class="construction-desc">人工牵线功能正在紧张开发中</div>
      <div class="construction-desc sub">敬请期待...</div>
      <v-btn
        color="pink"
        variant="flat"
        class="mt-8"
        rounded="xl"
        @click="goBack"
      >
        返回上一页
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back()
}
</script>

<style scoped>
.constructing-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ffeef8 0%, #fff5f5 50%, #ffe8f0 100%);
  padding: 20px;
}

.constructing-content {
  text-align: center;
  padding: 40px 20px;
}

.construction-icon {
  margin-bottom: 24px;
}

.hard-hat {
  font-size: 80px;
  animation: bounce 2s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.construction-title {
  font-size: 28px;
  font-weight: 700;
  color: #e91e63;
  margin-bottom: 12px;
}

.construction-desc {
  font-size: 16px;
  color: #666;
  margin-bottom: 8px;
}

.construction-desc.sub {
  color: #999;
  font-size: 14px;
  margin-bottom: 0;
}
</style>

<template>
  <div class="dev-page">
    <div class="dev-content">
      <div class="icon-wrap">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="40" fill="#f0f4ff"/>
          <path d="M24 52L32 28l8 14 6-8 6 10 4-6" stroke="#6c7fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="56" cy="26" r="5" fill="#a5b4fc"/>
          <rect x="18" y="55" width="44" height="4" rx="2" fill="#d1d9ff"/>
          <circle cx="28" cy="42" r="2" fill="#6c7fff" opacity="0.5"/>
          <circle cx="52" cy="38" r="2" fill="#6c7fff" opacity="0.5"/>
        </svg>
      </div>
      <div class="title">功能开发中</div>
      <div class="subtitle">兼职模块正在加紧建设，敬请期待 ✨</div>
      <div class="tags">
        <span class="tag">职位匹配</span>
        <span class="tag">薪资查询</span>
        <span class="tag">快速接单</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

onMounted(() => {
  appStore.setPageTitle('兼职')
})
</script>

<style scoped lang="scss">
.dev-page {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7f8fc;
}

.dev-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 40px 32px;
}

.icon-wrap {
  margin-bottom: 4px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}

.title {
  font-size: 20px;
  font-weight: 700;
  color: #333;
  letter-spacing: 1px;
}

.subtitle {
  font-size: 14px;
  color: #888;
  text-align: center;
  line-height: 1.6;
}

.tags {
  display: flex;
  gap: 10px;
  margin-top: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.tag {
  padding: 5px 14px;
  border-radius: 20px;
  background: #e8ecff;
  color: #6c7fff;
  font-size: 12px;
  font-weight: 500;
}
</style>

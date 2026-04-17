<template>
  <div class="friend-layout">
    <!-- 子菜单 -->
    <div class="sub-menu">
      <div
        v-for="item in friendSubMenus"
        :key="item.path"
        class="sub-menu-item"
        :class="{ active: isActive(item.path) }"
        @click="handleSubMenuClick(item.path)"
      >
        {{ item.name }}
      </div>
    </div>

    <!-- 子路由内容 -->
    <div class="friend-content">
      <router-view @toast="$emit('toast', $event)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

defineEmits<{
  toast: [msg: string]
}>()

const friendSubMenus = [
  { name: '觅知音', path: 'mizhiyin' },
  { name: '悦目', path: 'yueyu' },
  { name: '诚意贴', path: 'chengyi' },
]

function isActive(path: string) {
  return route.path.endsWith(path)
}

function handleSubMenuClick(path: string) {
  router.push(path)
}
</script>

<style scoped lang="scss">
.friend-layout {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.sub-menu {
  display: flex;
  padding: 12px 20px;
  border-bottom: 1px solid #f0f0f0;
  background: #fff;
  flex-shrink: 0;
}

.sub-menu-item {
  padding: 6px 16px;
  margin-right: 12px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  border-radius: 16px;
  transition: all 0.3s;

  &:hover {
    background: #f5f5f5;
  }

  &.active {
    background: #f0f0f0;
    color: #1a1a1a;
    font-weight: 600;
  }
}

.friend-content {
  flex: 1;
  overflow-y: auto;
}
</style>

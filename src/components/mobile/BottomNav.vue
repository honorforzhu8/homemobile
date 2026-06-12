<template>
  <v-bottom-navigation
    :height="56"
    grow
    class="bottom-nav"
  >
    <!-- 千寻 -->
    <v-btn
      :active="isActive('/community')"
      to="/community"
      class="nav-item"
      :class="{ active: isActive('/community') }"
      variant="text"
    >
      <span class="nav-text">千寻</span>
    </v-btn>

    <!-- 心动 -->
    <v-btn
      :active="isActive('/career')"
      to="/career"
      class="nav-item"
      :class="{ active: isActive('/career') }"
      variant="text"
    >
      <span class="nav-text">心动</span>
    </v-btn>

    <!-- 荐 -->
    <v-btn
      :active="isActive('/')"
      to="/"
      class="nav-item"
      :class="{ active: isActive('/') }"
      variant="text"
    >
      <span class="nav-text">荐</span>
    </v-btn>

    <!-- 消息 -->
    <v-btn
      :active="isActive('/message')"
      to="/message"
      class="nav-item"
      :class="{ active: isActive('/message') }"
      variant="text"
    >
      <span class="nav-text">
        消息
        <span class="badge-dot"></span>
      </span>
    </v-btn>

    <!-- 我的 -->
    <v-btn
      :active="isActive('/discover')"
      to="/discover"
      class="nav-item"
      :class="{ active: isActive('/discover') }"
      variant="text"
    >
      <span class="nav-text">
        我的
        <span class="badge-dot"></span>
      </span>
    </v-btn>
  </v-bottom-navigation>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}
</script>

<style scoped lang="scss">
/* 底部栏整体样式 */
.bottom-nav {
  background-color: #F8F9FA !important;
  border-top: none !important;
  padding-bottom: env(safe-area-inset-bottom);

  /* 确保所有子元素垂直居中对齐 */
  :deep(.v-bottom-navigation__content) {
    display: flex;
    align-items: center;
    justify-content: space-around;
    height: 100%;
  }
}

/* 基础菜单项样式 */
.nav-item {
  color: #999999 !important;
  padding: 6px 16px !important;
  transition: all 0.2s ease !important;
  border-radius: 20px !important;
  height: 52px !important;
  flex: 1;
  max-width: 120px;

  :deep(.v-btn__content) {
    font-size: 14px;
    font-weight: 500;
    flex-direction: row !important;
    white-space: nowrap;
  }

  /* 悬停效果 */
  &:hover {
    background-color: rgba(0, 0, 0, 0.05) !important;
  }

  /* 选中态 */
  &.active {
    background-color: rgba(0, 0, 0, 0.08) !important;
    color: #333333 !important;
  }
}

/* 覆盖 Vuetify 默认激活样式 */
::deep(.v-btn--active > .v-btn__overlay) {
  opacity: 0 !important;
}

/* 红色圆点徽章 */
.nav-text {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.badge-dot {
  width: 6px;
  height: 6px;
  background-color: #ff3b30;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}
</style>

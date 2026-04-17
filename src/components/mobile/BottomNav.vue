<template>
  <v-bottom-navigation
    :height="56"
    grow
    class="bottom-nav"
  >
    <!-- 成家立业组合 -->
    <div class="brand-group">
      <!-- 成家 -->
      <v-btn
        :active="isActive('/community')"
        to="/community"
        class="nav-item brand-item"
        :class="{ active: isActive('/community') }"
        variant="text"
      >
        <span class="nav-text">成家</span>
      </v-btn>

      <!-- 立业 -->
      <v-btn
        :active="isActive('/career')"
        to="/career"
        class="nav-item brand-item"
        :class="{ active: isActive('/career') }"
        variant="text"
      >
        <span class="nav-text">立业</span>
      </v-btn>
    </div>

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

    <!-- 更多 -->
    <v-btn
      :active="isActive('/discover')"
      to="/discover"
      class="nav-item"
      :class="{ active: isActive('/discover') }"
      variant="text"
    >
      <span class="nav-text">
        更多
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

/* 成家立业组合容器 */
.brand-group {
  display: flex;
  align-items: center;
  background-color: #E8F4FD;
  border-radius: 20px;
  padding: 0 4px;
  gap: 4px;
}

/* 成家立业品牌样式 - 清透晴空蓝 */
.brand-item {
  background-color: transparent !important;
  color: #1A6FB5 !important;
  padding: 6px 12px !important;
  height: 46px !important;
  border-radius: 16px !important;
  transition: all 0.2s ease !important;

  /* 选中态 - 深蓝色背景 */
  &.active {
    background-color: #B8DDF8 !important;
  }

  :deep(.v-btn__content) {
    font-size: 14px;
    font-weight: 500;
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

  /* 选中态（非品牌项） */
  &.active:not(.brand-item) {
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

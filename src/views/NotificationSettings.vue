<template>
  <div class="notification-settings-view">
    <!-- 顶部返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">消息通知</span>
    </div>

    <!-- 消息通知设置内容 -->
    <div class="settings-content pa-4">
      <!-- 提醒消息 -->
      <section class="mb-6">
        <div class="section-title mb-3">
          <span class="title-marker"></span>
          <span class="text-subtitle-1 font-weight-bold">提醒消息</span>
          <span class="text-caption text-grey ml-2">(如果觉得打扰，可选择性关闭)</span>
        </div>

        <v-card flat class="rounded-lg">
          <v-list density="comfortable">
            <!-- 每日推荐嘉宾 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">每日推荐嘉宾</v-list-item-title>
                <v-list-item-subtitle class="text-caption">每日中午12点嘉宾推送提醒</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.dailyRecommend"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>

            <v-divider inset />

            <!-- 互动通知 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">互动通知</v-list-item-title>
                <v-list-item-subtitle class="text-caption">有人喜欢了你和新的访客提醒</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.interaction"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>

            <v-divider inset />

            <!-- 唠唠更新提醒 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">唠唠更新提醒</v-list-item-title>
                <v-list-item-subtitle class="text-caption">配对/喜欢/关注/同城的嘉宾发布了唠唠时提醒</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.momentUpdate"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>

            <v-divider inset />

            <!-- 动态消息 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">动态消息</v-list-item-title>
                <v-list-item-subtitle class="text-caption">动态收到了新的评论和点赞提醒</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.dynamic"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>

            <v-divider inset />

            <!-- 退出应用提醒 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">退出应用提醒</v-list-item-title>
                <v-list-item-subtitle class="text-caption">退出APP时，提醒还未浏览的精彩内容</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.exitApp"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </section>

      <!-- 重要消息 -->
      <section class="mb-6">
        <div class="section-title mb-3">
          <span class="title-marker"></span>
          <span class="text-subtitle-1 font-weight-bold">重要消息</span>
          <span class="text-caption text-grey ml-2">(强烈建议开启，否则将错过重要的配对消息)</span>
        </div>

        <v-card flat class="rounded-lg">
          <v-list density="comfortable">
            <!-- 互相喜欢 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">互相喜欢</v-list-item-title>
                <v-list-item-subtitle class="text-caption">互相喜欢配对成功后提醒</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.mutualLike"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>

            <v-divider inset />

            <!-- 聊天消息 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">聊天消息</v-list-item-title>
                <v-list-item-subtitle class="text-caption">配对成功的人给你发送的消息</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.chatMessage"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>

            <v-divider inset />

            <!-- 打招呼 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">打招呼</v-list-item-title>
                <v-list-item-subtitle class="text-caption">收到悄悄话消息提醒</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.greeting"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </section>

      <!-- 应用打开时 -->
      <section class="mb-6">
        <div class="section-title mb-3">
          <span class="title-marker"></span>
          <span class="text-subtitle-1 font-weight-bold">应用打开时</span>
        </div>

        <v-card flat class="rounded-lg">
          <v-list density="comfortable">
            <!-- 通知横幅 -->
            <v-list-item class="py-2">
              <v-list-item-content>
                <v-list-item-title class="text-body-1 font-weight-medium">通知横幅</v-list-item-title>
                <v-list-item-subtitle class="text-caption">收到消息时显示通知横幅</v-list-item-subtitle>
              </v-list-item-content>
              <template #append>
                <v-switch
                  v-model="settings.notificationBanner"
                  color="success"
                  density="compact"
                  hide-details
                />
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

// 通知设置状态
const settings = reactive({
  // 提醒消息
  dailyRecommend: true,
  interaction: true,
  momentUpdate: true,
  dynamic: true,
  exitApp: true,
  // 重要消息
  mutualLike: true,
  chatMessage: true,
  greeting: true,
  // 应用打开时
  notificationBanner: true,
})

function goBack() {
  router.back()
}

onMounted(() => {
  appStore.setPageTitle('消息通知')
})
</script>

<script lang="ts">
export default {
  name: 'NotificationSettingsView',
}
</script>

<style scoped lang="scss">
.notification-settings-view {
  min-height: 100%;
  background-color: #f5f5f5;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.settings-content {
  padding-bottom: 24px;
}

.section-title {
  display: flex;
  align-items: center;

  .title-marker {
    display: inline-block;
    width: 4px;
    height: 18px;
    background: linear-gradient(180deg, #4caf50 0%, #81c784 100%);
    border-radius: 2px;
    margin-right: 8px;
  }
}

.v-card {
  background-color: white;
}

:deep(.v-list-item__content) {
  padding: 4px 0;
}

:deep(.v-list-item-title) {
  color: #333;
  margin-bottom: 2px;
}

:deep(.v-list-item-subtitle) {
  color: #999;
}
</style>

<template>
  <div class="privacy-settings-view">
    <!-- 返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn
        icon
        variant="text"
        size="small"
        @click="goBack"
      >
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">隐私设置</span>
    </div>

    <!-- 通知与个性化 -->
    <div class="section-title px-4 pt-4 pb-2">
      <span class="text-subtitle-2 font-weight-medium">通知与个性化</span>
    </div>

    <v-card class="mx-4" flat>
      <v-list lines="two">
        <v-list-item>
          <v-list-item-title>接收个性化推送</v-list-item-title>
          <v-list-item-subtitle>开启后可接受到更合适您的内容</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.personalizedPush"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title>个性化配对聊天提示</v-list-item-title>
          <v-list-item-subtitle>开启后，系统将根据双方资料智能匹配你的配对聊天提示文案</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.chatTips"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title>智能灵感回复</v-list-item-title>
          <v-list-item-subtitle>开启后，系统根据双方资料和历史聊天智能推荐聊天提示文案</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.smartReply"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- 匹配偏好 -->
    <div class="section-title px-4 mt-4 mb-2">
      <span class="text-subtitle-2 font-weight-medium">匹配偏好</span>
    </div>

    <v-card class="mx-4" flat>
      <v-list lines="two">
        <v-list-item>
          <v-list-item-title>只接受异性喜欢</v-list-item-title>
          <template #append>
            <v-switch
              v-model="settings.oppositeGenderOnly"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title class="d-flex align-center">
            只把我推给我喜欢的人
            <v-chip size="x-small" color="warning" variant="flat" class="ml-2">VIP</v-chip>
          </v-list-item-title>
          <v-list-item-subtitle>开启后，你将只会被推荐给你已经点过喜欢的人，你尚未喜欢或无感的人不会在推荐中看到你</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.pushToLikedOnly"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title>智能过滤不合适嘉宾</v-list-item-title>
          <v-list-item-subtitle>开启后，将根据你既往喜欢过的人判断年龄、身高、学历等条件不符合你心意的嘉宾，并不在喜欢我的、最近来访列表中对你展示ta们</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.smartFilter"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- 屏蔽设置 -->
    <div class="section-title px-4 mt-4 mb-2">
      <span class="text-subtitle-2 font-weight-medium">屏蔽设置</span>
    </div>

    <v-card class="mx-4" flat>
      <v-list lines="two">
        <v-list-item>
          <v-list-item-title>屏蔽手机联系人</v-list-item-title>
          <v-list-item-subtitle>在成家中屏蔽你的手机通讯录好友</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.blockContacts"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item link @click="goToBlockedUsers">
          <v-list-item-title>屏蔽的用户</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item link @click="goToHiddenUsers">
          <v-list-item-title>不看ta的动态</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item link @click="goToKeywordBlock">
          <v-list-item-title>关键词屏蔽</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- 隐私控制 -->
    <div class="section-title px-4 mt-4 mb-2">
      <span class="text-subtitle-2 font-weight-medium">隐私控制</span>
    </div>

    <v-card class="mx-4" flat>
      <v-list lines="two">
        <v-list-item>
          <v-list-item-title>隐身</v-list-item-title>
          <v-list-item-subtitle>开启隐身后，你的资料不会被别人看到，也不会获得推荐。7天内只能开启一次隐身，请谨慎使用</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.stealthMode"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title>允许展示距离</v-list-item-title>
          <v-list-item-subtitle>开启后，可见与其他嘉宾的距离。关闭后，不再查看、也不再被他人查看距离信息</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.showDistance"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title>隐藏活跃时间</v-list-item-title>
          <v-list-item-subtitle>开启后，不再对他人展示你的活跃时间</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.hideActiveTime"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title>婚况对外展示</v-list-item-title>
          <v-list-item-subtitle>关闭后，不再对他人展示你的婚况，同时也不可见他人婚况</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.showMarriageStatus"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title>资料更新动态</v-list-item-title>
          <v-list-item-subtitle>开启后，资料更新将被推给合适的人</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.profileUpdateFeed"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item>
          <v-list-item-title>动态在【校友】展示</v-list-item-title>
          <v-list-item-subtitle>关闭后，你的动态将不会在家园-校友页面展示</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.showInAlumni"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- 产品功能 -->
    <div class="section-title px-4 mt-4 mb-2">
      <span class="text-subtitle-2 font-weight-medium">产品功能</span>
    </div>

    <v-card class="mx-4" flat>
      <v-list lines="two">
        <v-list-item>
          <v-list-item-title>合拍的人</v-list-item-title>
          <v-list-item-subtitle>可在合拍的人中推荐给其他人</v-list-item-subtitle>
          <template #append>
            <v-switch
              v-model="settings.compatiblePeople"
              color="success"
              hide-details
              density="compact"
            />
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- 其他 -->
    <div class="section-title px-4 mt-4 mb-2">
      <span class="text-subtitle-2 font-weight-medium">其他</span>
    </div>

    <v-card class="mx-4 mb-4" flat>
      <v-list lines="one">
        <v-list-item link @click="goToPermissionSettings">
          <v-list-item-title>系统权限管理</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>

        <v-divider inset />

        <v-list-item link @click="goToDeleteAccount">
          <v-list-item-title>账号注销</v-list-item-title>
          <template #append>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- 账号注销弹窗 -->
    <v-bottom-sheet v-model="showDeleteAccountModal" max-width="500">
      <v-card class="delete-account-modal">
        <!-- 标题区域 -->
        <div class="modal-content">
          <h3 class="modal-title">暂时不想用了？</h3>
          <p class="modal-subtitle">开启隐身，他人将不会看到你</p>

          <!-- 警告提示 -->
          <div class="warning-box">
            <span class="warning-icon">⚠️</span>
            <p class="warning-text">
              注销后，你的资料、配对与聊天记录都将清空，成家币等资产将清除，无法找回。
            </p>
          </div>

          <!-- 按钮区域 -->
          <div class="modal-actions">
            <v-btn
              block
              color="success"
              size="large"
              class="stealth-btn"
              @click="enableStealthMode"
            >
              开启隐身
            </v-btn>
            <v-btn
              variant="text"
              color="#333333"
              block
              class="delete-btn"
              @click="confirmDeleteAccount"
            >
              仍要注销
            </v-btn>
          </div>
        </div>
      </v-card>
    </v-bottom-sheet>
  </div>
</template>

<script setup lang="ts">
import { showToast } from '@/utils/toast'
import { reactive, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

const showDeleteAccountModal = ref(false)

const settings = reactive({
  // 通知与个性化
  personalizedPush: false,
  chatTips: false,
  smartReply: false,
  // 匹配偏好
  oppositeGenderOnly: false,
  pushToLikedOnly: false,
  smartFilter: true,
  // 屏蔽设置
  blockContacts: false,
  // 隐私控制
  stealthMode: false,
  showDistance: true,
  hideActiveTime: false,
  showMarriageStatus: true,
  profileUpdateFeed: true,
  showInAlumni: true,
  // 产品功能
  compatiblePeople: true,
})

function goToBlockedUsers() {
  router.push('/blocked-users')
}

function goToHiddenUsers() {
  router.push('/hidden-users')
}

function goToKeywordBlock() {
  router.push('/keyword-block')
}

function goToPermissionSettings() {
  // 系统权限管理 - 跳转到系统权限页面
  router.push('/system-permissions')
}

function goToDeleteAccount() {
  showDeleteAccountModal.value = true
}

function enableStealthMode() {
  settings.stealthMode = true
  showDeleteAccountModal.value = false
  showToast('已开启隐身模式')
}

function confirmDeleteAccount() {
  showDeleteAccountModal.value = false
  // 跳转到确认注销页面或执行注销逻辑
  router.push('/delete-account')
}

function goBack() {
  router.back()
}

onMounted(() => {
  appStore.setPageTitle('隐私设置')
})
</script>

<script lang="ts">
export default {
  name: 'PrivacySettingsView',
}
</script>

<style scoped lang="scss">
.privacy-settings-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.section-title {
  color: #666;
}

/* 账号注销弹窗样式 */
.delete-account-modal {
  border-radius: 20px 20px 0 0 !important;
  padding: 24px 16px 32px !important;
}

.modal-content {
  padding: 16px 0;
}

.modal-title {
  font-size: 20px !important;
  font-weight: 600 !important;
  color: #333333 !important;
  margin-bottom: 8px !important;
  line-height: 1.4 !important;
}

.modal-subtitle {
  font-size: 16px !important;
  color: #666666 !important;
  margin-bottom: 24px !important;
  line-height: 1.5 !important;
}

.warning-box {
  background-color: #FFF8E6 !important;
  border-radius: 8px !important;
  padding: 12px !important;
  margin-bottom: 32px !important;
  display: flex !important;
  align-items: flex-start !important;
}

.warning-icon {
  font-size: 18px !important;
  color: #FF9800 !important;
  margin-right: 8px !important;
  margin-top: 1px !important;
}

.warning-text {
  font-size: 14px !important;
  color: #666666 !important;
  line-height: 1.5 !important;
  flex: 1 !important;
}

.modal-actions {
  display: flex !important;
  flex-direction: column !important;
  gap: 16px !important;
}

.stealth-btn {
  height: 52px !important;
  border-radius: 26px !important;
  font-size: 16px !important;
  font-weight: 500 !important;
  background-color: #07C160 !important;
  color: white !important;
  box-shadow: none !important;
}

.delete-btn {
  font-size: 16px !important;
  font-weight: 500 !important;
  padding: 14px 0 !important;
}
</style>

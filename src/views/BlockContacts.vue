<template>
  <div class="block-contacts-view">
    <!-- 返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">熟人屏蔽</span>
    </div>

    <div class="content pa-4">
      <v-card class="mb-4" flat>
        <v-card-text class="text-center py-8">
          <v-icon size="64" color="grey-lighten-2">mdi-account-off-outline</v-icon>
          <div class="text-h6 mt-4">屏蔽手机联系人</div>
          <div class="text-body-2 text-grey mt-2">
            开启后，你的手机通讯录好友将不会在成家之恋中看到你
          </div>
        </v-card-text>
      </v-card>

      <v-card flat>
        <v-list lines="one">
          <v-list-item>
            <template #prepend>
              <v-icon color="primary">mdi-shield-account</v-icon>
            </template>
            <v-list-item-title>开启熟人屏蔽</v-list-item-title>
            <template #append>
              <v-switch
                v-model="blockEnabled"
                color="success"
                hide-details
                density="compact"
              />
            </template>
          </v-list-item>
        </v-list>
      </v-card>

      <div class="text-caption text-grey mt-4 px-2">
        提示：开启此功能后，系统会读取你的手机通讯录，但不会保存任何联系人信息。你的通讯录好友将无法在成家之恋中看到你的资料和动态。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

const blockEnabled = ref(false)

function goBack() {
  router.back()
}

onMounted(() => {
  appStore.setPageTitle('熟人屏蔽')
})
</script>

<script lang="ts">
export default {
  name: 'BlockContactsView',
}
</script>

<style scoped lang="scss">
.block-contacts-view {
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
</style>

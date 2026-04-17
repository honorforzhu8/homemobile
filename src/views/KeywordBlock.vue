<template>
  <div class="keyword-block-view">
    <!-- 返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">关键词屏蔽</span>
    </div>

    <div class="content pa-4">
      <v-card class="mb-4" flat>
        <v-card-text>
          <div class="text-body-2 mb-4">
            添加你不想看到的关键词，包含这些关键词的内容将被自动屏蔽
          </div>
          <v-text-field
            v-model="newKeyword"
            placeholder="输入关键词"
            variant="outlined"
            density="compact"
            hide-details
            append-inner-icon="mdi-plus"
            @click:append-inner="addKeyword"
            @keyup.enter="addKeyword"
          />
        </v-card-text>
      </v-card>

      <v-card flat>
        <v-card-title class="text-subtitle-2">已屏蔽关键词</v-card-title>
        <v-card-text>
          <v-chip
            v-for="(keyword, index) in blockedKeywords"
            :key="index"
            closable
            class="ma-1"
            color="primary"
            variant="outlined"
            @click:close="removeKeyword(index)"
          >
            {{ keyword }}
          </v-chip>
          <div v-if="blockedKeywords.length === 0" class="text-center text-grey py-4">
            暂无屏蔽关键词
          </div>
        </v-card-text>
      </v-card>

      <div class="text-caption text-grey mt-4 px-2">
        提示：添加关键词后，系统会自动屏蔽包含这些关键词的评论和动态内容。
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

const newKeyword = ref('')
const blockedKeywords = ref<string[]>([])

function addKeyword() {
  if (newKeyword.value.trim() && !blockedKeywords.value.includes(newKeyword.value.trim())) {
    blockedKeywords.value.push(newKeyword.value.trim())
    newKeyword.value = ''
  }
}

function removeKeyword(index: number) {
  blockedKeywords.value.splice(index, 1)
}

function goBack() {
  router.back()
}

onMounted(() => {
  appStore.setPageTitle('关键词屏蔽')
})
</script>

<script lang="ts">
export default {
  name: 'KeywordBlockView',
}
</script>

<style scoped lang="scss">
.keyword-block-view {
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

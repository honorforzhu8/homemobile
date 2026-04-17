<template>
  <div class="security-view">
    <!-- 返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">安全中心</span>
      <v-btn icon variant="text" size="small" class="ml-auto">
        <v-icon>mdi-headset</v-icon>
      </v-btn>
    </div>

    <!-- 安全中心头部卡片 -->
    <v-card class="security-hero mx-4 mt-4" flat>
      <div class="hero-content pa-4">
        <div class="hero-text">
          <h1 class="text-h4 font-weight-bold text-white">成家安全中心</h1>
          <p class="text-body-2 text-white text-opacity-80 mt-1">守护你的社交安全</p>
        </div>
        <div class="hero-shield">
          <v-icon size="80" color="white">mdi-shield-check</v-icon>
          <div class="shield-tags">
            <span class="shield-tag">隐私守护</span>
            <span class="shield-tag">行为规范</span>
            <span class="shield-tag">资料核验</span>
          </div>
        </div>
      </div>
    </v-card>

    <!-- 治理公示栏 -->
    <div class="section-title px-4 mt-4 mb-2 d-flex align-center">
      <span class="text-subtitle-2 font-weight-medium">治理公示栏</span>
      <v-icon size="small" color="grey" class="ml-1">mdi-help-circle-outline</v-icon>
    </div>

    <v-card class="mx-4" flat>
      <div class="governance-stats pa-4">
        <div class="stat-header d-flex align-center mb-4">
          <v-avatar color="success" size="40" class="mr-3">
            <v-icon color="white">mdi-hammer</v-icon>
          </v-avatar>
          <span class="text-body-1">2月累计处理账号(个)</span>
          <span class="text-h4 font-weight-bold ml-auto">2800</span>
        </div>
        <v-divider class="mb-4" />
        <v-row class="stat-details">
          <v-col cols="4" class="text-center">
            <div class="text-caption text-grey">暂时封禁</div>
            <div class="text-h5 font-weight-bold">809</div>
          </v-col>
          <v-col cols="4" class="text-center border-x">
            <div class="text-caption text-grey">永久封禁</div>
            <div class="text-h5 font-weight-bold">217</div>
          </v-col>
          <v-col cols="4" class="text-center">
            <div class="text-caption text-grey">警告</div>
            <div class="text-h5 font-weight-bold">1774</div>
          </v-col>
        </v-row>
      </div>
    </v-card>

    <!-- 安全工具 -->
    <div class="section-title px-4 mt-4 mb-2">
      <span class="text-subtitle-2 font-weight-medium">安全工具</span>
    </div>

    <v-card class="mx-4" flat>
      <v-row class="safety-tools pa-4" no-gutters>
        <v-col cols="6" class="tool-item pr-2">
          <div class="tool-card d-flex align-center pa-3" @click="goToBlockContacts">
            <v-avatar color="orange-lighten-4" size="40" class="mr-3">
              <v-icon color="orange-darken-2">mdi-account-off</v-icon>
            </v-avatar>
            <div>
              <div class="text-body-1 font-weight-medium">熟人屏蔽</div>
              <div class="text-caption text-grey">交友更自在</div>
            </div>
          </div>
        </v-col>
        <v-col cols="6" class="tool-item pl-2">
          <div class="tool-card d-flex align-center pa-3" @click="goToKeywordBlock">
            <v-avatar color="green-lighten-4" size="40" class="mr-3">
              <v-icon color="green-darken-2">mdi-leaf</v-icon>
            </v-avatar>
            <div>
              <div class="text-body-1 font-weight-medium">关键词屏蔽</div>
              <div class="text-caption text-grey">评论区更清净</div>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-card>

    <!-- 标签页内容 -->
    <v-tabs v-model="activeTab" class="mx-4 mt-4" color="success" grow>
      <v-tab value="special">专项行动</v-tab>
      <v-tab value="guide">交友指南</v-tab>
      <v-tab value="anti-fraud">反诈指南</v-tab>
    </v-tabs>

    <v-window v-model="activeTab" class="mx-4 mt-2">
      <v-window-item value="special">
        <v-list lines="three">
          <v-list-item v-for="(item, index) in specialActions" :key="index" link>
            <template #prepend>
              <v-avatar size="48" rounded="lg">
                <v-img :src="item.image" />
              </v-avatar>
            </template>
            <v-list-item-title class="text-body-1 font-weight-medium">{{ item.title }}</v-list-item-title>
            <v-list-item-subtitle class="d-flex align-center mt-1">
              <span class="text-caption text-grey">阅读量 {{ item.readCount }}</span>
              <span class="text-caption text-grey ml-4">{{ item.date }}发布</span>
            </v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </v-window-item>

      <v-window-item value="guide">
        <v-list lines="three">
          <v-list-item v-for="(item, index) in datingGuides" :key="index" link>
            <template #prepend>
              <v-avatar size="48" rounded="lg">
                <v-img :src="item.image" />
              </v-avatar>
            </template>
            <v-list-item-title class="text-body-1 font-weight-medium">{{ item.title }}</v-list-item-title>
            <v-list-item-subtitle class="d-flex align-center mt-1">
              <span class="text-caption text-grey">阅读量 {{ item.readCount }}</span>
              <span class="text-caption text-grey ml-4">{{ item.date }}发布</span>
            </v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </v-window-item>

      <v-window-item value="anti-fraud">
        <v-list lines="three">
          <v-list-item v-for="(item, index) in antiFraudGuides" :key="index" link>
            <template #prepend>
              <v-avatar size="48" rounded="lg">
                <v-img :src="item.image" />
              </v-avatar>
            </template>
            <v-list-item-title class="text-body-1 font-weight-medium">{{ item.title }}</v-list-item-title>
            <v-list-item-subtitle class="d-flex align-center mt-1">
              <span class="text-caption text-grey">阅读量 {{ item.readCount }}</span>
              <span class="text-caption text-grey ml-4">{{ item.date }}发布</span>
            </v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </v-window-item>
    </v-window>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

const activeTab = ref('special')

const specialActions = ref([
  {
    title: '成家之恋联手阿里云，建立用户安全"第二...',
    readCount: '1万+',
    date: '2024-04-02',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop',
  },
  {
    title: '成家之恋：从科技、制度、团队共建"安心...',
    readCount: '1万+',
    date: '2024-04-02',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop',
  },
  {
    title: '成家之恋通过"金标认证"社交安全获业内...',
    readCount: '1万+',
    date: '2024-04-02',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&h=100&fit=crop',
  },
])

const datingGuides = ref([
  {
    title: '如何识别虚假资料，保护个人隐私',
    readCount: '2万+',
    date: '2024-03-15',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop',
  },
  {
    title: '初次见面安全指南',
    readCount: '1.5万+',
    date: '2024-03-10',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop',
  },
])

const antiFraudGuides = ref([
  {
    title: '警惕婚恋诈骗，守护财产安全',
    readCount: '3万+',
    date: '2024-03-20',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&h=100&fit=crop',
  },
  {
    title: '常见网络诈骗手法揭秘',
    readCount: '2.5万+',
    date: '2024-03-18',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&h=100&fit=crop',
  },
])

function goBack() {
  router.back()
}

function goToBlockContacts() {
  router.push('/privacy-settings')
}

function goToKeywordBlock() {
  router.push('/keyword-block')
}

onMounted(() => {
  appStore.setPageTitle('安全中心')
})
</script>

<script lang="ts">
export default {
  name: 'SecurityView',
}
</script>

<style scoped lang="scss">
.security-view {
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

.security-hero {
  background: linear-gradient(135deg, #4caf50 0%, #81c784 100%);
  border-radius: 16px;
  overflow: hidden;
}

.hero-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hero-shield {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.shield-tags {
  position: absolute;
  top: -10px;
  right: -20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.shield-tag {
  font-size: 10px;
  color: #4caf50;
  background: white;
  padding: 2px 6px;
  border-radius: 8px;
  white-space: nowrap;
}

.section-title {
  color: #666;
}

.governance-stats {
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 12px;
}

.tool-card {
  background: #f5f5f5;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:active {
    transform: scale(0.98);
  }
}
</style>

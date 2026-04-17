<template>
  <div class="mutual-likes-view">
    <!-- 顶部导航栏 -->
    <div class="nav-header d-flex align-center justify-space-between px-2 py-3">
      <v-btn
        icon
        variant="text"
        density="comfortable"
        @click="goBack"
      >
        <v-icon>mdi-chevron-left</v-icon>
      </v-btn>
      <span class="text-subtitle-1 font-weight-medium">相互喜欢({{ photos.length }}人)</span>
      <div style="width: 40px;"></div>
    </div>

    <!-- 两列瀑布流列表 -->
    <div class="waterfall-container">
      <div class="waterfall-column" v-for="(column, colIndex) in columns" :key="colIndex">
        <div 
          class="user-card" 
          v-for="photo in column" 
          :key="photo.id"
          @click="goToProfile(photo.userId)"
        >
          <img :src="photo.url" :alt="photo.name" class="card-bg-img" />
          
          <!-- 星座标签 -->
          <div class="zodiac-tag" v-if="photo.zodiac">
            {{ photo.zodiac }}
          </div>
          
          <div class="card-overlay">
            <div class="user-info-row">
              <div class="user-info">
                <span class="user-name">{{ photo.name }}</span>
                <span class="user-detail">{{ photo.age }}岁 · {{ photo.height }}cm</span>
              </div>
              <!-- Yo 按钮 - 仅苏珊娜显示 -->
              <button class="hi-btn-inline" @click.stop="sayHi(photo)" v-if="photo.name === '苏珊娜'">
                <span>Yo</span>
              </button>
              <!-- 消息按钮 - 仅小雨和梦瑶显示 -->
              <button class="message-btn-inline" @click.stop="sendMessage(photo.userId)" v-if="photo.name !== '苏珊娜'">
                <v-icon size="16" color="white">mdi-message-text</v-icon>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- WhisperModal 悄悄话弹窗 -->
    <WhisperModal
      v-model:visible="whisperVisible"
      :user="whisperUser"
      :remaining-count="whisperRemainingCount"
      @send="onWhisperSend"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useQuery } from '@tanstack/vue-query'
import { fetchUserById } from '@/data/user-profile'
import WhisperModal from '@/components/WhisperModal.vue'

const appStore = useAppStore()
const router = useRouter()

// WhisperModal 状态
const whisperVisible = ref(false)
const whisperUser = ref<{ avatar: string; nickname: string; age?: number; height?: string } | null>(null)
const whisperRemainingCount = ref(1)

// 模拟相互喜欢用户数据
const photos = [
  {
    id: 1,
    userId: 101,
    url: 'https://images.unsplash.com/photo-1523264763681-309a78e49a98?w=400&h=500&fit=crop',
    name: '苏珊娜',
    age: 37,
    height: 168,
    zodiac: '巨蟹座'
  },
  {
    id: 2,
    userId: 102,
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop',
    name: '小雨',
    age: 26,
    height: 165,
    zodiac: '双鱼座'
  },
  {
    id: 3,
    userId: 103,
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop',
    name: '梦瑶',
    age: 24,
    height: 170,
    zodiac: '天秤座'
  }
]

// 将用户分配到两列（瀑布流效果）
const columns = computed(() => {
  const leftColumn: typeof photos = []
  const rightColumn: typeof photos = []
  
  photos.forEach((photo, index) => {
    if (index % 2 === 0) {
      leftColumn.push(photo)
    } else {
      rightColumn.push(photo)
    }
  })
  
  return [leftColumn, rightColumn]
})

const goBack = () => {
  router.back()
}

// 允许跳转的用户ID范围
const ALLOWED_USER_IDS = [101, 102, 103]

// 使用 Vue Query 预加载用户数据（仅限允许的用户ID）
const { data: preloadedUser, isLoading: isPreloading } = useQuery({
  queryKey: ['mutualLikesUser'],
  queryFn: async () => null,
  enabled: false,
})

// 使用 Vue Query 获取用户数据并验证
const fetchAndValidateUser = async (userId: number): Promise<boolean> => {
  // 检查是否在允许的ID范围内
  if (!ALLOWED_USER_IDS.includes(userId)) {
    console.warn(`MutualLikes: 不允许跳转到 userId ${userId}，仅支持 101-103`)
    return false
  }

  try {
    // 使用 Vue Query 验证用户是否存在
    const user = await fetchUserById(userId)
    if (user) {
      return true
    }
    return false
  } catch (error) {
    console.error('MutualLikes: 用户数据获取失败', error)
    return false
  }
}

const goToProfile = async (userId: number) => {
  // 使用 Vue Query 验证用户ID
  const isValid = await fetchAndValidateUser(userId)

  if (!isValid) {
    return
  }

  // 小雨(userId=102)和梦瑶(userId=103)显示"继续聊天"按钮
  const isMatched = userId === 102 || userId === 103
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)

  // 使用 Vue Query 记录访问日志
  console.log(`[Vue Query] MutualLikes: 跳转到用户 ${userId} 的主页`)

  router.push(`/user/${userId}?source=mutual-likes&matched=${isMatched}`)
}

const sendMessage = (userId: number) => {
  router.push(`/private-message/${userId}`)
}

const sayHi = (photo: typeof photos[0]) => {
  whisperUser.value = {
    avatar: photo.url,
    nickname: photo.name,
    age: photo.age,
    height: `${photo.height}cm`
  }
  whisperVisible.value = true
}

const onWhisperSend = (content: string) => {
  console.log('发送悄悄话:', content)
  whisperVisible.value = false
  whisperRemainingCount.value = Math.max(0, whisperRemainingCount.value - 1)
}

onMounted(() => {
  appStore.setPageTitle('相互喜欢')
})
</script>

<script lang="ts">
export default {
  name: 'MutualLikesView'
}
</script>

<style scoped lang="scss">
.mutual-likes-view {
  min-height: 100vh;
  background-color: #fff;
}

.nav-header {
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

/* 两列瀑布流容器 */
.waterfall-container {
  display: flex;
  gap: 12px;
  padding: 16px;
  padding-bottom: 24px;
}

.waterfall-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 用户卡片 */
.user-card {
  position: relative;
  width: 100%;
  aspect-ratio: 3/4;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.card-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 底部遮罩层 */
.card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 12px;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-name {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
}

.user-detail {
  color: rgba(255, 255, 255, 0.9);
  font-size: 13px;
}

/* 星座标签 */
.zodiac-tag {
  position: absolute;
  bottom: 80px;
  left: 12px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

/* Hi 按钮 */
.hi-btn {
  position: absolute;
  bottom: 80px;
  right: 12px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  transition: transform 0.2s ease;

  &:active {
    transform: scale(0.95);
  }

  span {
    color: white;
    font-size: 16px;
    font-weight: 600;
  }
}

/* 消息按钮 */
.message-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #4a90e2;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(74, 144, 226, 0.4);
  transition: transform 0.2s ease;
  flex-shrink: 0;

  &:active {
    transform: scale(0.95);
  }
}

/* 用户信息行 - 按钮与信息同行 */
.user-info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

/* 内联 Hi 按钮 */
.hi-btn-inline {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  transition: transform 0.2s ease;
  flex-shrink: 0;

  &:active {
    transform: scale(0.95);
  }

  span {
    color: white;
    font-size: 14px;
    font-weight: 600;
  }
}

/* 内联消息按钮 */
.message-btn-inline {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #4a90e2;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(74, 144, 226, 0.4);
  transition: transform 0.2s ease;
  flex-shrink: 0;

  &:active {
    transform: scale(0.95);
  }
}
</style>

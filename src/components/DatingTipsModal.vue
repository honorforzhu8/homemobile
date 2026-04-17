<template>
  <v-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    max-width="400"
    scrollable
  >
    <v-card class="dating-tips-modal">
      <!-- 顶部标题区 -->
      <div class="modal-header">
        <h2 class="modal-title">亲宝脱单秘籍</h2>
        <v-btn
          icon
          variant="text"
          size="small"
          class="close-btn"
          @click="closeModal"
        >
          <v-icon color="white">mdi-close</v-icon>
        </v-btn>
      </div>

      <v-card-text class="modal-body">
        <!-- 任务列表 -->
        <div class="task-list">
          <div
            v-for="task in tasks"
            :key="task.id"
            class="task-item"
          >
            <div class="task-content">
              <div class="task-title">{{ task.title }}</div>
              <div class="task-subtitle">
                <v-icon
                  :color="task.iconColor"
                  size="16"
                  class="task-icon"
                >
                  {{ task.icon }}
                </v-icon>
                {{ task.subtitle }}
              </div>
            </div>
            <v-btn
              :color="task.btnColor || 'grey-darken-3'"
              variant="flat"
              size="small"
              rounded="pill"
              class="task-btn"
              @click="handleTask(task)"
            >
              {{ task.btnText }}
            </v-btn>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const router = useRouter()

const tasks = [
  {
    id: 1,
    title: '完成四重认证',
    subtitle: '可以和喜欢的嘉宾聊天',
    icon: 'mdi-emoticon-happy-outline',
    iconColor: 'warning',
    btnText: '去完成',
    action: 'verify'
  },
  {
    id: 2,
    title: '关注成家之恋「上海」公众号',
    subtitle: '再看2位嘉宾',
    icon: 'mdi-account-multiple',
    iconColor: 'success',
    btnText: '去完成',
    action: 'follow'
  },
  {
    id: 3,
    title: '关注官方订阅号获取优质嘉宾文章推送',
    subtitle: '再看2位嘉宾',
    icon: 'mdi-account-multiple',
    iconColor: 'success',
    btnText: '去完成',
    action: 'subscribe'
  },
  {
    id: 4,
    title: '邀请好友得成家币',
    subtitle: '最高+190成家币，邀请越多奖励越多',
    icon: 'mdi-currency-usd-circle',
    iconColor: 'warning',
    btnText: '去邀请',
    btnColor: 'grey-darken-3',
    action: 'invite'
  },
  {
    id: 5,
    title: '更新标签',
    subtitle: '常更新资料更容易收到喜欢哦',
    icon: 'mdi-emoticon-happy-outline',
    iconColor: 'warning',
    btnText: '去完成',
    action: 'update-tags'
  }
]

const closeModal = () => {
  emit('update:modelValue', false)
}

const handleTask = (task: typeof tasks[0]) => {
  closeModal()
  switch (task.action) {
    case 'verify':
      router.push('/verify')
      break
    case 'invite':
      router.push('/invite-friends')
      break
    case 'update-tags':
      router.push('/tag-select')
      break
    default:
      console.log('Task action:', task.action)
  }
}
</script>

<script lang="ts">
export default {
  name: 'DatingTipsModal'
}
</script>

<style scoped lang="scss">
.dating-tips-modal {
  border-radius: 16px;
  overflow: hidden;
}

.modal-header {
  background: linear-gradient(135deg, #4db6ac 0%, #00897b 100%);
  padding: 20px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}

.modal-title {
  color: white;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.close-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
}

.modal-body {
  padding: 16px;
  background: #f5f5f7;
}

.task-list {
  background: white;
  border-radius: 12px;
  padding: 8px 0;
}

.task-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.task-content {
  flex: 1;
  margin-right: 12px;
}

.task-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
  line-height: 1.4;
}

.task-subtitle {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #999;
}

.task-icon {
  flex-shrink: 0;
}

.task-btn {
  min-width: 72px;
  font-size: 13px;
  font-weight: 500;
}
</style>

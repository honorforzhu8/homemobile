<template>
  <div class="feedback-box-view">
    <!-- 顶部返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">帮助与客服</span>
    </div>

    <!-- 意见箱内容 -->
    <div class="feedback-content pa-4">
      <!-- 欢迎语 -->
      <v-card class="mb-4 welcome-card" flat>
        <v-card-text class="pa-4 text-center">
          <v-icon color="primary" size="48" class="mb-3">mdi-message-text-heart</v-icon>
          <h3 class="text-h6 font-weight-bold mb-2">欢迎来到亲宝意见箱</h3>
          <p class="text-body-2 text-grey-darken-1">
            您的每一条建议都是我们进步的动力<br>
            无论是功能建议、使用体验还是遇到的问题<br>
            都欢迎告诉我们
          </p>
        </v-card-text>
      </v-card>

      <!-- 反馈类型选择 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          选择反馈类型
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-chip-group
            v-model="feedbackType"
            selected-class="primary"
            column
          >
            <v-chip
              v-for="type in feedbackTypes"
              :key="type.value"
              :value="type.value"
              variant="outlined"
              filter
            >
              <v-icon start size="18">{{ type.icon }}</v-icon>
              {{ type.label }}
            </v-chip>
            <v-chip
              variant="outlined"
              color="primary"
              @click="openAddTypeDialog"
            >
              <v-icon start size="18">mdi-plus</v-icon>
              添加
            </v-chip>
          </v-chip-group>
        </v-card-text>
      </v-card>

      <!-- 反馈内容输入 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          详细描述
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-textarea
            v-model="feedbackContent"
            placeholder="请详细描述您的建议或遇到的问题，我们会认真阅读每一条反馈..."
            variant="outlined"
            rows="5"
            counter="500"
            maxlength="500"
            hide-details="auto"
            class="mb-3"
          />
          <div class="text-caption text-grey">
            已输入 {{ feedbackContent.length }} 字，最多 500 字
          </div>
        </v-card-text>
      </v-card>

      <!-- 图片/视频上传 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          上传图片/视频（选填）
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="d-flex flex-wrap gap-2">
            <div
              v-for="(file, index) in uploadedFiles"
              :key="index"
              class="image-preview-wrapper"
            >
              <div v-if="file.type === 'image'" class="preview-container">
                <v-img
                  :src="file.url"
                  width="80"
                  height="80"
                  cover
                  class="rounded-lg image-preview"
                />
              </div>
              <div v-else class="video-preview rounded-lg">
                <v-icon color="white" size="24">mdi-play-circle</v-icon>
                <video
                  v-if="file.url"
                  :src="file.url"
                  class="d-none"
                />
              </div>
              <v-btn
                icon
                size="x-small"
                color="error"
                class="delete-btn"
                @click="removeFile(index)"
              >
                <v-icon size="14">mdi-close</v-icon>
              </v-btn>
            </div>
            <v-btn
              v-if="uploadedFiles.length < 4"
              variant="outlined"
              width="80"
              height="80"
              class="upload-btn rounded-lg"
              @click="triggerUpload"
            >
              <v-icon size="24">mdi-camera-plus</v-icon>
              <span class="text-caption mt-1">{{ uploadedFiles.length }}/4</span>
            </v-btn>
          </div>
          <input
            ref="fileInput"
            type="file"
            accept="image/*,video/*"
            multiple
            style="display: none"
            @change="handleFileChange"
          />
          <p class="text-caption text-grey mt-2">
            最多可上传4个文件，图片不超过5MB，视频不超过50MB
          </p>
        </v-card-text>
      </v-card>

      <!-- 联系方式 -->
      <v-card class="mb-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3 px-4">
          联系方式（选填）
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-text-field
            v-model="contactInfo"
            placeholder="请输入手机号或邮箱，方便我们回复您"
            variant="outlined"
            hide-details
          />
          <p class="text-caption text-grey mt-2">
            留下联系方式，我们可以更好地跟进您的问题
          </p>
        </v-card-text>
      </v-card>

      <!-- 历史反馈 -->
      <v-card class="mb-4" flat @click="showHistory = true">
        <v-card-text class="pa-4 d-flex align-center justify-space-between">
          <div class="d-flex align-center">
            <v-icon color="primary" class="mr-3">mdi-history</v-icon>
            <span class="text-body-1 font-weight-medium">我的反馈历史</span>
          </div>
          <div class="d-flex align-center">
            <v-chip v-if="unreadReplyCount > 0" color="error" size="small" class="mr-2">
              {{ unreadReplyCount }}条回复
            </v-chip>
            <v-icon color="grey" size="small">mdi-chevron-right</v-icon>
          </div>
        </v-card-text>
      </v-card>

      <!-- 提交按钮 -->
      <v-btn
        color="primary"
        size="large"
        block
        :disabled="!canSubmit"
        :loading="isSubmitting"
        class="submit-btn mb-4"
        @click="submitFeedback"
      >
        提交反馈
      </v-btn>

      <!-- 提示信息 -->
      <p class="text-caption text-grey text-center">
        提交反馈即表示您同意我们的<a href="#" @click.prevent="showServiceTerms">服务条款</a>
      </p>
    </div>

    <!-- 历史反馈对话框 -->
    <v-dialog v-model="showHistory" max-width="500" scrollable>
      <v-card>
        <v-card-title class="text-h6 font-weight-bold pa-4">
          反馈历史
          <v-btn icon variant="text" size="small" class="float-right" @click="showHistory = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-0">
          <div v-if="feedbackHistory.length === 0" class="empty-history pa-8 text-center">
            <v-icon color="grey" size="48" class="mb-2">mdi-inbox-outline</v-icon>
            <p class="text-body-2 text-grey">暂无反馈记录</p>
          </div>
          <v-list v-else lines="two">
            <v-list-item
              v-for="(item, index) in feedbackHistory"
              :key="index"
              class="py-3"
            >
              <template #prepend>
                <v-avatar :color="getStatusColor(item.status)" size="40">
                  <v-icon color="white" size="20">{{ getStatusIcon(item.status) }}</v-icon>
                </v-avatar>
              </template>
              <v-list-item-title class="font-weight-medium mb-1">
                {{ item.type }}
                <v-chip
                  v-if="item.status === 'replied' && !item.isRead"
                  color="error"
                  size="x-small"
                  class="ml-2"
                >
                  新回复
                </v-chip>
              </v-list-item-title>
              <v-list-item-subtitle class="text-truncate-2">
                {{ item.content }}
              </v-list-item-subtitle>
              <template #append>
                <div class="text-right">
                  <div class="text-caption text-grey">{{ item.date }}</div>
                  <v-btn
                    v-if="item.status === 'replied'"
                    variant="text"
                    size="small"
                    color="primary"
                    @click="viewReply(item)"
                  >
                    查看回复
                  </v-btn>
                </div>
              </template>
            </v-list-item>
          </v-list>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- 回复详情对话框 -->
    <v-dialog v-model="showReplyDetail" max-width="500">
      <v-card v-if="selectedFeedback">
        <v-card-title class="text-h6 font-weight-bold pa-4">
          反馈详情
          <v-btn icon variant="text" size="small" class="float-right" @click="showReplyDetail = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="mb-4">
            <div class="text-caption text-grey mb-1">我的反馈</div>
            <div class="text-body-2 text-grey-darken-1">{{ selectedFeedback.content }}</div>
          </div>
          <div class="reply-box pa-3 rounded-lg">
            <div class="text-caption text-primary mb-1">亲宝回复</div>
            <div class="text-body-2 text-grey-darken-1">{{ selectedFeedback.reply }}</div>
            <div class="text-caption text-grey mt-2 text-right">{{ selectedFeedback.replyDate }}</div>
          </div>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-btn color="primary" block @click="showReplyDetail = false">知道了</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 提交成功提示 -->
    <v-snackbar v-model="showSuccess" color="success" timeout="3000">
      <v-icon class="mr-2">mdi-check-circle</v-icon>
      反馈提交成功，我们会尽快处理
    </v-snackbar>

    <!-- 添加自定义类型对话框 -->
    <v-dialog v-model="showAddTypeDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6 font-weight-bold pa-4">
          添加反馈类型
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <v-text-field
            v-model="newTypeName"
            placeholder="请输入类型名称"
            variant="outlined"
            hide-details
            maxlength="10"
            counter
          />
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-btn variant="text" @click="showAddTypeDialog = false">取消</v-btn>
          <v-btn color="primary" variant="flat" @click="addNewType">添加</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

// 反馈类型
const feedbackTypes = ref([
  { value: 'feature', label: '功能建议', icon: 'mdi-lightbulb-outline' },
  { value: 'bug', label: '问题反馈', icon: 'mdi-bug-outline' },
  { value: 'experience', label: '使用体验', icon: 'mdi-emoticon-outline' },
  { value: 'complaint', label: '投诉举报', icon: 'mdi-alert-circle-outline' },
])

// 添加自定义类型对话框
const showAddTypeDialog = ref(false)
const newTypeName = ref('')

function openAddTypeDialog() {
  newTypeName.value = ''
  showAddTypeDialog.value = true
}

function addNewType() {
  if (newTypeName.value.trim()) {
    feedbackTypes.value.push({
      value: `custom_${Date.now()}`,
      label: newTypeName.value.trim(),
      icon: 'mdi-tag-outline',
    })
    showAddTypeDialog.value = false
    newTypeName.value = ''
  }
}

// 表单数据
const feedbackType = ref('')
const feedbackContent = ref('')
const contactInfo = ref('')
const uploadedFiles = ref<Array<{ url: string; type: 'image' | 'video' }>>([])
const fileInput = ref<HTMLInputElement | null>(null)
const isSubmitting = ref(false)
const showSuccess = ref(false)
const showHistory = ref(false)
const showReplyDetail = ref(false)
const selectedFeedback = ref<any>(null)

// 反馈历史（示例数据）
const feedbackHistory = ref([
  {
    type: '功能建议',
    content: '希望增加视频聊天功能，这样可以更真实地了解对方...',
    date: '2025-03-08',
    status: 'replied',
    isRead: false,
    reply: '感谢您的建议！视频聊天功能正在开发中，预计将在下个版本上线，敬请期待！',
    replyDate: '2025-03-09 10:30',
  },
  {
    type: '问题反馈',
    content: '有时候消息发送会卡住，需要重新进入app才能看到发送成功...',
    date: '2025-02-20',
    status: 'replied',
    isRead: true,
    reply: '非常抱歉给您带来不便。这个问题我们已修复，请更新到最新版本体验。',
    replyDate: '2025-02-21 14:20',
  },
  {
    type: '使用体验',
    content: '整体体验不错，匹配推荐挺精准的，希望能继续保持！',
    date: '2025-01-15',
    status: 'pending',
  },
])

// 未读回复数量
const unreadReplyCount = computed(() => {
  return feedbackHistory.value.filter(item => item.status === 'replied' && !item.isRead).length
})

// 是否可以提交
const canSubmit = computed(() => {
  return feedbackType.value && feedbackContent.value.trim().length >= 10
})

function goBack() {
  router.back()
}

function triggerUpload() {
  fileInput.value?.click()
}

function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement
  const files = target.files
  if (!files) return

  Array.from(files).forEach(file => {
    if (uploadedFiles.value.length >= 4) return

    const isVideo = file.type.startsWith('video/')
    const maxSize = isVideo ? 50 * 1024 * 1024 : 5 * 1024 * 1024
    const maxSizeText = isVideo ? '50MB' : '5MB'

    if (file.size > maxSize) {
      appStore.showToast(`${isVideo ? '视频' : '图片'}大小不能超过${maxSizeText}`)
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      uploadedFiles.value.push({
        url: e.target?.result as string,
        type: isVideo ? 'video' : 'image',
      })
    }
    reader.readAsDataURL(file)
  })

  // 清空input，允许重复选择相同文件
  target.value = ''
}

function removeFile(index: number) {
  uploadedFiles.value.splice(index, 1)
}

async function submitFeedback() {
  if (!canSubmit.value) return

  isSubmitting.value = true

  // 模拟提交
  await new Promise(resolve => setTimeout(resolve, 1500))

  // 添加到历史记录
  feedbackHistory.value.unshift({
    type: feedbackTypes.value.find(t => t.value === feedbackType.value)?.label || '其他',
    content: feedbackContent.value,
    date: new Date().toISOString().split('T')[0],
    status: 'pending',
  })

  // 重置表单
  feedbackType.value = ''
  feedbackContent.value = ''
  contactInfo.value = ''
  uploadedFiles.value = []

  isSubmitting.value = false
  showSuccess.value = true
}

function viewReply(item: any) {
  selectedFeedback.value = item
  item.isRead = true
  showReplyDetail.value = true
}

function getStatusColor(status: string) {
  const colors: Record<string, string> = {
    pending: 'warning',
    processing: 'info',
    replied: 'success',
  }
  return colors[status] || 'grey'
}

function getStatusIcon(status: string) {
  const icons: Record<string, string> = {
    pending: 'mdi-clock-outline',
    processing: 'mdi-progress-clock',
    replied: 'mdi-check',
  }
  return icons[status] || 'mdi-help'
}

function showServiceTerms() {
  appStore.showToast('服务条款页面开发中')
}

onMounted(() => {
  appStore.setPageTitle('帮助与客服')
})
</script>

<script lang="ts">
export default {
  name: 'FeedbackBoxView',
}
</script>

<style scoped lang="scss">
.feedback-box-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 24px;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.welcome-card {
  background: linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%);
}

.gap-2 {
  gap: 8px;
}

.image-preview-wrapper {
  position: relative;

  .delete-btn {
    position: absolute;
    top: -4px;
    right: -4px;
    width: 20px;
    height: 20px;
    min-width: 20px;
  }
}

.preview-container {
  width: 80px;
  height: 80px;
}

.video-preview {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #455a64 0%, #37474f 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-btn {
  border-style: dashed;
  flex-direction: column;
}

.submit-btn {
  border-radius: 8px;
}

.reply-box {
  background-color: #e3f2fd;
}

.empty-history {
  color: #999;
}

.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

:deep(.v-chip-group) {
  .v-chip {
    margin: 4px;
  }
}
</style>

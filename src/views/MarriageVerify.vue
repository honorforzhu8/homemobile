<template>
  <div class="marriage-verify-view">
    <!-- 顶部导航 -->
    <v-app-bar elevation="0" color="white" height="56">
      <template #prepend>
        <v-btn icon="mdi-arrow-left" variant="text" @click="goBack" />
      </template>
      <template #title>
        <span class="page-title">婚姻认证</span>
      </template>
    </v-app-bar>

    <!-- 说明 -->
    <div class="info-banner">
      <v-icon color="primary" size="20">mdi-information</v-icon>
      <span>请上传您的婚姻状况证明材料，认证后将在个人资料中显示</span>
    </div>

    <!-- 当前选择 -->
    <div class="current-section">
      <div class="section-label">当前婚姻状况</div>
      <div class="status-options">
        <div
          v-for="item in marriageOptions"
          :key="item"
          :class="['status-item', { active: selected === item }]"
          @click="selectStatus(item)"
        >
          <v-icon
            :color="selected === item ? 'success' : 'grey'"
            :icon="selected === item ? 'mdi-radiobox-marked' : 'mdi-radiobox-blank'"
          />
          <span>{{ item }}</span>
        </div>
      </div>
    </div>

    <!-- 上传证明材料 -->
    <div class="upload-section">
      <div class="section-label">上传证明材料</div>
      <div class="upload-area" @click="triggerUpload">
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          style="display: none"
          @change="handleFileUpload"
        >
        <template v-if="uploadedImage">
          <img :src="uploadedImage" class="preview-image" />
          <div class="change-overlay">
            <v-icon color="white">mdi-camera</v-icon>
            <span>更换照片</span>
          </div>
        </template>
        <template v-else>
          <v-icon size="48" color="grey-lighten-1">mdi-cloud-upload-outline</v-icon>
          <p class="upload-hint">点击上传婚姻证明</p>
          <p class="upload-tip">如：离婚证、结婚证首页等</p>
        </template>
      </div>
    </div>

    <!-- 提示说明 -->
    <div class="tips-section">
      <div class="section-label">认证说明</div>
      <ul class="tips-list">
        <li>请确保证件照片清晰、完整</li>
        <li>证件信息需与填写内容一致</li>
        <li>认证通过后将显示认证标识</li>
        <li>您的证件信息将被严格保密</li>
      </ul>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-actions">
      <v-btn
        color="success"
        rounded
        size="large"
        block
        :disabled="!selected || !uploadedImage"
        @click="submitVerify"
      >
        提交认证
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const selected = ref('')
const uploadedImage = ref('')
const fileInput = ref<HTMLInputElement>()

// 婚姻状况选项
const marriageOptions = ['未婚', '离异', '丧偶']

// 如果有传入的当前值，默认选中
if (route.query.current) {
  selected.value = route.query.current as string
}

const selectStatus = (item: string) => {
  selected.value = item
  // 如果选择未婚，跳转到单身承诺函
  if (item === '未婚') {
    router.push('/single-commitment')
  }
}

const triggerUpload = () => {
  fileInput.value?.click()
}

const handleFileUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    // 模拟上传，生成预览
    const reader = new FileReader()
    reader.onload = (e) => {
      uploadedImage.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

const submitVerify = () => {
  // 模拟提交认证
  alert('认证申请已提交，请等待审核')
  // 返回并传递选择的状态
  sessionStorage.setItem('selectedMarriage', selected.value)
  router.back()
}

const goBack = () => {
  router.back()
}
</script>

<style scoped lang="scss">
.marriage-verify-view {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #191919;
}

.info-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #e3f2fd;
  margin: 12px 16px;
  border-radius: 8px;

  span {
    flex: 1;
    font-size: 13px;
    color: #1976d2;
    line-height: 1.5;
  }
}

.current-section,
.upload-section,
.tips-section {
  background: #fff;
  margin-bottom: 12px;
}

.section-label {
  padding: 16px 16px 12px;
  font-size: 15px;
  font-weight: 600;
  color: #191919;
}

.status-options {
  padding: 0 16px 16px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #f5f5f5;
  border-radius: 8px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:last-child {
    margin-bottom: 0;
  }

  &:active {
    background: #e8f5e9;
  }

  &.active {
    background: #e8f5e9;
    border: 1px solid #4caf50;
  }

  span {
    font-size: 15px;
    color: #333;
  }
}

.upload-area {
  margin: 0 16px 16px;
  height: 200px;
  border: 2px dashed #e0e0e0;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.2s;

  &:hover {
    border-color: #4caf50;
    background: #f1f8e9;
  }

  .upload-hint {
    margin-top: 12px;
    font-size: 15px;
    color: #666;
  }

  .upload-tip {
    margin-top: 4px;
    font-size: 12px;
    color: #999;
  }

  .preview-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .change-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;

    span {
      color: white;
      font-size: 14px;
    }
  }
}

.tips-list {
  padding: 0 16px 16px;
  margin: 0;
  list-style: none;

  li {
    position: relative;
    padding-left: 16px;
    margin-bottom: 8px;
    font-size: 14px;
    color: #666;
    line-height: 1.6;

    &::before {
      content: '•';
      position: absolute;
      left: 0;
      color: #999;
    }
  }
}

.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: #fff;
  border-top: 1px solid #e0e0e0;
}
</style>

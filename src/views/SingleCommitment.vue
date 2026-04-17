<template>
  <div class="single-commitment-view">
    <div class="header-bar">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1 class="page-title">单身承诺函</h1>
      <div class="placeholder"></div>
    </div>

    <div class="container">
      <!-- 第一部分：签署单身函 -->
      <div class="section">
        <h3 class="section-title">一、签署单身承诺函</h3>
        <div class="subtitle">为营造真实、健康、严肃的交友环境</div>

        <!-- 承诺函内容 -->
        <div 
          class="content-box" 
          ref="contentRef"
          @scroll="handleScroll"
        >
          <h4>承诺内容</h4>
          <p>1. 本人郑重承诺：当前处于<strong>单身无配偶、无稳定恋爱关系</strong>状态，不存在婚姻关系、事实婚姻、重婚、隐婚等情况。</p>
          <p>2. 本人在平台所填写的资料、照片、身份、婚姻状态均真实有效，无伪造、隐瞒、欺骗行为。</p>
          <p>3. 本人承诺在交友过程中遵守公序良俗，不进行欺诈、骚扰、低俗、诈骗等违规行为。</p>
          <p>4. 本人已知晓：若承诺不实，平台有权依据规则限制聊天、推荐、账号封禁等处理。</p>

          <h4>相关法律法规依据</h4>
          <p>1. 《中华人民共和国民法典》第一百四十三条：具备下列条件的民事法律行为有效：（一）行为人具有相应的民事行为能力；（二）意思表示真实；（三）不违反法律、行政法规的强制性规定，不违背公序良俗。</p>
          <p>2. 《中华人民共和国民法典》第一千零四十二条：禁止包办、买卖婚姻和其他干涉婚姻自由的行为。禁止借婚姻索取财物。禁止重婚。禁止有配偶者与他人同居。</p>
          <p>3. 《中华人民共和国网络安全法》第二十四条：网络运营者为用户提供信息发布、即时通讯等服务，在与用户签订协议或者确认提供服务时，应当要求用户提供真实身份信息。</p>
          <p>4. 《互联网用户账号信息管理规定》：互联网平台应当要求用户提供真实身份信息，对虚假、冒用账号依法处置。</p>
          <p>5. 《中华人民共和国个人信息保护法》：处理个人信息应当遵循合法、正当、必要和诚信原则，不得通过误导、欺诈、胁迫等方式处理个人信息。</p>
          <p>6. 如提供虚假信息并对他人造成财产损失、精神损害，将依法承担民事赔偿责任；涉嫌犯罪的，移交公安机关处理。</p>

          <h4>法律效力</h4>
          <p>本人已认真阅读并完全理解以上条款，自愿签署本承诺函，该承诺自签署之日起生效，并作为平台服务协议的有效组成部分，具有合同约束力。</p>

          <div class="scroll-hint" v-if="!hasScrolledToBottom">
            <span>请向上滚动阅读全部内容</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 5v14M5 12l7 7 7-7"/>
            </svg>
          </div>
        </div>

        <!-- 协议同意 -->
        <div class="check-row">
          <label class="checkbox-label" :class="{ disabled: !hasScrolledToBottom }">
            <input 
              type="checkbox" 
              v-model="isAgreed" 
              :disabled="!hasScrolledToBottom"
            />
            <span class="checkmark"></span>
            <span class="label-text">我已阅读并同意以上《单身承诺函》及法律法规条款</span>
          </label>
        </div>
      </div>

      <!-- 第二部分：上传资料证明 -->
      <div class="section" v-if="isAgreed && !isSigned">
        <h3 class="section-title">二、上传资料证明</h3>
        <div class="upload-section">
          <h4 class="upload-title">上传证明材料（可选）</h4>
          <p class="upload-tip">可上传离婚证、丧偶证明等辅助材料，提升可信度</p>
          
          <div class="upload-area" @click="triggerUpload" v-if="!uploadedImage">
            <input 
              type="file" 
              ref="fileInputRef"
              accept="image/*"
              @change="handleFileChange"
              style="display: none;"
            />
            <div class="upload-placeholder">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21,15 16,10 5,21"/>
              </svg>
              <span>点击上传证明图片</span>
            </div>
          </div>

          <div class="preview-area" v-else>
            <img :src="uploadedImage" alt="上传的证明" class="preview-image" />
            <button class="remove-btn" @click="removeImage">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <!-- 上传进度 -->
          <div class="upload-progress" v-if="isUploading">
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: uploadProgress + '%' }"></div>
            </div>
            <span class="progress-text">上传中... {{ uploadProgress }}%</span>
          </div>
        </div>
      </div>

      <!-- 签署按钮 -->
      <button 
        class="btn sign-btn" 
        :disabled="!isAgreed || isSigned"
        @click="handleSign"
      >
        <span v-if="isSigned">已签署</span>
        <span v-else>确认签署</span>
      </button>

      <!-- 签署成功 -->
      <div class="success-box" v-if="isSigned">
        <div class="success-icon">✓</div>
        <h3>签署成功</h3>
        <p>单身承诺已生效，感谢您的诚信与支持</p>
        <p class="sign-time">签署时间：{{ signTime }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()

// 状态
const hasScrolledToBottom = ref(false)
const isAgreed = ref(false)
const isSigned = ref(false)
const signTime = ref('')
const uploadedImage = ref<string | null>(null)
const isUploading = ref(false)
const uploadProgress = ref(0)

// Refs
const contentRef = ref<HTMLElement>()
const fileInputRef = ref<HTMLInputElement>()

// 初始化
onMounted(() => {
  appStore.setPageTitle('单身承诺函')
  
  // 检查是否已签署
  const signed = localStorage.getItem('single_commitment_signed')
  if (signed) {
    isSigned.value = true
    signTime.value = localStorage.getItem('single_commitment_time') || ''
    isAgreed.value = true
  }
})

// 滚动检测
function handleScroll() {
  if (!contentRef.value) return
  
  const { scrollTop, scrollHeight, clientHeight } = contentRef.value
  // 允许一定误差
  if (scrollHeight - scrollTop <= clientHeight + 20) {
    hasScrolledToBottom.value = true
  }
}

// 触发上传
function triggerUpload() {
  fileInputRef.value?.click()
}

// 处理文件选择
async function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (!file) return
  
  // 验证文件类型
  if (!file.type.startsWith('image/')) {
    alert('请上传图片文件')
    return
  }
  
  // 验证文件大小（限制 5MB）
  if (file.size > 5 * 1024 * 1024) {
    alert('图片大小不能超过 5MB')
    return
  }
  
  // 本地预览
  const reader = new FileReader()
  reader.onload = (e) => {
    uploadedImage.value = e.target?.result as string
  }
  reader.readAsDataURL(file)
  
  // 上传图片到服务器
  await uploadProof(file)
}

// 上传证明接口（预留）
async function uploadProof(file: File): Promise<{ url: string } | null> {
  isUploading.value = true
  uploadProgress.value = 0
  
  try {
    // 模拟上传进度
    const progressTimer = setInterval(() => {
      if (uploadProgress.value < 90) {
        uploadProgress.value += Math.random() * 20
      }
    }, 200)
    
    // 调用上传 API（预留接口）
    const result = await uploadProofAPI(file)
    
    clearInterval(progressTimer)
    uploadProgress.value = 100
    
    // 保存上传结果
    if (result) {
      localStorage.setItem('single_commitment_proof', result.url)
    }
    
    return result
  } catch (error) {
    console.error('上传失败:', error)
    alert('上传失败，请重试')
    return null
  } finally {
    isUploading.value = false
  }
}

/**
 * 上传证明 API 接口（预留）
 * @param file 图片文件
 * @returns Promise<{ url: string }> 上传成功返回图片 URL
 * 
 * TODO: 接入实际的上传接口
 * 示例：
 * const formData = new FormData()
 * formData.append('file', file)
 * formData.append('type', 'single_commitment_proof')
 * const response = await fetch('/api/upload', {
 *   method: 'POST',
 *   body: formData
 * })
 * return await response.json()
 */
async function uploadProofAPI(file: File): Promise<{ url: string }> {
  // 模拟 API 调用
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // 返回模拟的 URL
  // 实际项目中应返回服务器上传后的真实 URL
  return {
    url: uploadedImage.value || '',
  }
}

// 移除图片
function removeImage() {
  uploadedImage.value = null
  uploadProgress.value = 0
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

// 签署
async function handleSign() {
  if (!isAgreed.value) return
  
  // 如果有上传图片，先上传
  if (uploadedImage.value && !localStorage.getItem('single_commitment_proof')) {
    const result = await uploadProofAPI(new Blob())
    if (!result) {
      alert('请稍后重试')
      return
    }
  }
  
  // 记录签署时间和状态
  const now = new Date().toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  
  signTime.value = now
  isSigned.value = true
  
  localStorage.setItem('single_commitment_signed', 'true')
  localStorage.setItem('single_commitment_time', now)
  
  // 返回上一页或跳转
  if (route.query.redirect) {
    router.replace(route.query.redirect as string)
  } else {
    router.back()
  }
}

// 返回
function goBack() {
  router.back()
}
</script>

<style scoped lang="scss">
.single-commitment-view {
  min-height: 100vh;
  background: #f7f8fa;
}

/* 顶部导航栏 */
.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
  border-radius: 50%;
  transition: background 0.2s;

  &:hover {
    background: #f5f5f5;
  }
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
}

.placeholder {
  width: 40px;
}

/* 内容容器 */
.container {
  max-width: 500px;
  margin: 16px auto;
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

/* 章节样式 */
.section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #222;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.subtitle {
  text-align: center;
  color: #999;
  font-size: 14px;
  margin-bottom: 20px;
}

/* 内容区域 */
.content-box {
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 16px;
  height: 380px;
  overflow-y: auto;
  font-size: 15px;
  line-height: 1.7;
  color: #333;
  margin-bottom: 20px;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #ddd;
    border-radius: 2px;
  }

  h4 {
    margin: 14px 0 6px;
    font-size: 16px;
    color: #222;
  }

  p {
    margin-bottom: 8px;
    text-align: justify;
  }

  strong {
    color: #e53935;
  }
}

.scroll-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px;
  color: #999;
  font-size: 13px;
  background: linear-gradient(to top, #fff 60%, transparent);
  margin-top: -30px;

  svg {
    animation: bounce 1.5s infinite;
  }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(4px); }
}

/* 复选框 */
.check-row {
  margin-bottom: 20px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  font-size: 14px;
  color: #333;

  &.disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  input[type="checkbox"] {
    display: none;
  }

  .checkmark {
    width: 20px;
    height: 20px;
    border: 2px solid #ddd;
    border-radius: 4px;
    flex-shrink: 0;
    position: relative;
    transition: all 0.2s;

    &::after {
      content: '';
      position: absolute;
      display: none;
      left: 6px;
      top: 2px;
      width: 5px;
      height: 10px;
      border: solid white;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
    }
  }

  input:checked + .checkmark {
    background: #00c88c;
    border-color: #00c88c;

    &::after {
      display: block;
    }
  }

  .label-text {
    flex: 1;
    line-height: 1.4;
  }
}

/* 上传区域 */
.upload-section {
  margin-bottom: 20px;
  padding: 16px;
  background: #fafafa;
  border-radius: 12px;
}

.upload-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.upload-tip {
  font-size: 13px;
  color: #999;
  margin-bottom: 12px;
}

.upload-area {
  border: 2px dashed #ddd;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #00c88c;
    background: rgba(0, 200, 140, 0.05);
  }
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: #999;
  font-size: 14px;
}

.preview-area {
  position: relative;
  border-radius: 12px;
  overflow: hidden;

  .preview-image {
    width: 100%;
    max-height: 200px;
    object-fit: cover;
    border-radius: 12px;
  }

  .remove-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    border: none;
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background: rgba(0, 0, 0, 0.8);
    }
  }
}

/* 上传进度 */
.upload-progress {
  margin-top: 12px;

  .progress-bar {
    height: 4px;
    background: #eee;
    border-radius: 2px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #00c88c, #00e676);
    transition: width 0.3s;
  }

  .progress-text {
    display: block;
    text-align: center;
    font-size: 12px;
    color: #999;
    margin-top: 6px;
  }
}

/* 签署按钮 */
.sign-btn {
  width: 100%;
  height: 48px;
  border-radius: 24px;
  border: none;
  background: linear-gradient(135deg, #00c88c, #00e676);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(0, 200, 140, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 200, 140, 0.4);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    background: #c1e9d9;
    cursor: not-allowed;
    box-shadow: none;
  }
}

/* 成功状态 */
.success-box {
  text-align: center;
  padding: 30px 0;

  .success-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(135deg, #00c88c, #00e676);
    color: white;
    font-size: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
    animation: scaleIn 0.3s ease;
  }

  h3 {
    color: #00c88c;
    font-size: 20px;
    margin-bottom: 10px;
  }

  p {
    color: #666;
    font-size: 14px;
    margin-bottom: 6px;
  }

  .sign-time {
    color: #999;
    font-size: 13px;
  }
}

@keyframes scaleIn {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>

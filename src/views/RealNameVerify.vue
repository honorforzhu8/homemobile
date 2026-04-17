<template>
  <div class="verify-page">
    <!-- 头部 -->
    <div class="verify-header">
      <button class="back-btn" @click="router.back()">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <h1 class="page-title">实名认证</h1>
      <div class="header-right"></div>
    </div>

    <!-- 认证状态卡片 -->
    <div class="status-card" :class="verifyStatus">
      <div class="status-icon">
        <v-icon v-if="verifyStatus === 'unverified'" size="48" color="#f59e0b">mdi-shield-alert</v-icon>
        <v-icon v-else-if="verifyStatus === 'pending'" size="48" color="#3b82f6">mdi-clock-outline</v-icon>
        <v-icon v-else size="48" color="#10b981">mdi-shield-check</v-icon>
      </div>
      <div class="status-text">
        <div class="status-title">{{ statusTitle }}</div>
        <div class="status-desc">{{ statusDesc }}</div>
      </div>
    </div>

    <!-- 第一步：填写基本信息 -->
    <div v-if="verifyStatus === 'unverified' && step === 1" class="verify-form">
      <div class="form-section">
        <h3 class="section-title">基本信息</h3>
        
        <div class="form-item">
          <label class="form-label">真实姓名</label>
          <input 
            v-model="formData.realName" 
            type="text" 
            class="form-input" 
            placeholder="请输入您的真实姓名"
            maxlength="20"
          />
        </div>

        <div class="form-item">
          <label class="form-label">身份证号</label>
          <input 
            v-model="formData.idCard" 
            type="text" 
            class="form-input" 
            placeholder="请输入18位身份证号"
            maxlength="18"
          />
        </div>
      </div>

      <!-- 协议同意 -->
      <div class="agreement-section">
        <label class="checkbox-wrapper">
          <input type="checkbox" v-model="formData.agreed" />
          <span class="checkbox-text">
            我已阅读并同意
            <a href="#" @click.prevent="showAgreement">《实名认证协议》</a>
            和
            <a href="#" @click.prevent="showPrivacy">《隐私政策》</a>
          </span>
        </label>
      </div>

      <!-- 下一步按钮 -->
      <button 
        class="submit-btn" 
        @click="goToFaceVerify"
      >
        下一步：人脸识别
        <v-icon size="18" class="ml-2">mdi-arrow-right</v-icon>
      </button>

      <!-- 安全提示 -->
      <div class="security-tips">
        <v-icon size="16" color="#999">mdi-shield-lock</v-icon>
        <span>您的信息将严格保密，仅用于实名认证</span>
      </div>
    </div>

    <!-- 第二步：人脸识别 -->
    <div v-if="verifyStatus === 'unverified' && step === 2" class="face-verify-container">
      <!-- 顶部标题栏 -->
      <div class="face-header">
        <span>实人认证</span>
      </div>
      
      <!-- 摄像头区域 -->
      <div class="camera-wrapper">
        <!-- 动作提示文字 -->
        <div class="action-text" :class="{ success: actionCompleted }">
          {{ actionHintText }}
        </div>
        
        <div class="camera-frame" :class="{ detecting: isDetecting, success: actionCompleted }">
          <!-- 圆形遮罩层 -->
          <div class="circle-mask">
            <!-- 进度环 -->
            <svg v-if="isDetecting" class="progress-ring" viewBox="0 0 100 100">
              <circle 
                class="progress-circle" 
                cx="50" cy="50" r="48"
                :style="{ strokeDashoffset: progressOffset }"
              />
            </svg>
            
            <!-- 成功状态环 -->
            <svg v-if="actionCompleted" class="success-ring" viewBox="0 0 100 100">
              <circle class="success-circle" cx="50" cy="50" r="48"/>
            </svg>
          </div>
          
          <!-- 视频流 -->
          <video
            ref="videoRef"
            class="camera-video"
            autoplay
            playsinline
            muted
          ></video>
          
          <!-- 画布（用于拍照） -->
          <canvas ref="canvasRef" style="display: none;"></canvas>
          
          <!-- 扫描线动画 -->
          <div v-if="isDetecting && !faceDetected" class="scan-line"></div>
        </div>
        
        <!-- 底部提示 -->
        <div class="camera-hint">
          <v-icon v-if="!cameraReady" size="24" color="#999">mdi-camera-off</v-icon>
          <span v-else-if="!faceDetected">请将脸部置于圆圈内</span>
          <span v-else-if="actionCompleted" class="success-text">检测成功</span>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="face-actions">
        <!-- 摄像头错误提示 -->
        <div v-if="cameraError" class="camera-error-msg">
          <v-icon size="32" color="error">mdi-camera-off</v-icon>
          <p>{{ cameraError }}</p>
          <p class="text-caption text-grey mt-2">建议使用手机浏览器进行人脸识别认证</p>
        </div>
        
        <button 
          v-if="!cameraReady"
          class="action-btn primary"
          @click="startCamera"
        >
          <v-icon size="20" class="mr-2">mdi-camera</v-icon>
          开启摄像头
        </button>
        
        <button 
          class="action-btn text"
          @click="step = 1"
        >
          返回上一步
        </button>
      </div>

      <!-- 人脸认证说明 -->
      <div class="face-tips">
        <h4>
          <v-icon size="18" color="#667eea">mdi-information</v-icon>
          认证说明
        </h4>
        <ul>
          <li>请确保光线充足，面部无遮挡</li>
          <li>按照提示完成眨眼动作，确保为真人</li>
          <li>拍摄的照片仅用于实名认证，严格保密</li>
          <li>认证过程需要获取摄像头权限</li>
        </ul>
      </div>
    </div>

    <!-- 审核中状态 -->
    <div v-else-if="verifyStatus === 'pending'" class="pending-view">
      <div class="pending-illustration">
        <v-icon size="80" color="#3b82f6">mdi-file-clock</v-icon>
      </div>
      <h3 class="pending-title">审核中</h3>
      <p class="pending-desc">您的认证信息已提交，工作人员将在1-3个工作日内完成审核</p>
      <div class="pending-info">
        <div class="info-item">
          <span class="info-label">提交时间</span>
          <span class="info-value">{{ submitTime }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">审核单号</span>
          <span class="info-value">{{ verifyNo }}</span>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()

// 步骤：1-填写信息 2-人脸识别
type VerifyStatus = 'unverified' | 'pending' | 'verified'
const verifyStatus = ref<VerifyStatus>('unverified')
const step = ref(1)

// 表单数据
const formData = ref({
  realName: '',
  idCard: '',
  phone: '',
  code: '',
  agreed: false
})

// 验证码倒计时
const countdown = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

// 摄像头相关
const videoRef = ref<HTMLVideoElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const cameraReady = ref(false)
const cameraError = ref<string | null>(null)
const isDetecting = ref(false)
const faceDetected = ref(false)
const actionCompleted = ref(false)
const currentStep = ref(1)
const capturedImage = ref('')
let stream: MediaStream | null = null
let detectTimer: ReturnType<typeof setInterval> | null = null

// 计算属性
const statusTitle = computed(() => {
  const map: Record<VerifyStatus, string> = {
    unverified: '未认证',
    pending: '审核中',
    verified: '已认证'
  }
  return map[verifyStatus.value]
})

const statusDesc = computed(() => {
  const map: Record<VerifyStatus, string> = {
    unverified: '完成实名认证，开启更多功能',
    pending: '您的认证信息正在审核中',
    verified: '您已完成实名认证'
  }
  return map[verifyStatus.value]
})

const isValidPhone = computed(() => {
  return /^1[3-9]\d{9}$/.test(formData.value.phone)
})

const isValidIdCard = computed(() => {
  return /^\d{17}[\dXx]$/.test(formData.value.idCard)
})

const canProceedToFace = computed(() => {
  return (
    formData.value.realName.trim() &&
    isValidIdCard.value &&
    formData.value.agreed
  )
})

const actionHint = computed(() => {
  const hints: Record<number, string> = {
    1: '请正视镜头',
    2: '请缓慢眨眼',
    3: '活体检测通过'
  }
  return hints[currentStep.value] || ''
})

// 动作提示文本（用于顶部显示）
const actionHintText = computed(() => {
  if (!cameraReady.value) return '准备中...'
  if (!faceDetected.value) return '请将脸部置于圆圈内'
  if (actionCompleted.value) return '检测成功'
  const hints: Record<number, string> = {
    1: '请正视镜头',
    2: '眨眨眼',
    3: '检测成功'
  }
  return hints[currentStep.value] || '检测中...'
})

// 进度环偏移量（根据检测进度）
const progressOffset = computed(() => {
  if (!faceDetected.value) return 301.6 // 未开始
  if (actionCompleted.value) return 0 // 完成
  // currentStep 1: 33%, 2: 66%
  const progress = currentStep.value === 1 ? 0.33 : 0.66
  return 301.6 * (1 - progress)
})

// 提交时间（模拟）
const submitTime = '2024-01-15 14:30:25'
const verifyNo = 'VR' + Date.now().toString().slice(-10)

// 发送验证码
const sendCode = () => {
  if (!isValidPhone.value) {
    showToast('请输入正确的手机号')
    return
  }
  showToast('验证码已发送')
  countdown.value = 60
  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0 && timer) {
      clearInterval(timer)
    }
  }, 1000)
}

// 进入人脸识别步骤
const goToFaceVerify = () => {
  if (!formData.value.realName.trim()) {
    showToast('请输入真实姓名')
    return
  }
  if (!isValidIdCard.value) {
    showToast('请输入正确的18位身份证号')
    return
  }
  if (!formData.value.agreed) {
    showToast('请同意实名认证协议和隐私政策')
    return
  }
  step.value = 2
}

// 开启摄像头
const startCamera = async () => {
  try {
    cameraError.value = null
    
    // 先检测设备是否支持摄像头
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraError.value = '您的设备不支持摄像头功能'
      showToast(cameraError.value)
      return
    }
    
    stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'user',
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    })
    
    if (videoRef.value) {
      videoRef.value.srcObject = stream
      cameraReady.value = true
      isDetecting.value = true
      showToast('摄像头已开启')
      
      // 模拟人脸检测过程
      startFaceDetection()
    }
  } catch (err: any) {
    let errorMsg = '无法访问摄像头'
    
    if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
      errorMsg = '未检测到摄像头设备，请使用手机进行认证'
    } else if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
      errorMsg = '摄像头权限被拒绝，请在浏览器设置中允许访问'
    } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
      errorMsg = '摄像头被其他应用占用，请关闭其他应用后重试'
    } else if (err.name === 'OverconstrainedError') {
      errorMsg = '摄像头不满足要求，请尝试其他设备'
    }
    
    cameraError.value = errorMsg
    showToast(errorMsg)
    console.error('Camera error:', err)
  }
}

// 模拟人脸检测
const startFaceDetection = () => {
  // 第一步：检测人脸
  setTimeout(() => {
    faceDetected.value = true
    currentStep.value = 1
    
    // 第二步：眨眼检测
    setTimeout(() => {
      currentStep.value = 2
      
      // 模拟眨眼完成，自动拍照并提交
      setTimeout(() => {
        actionCompleted.value = true
        currentStep.value = 3
        isDetecting.value = false
        showToast('活体检测通过')
        // 自动拍照
        captureFace()
        // 模拟接口调用，延迟后跳转
        setTimeout(() => {
          showToast('人脸识别认证成功')
          stopCamera()
          router.push('/education-verify')
        }, 1500)
      }, 3000)
    }, 2000)
  }, 1500)
}

// 拍照
const captureFace = () => {
  if (!videoRef.value || !canvasRef.value) return
  
  const video = videoRef.value
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')
  
  if (!ctx) return
  
  // 设置画布尺寸
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  
  // 绘制视频帧
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
  
  // 转换为图片
  capturedImage.value = canvas.toDataURL('image/jpeg', 0.9)
  showToast('拍照成功')
}

// 重新拍摄
const retake = () => {
  capturedImage.value = ''
  faceDetected.value = false
  actionCompleted.value = false
  currentStep.value = 1
  isDetecting.value = true
  startFaceDetection()
}

// 关闭摄像头
const stopCamera = () => {
  if (stream) {
    stream.getTracks().forEach(track => track.stop())
    stream = null
  }
  cameraReady.value = false
  isDetecting.value = false
  faceDetected.value = false
  actionCompleted.value = false
  currentStep.value = 1
  if (detectTimer) {
    clearInterval(detectTimer)
    detectTimer = null
  }
}

// 提交人脸识别认证
const submitFaceVerify = () => {
  if (!capturedImage.value) {
    showToast('请先拍摄照片')
    return
  }
  
  showToast('人脸识别认证成功')
  stopCamera()
  // 跳转到学历认证页面
  router.push('/education-verify')
}

// 显示协议
const showAgreement = () => {
  showToast('查看实名认证协议')
}

const showPrivacy = () => {
  showToast('查看隐私政策')
}

// 清理
onUnmounted(() => {
  stopCamera()
  if (timer) clearInterval(timer)
})
</script>

<style scoped lang="scss">
.verify-page {
  min-height: 100vh;
  background: #f5f5f7;
  padding-bottom: 40px;
}

.verify-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;

  .back-btn {
    width: 40px;
    height: 40px;
    border: none;
    background: transparent;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:hover {
      background: #f5f5f5;
    }
  }

  .page-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }

  .header-right {
    width: 40px;
  }
}

.status-card {
  margin: 16px;
  padding: 24px;
  background: white;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  &.unverified {
    border-left: 4px solid #f59e0b;
  }

  &.pending {
    border-left: 4px solid #3b82f6;
  }

  &.verified {
    border-left: 4px solid #10b981;
  }

  .status-text {
    flex: 1;
  }

  .status-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-bottom: 4px;
  }

  .status-desc {
    font-size: 14px;
    color: #999;
  }
}

.verify-form {
  padding: 0 16px;
}

.form-section {
  background: white;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;

  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 20px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;
  }
}

.form-item {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #666;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  font-size: 15px;
  transition: all 0.2s;
  outline: none;

  &:focus {
    border-color: #667eea;
  }

  &::placeholder {
    color: #bbb;
  }
}

.phone-input-wrapper {
  display: flex;
  gap: 12px;

  .form-input {
    flex: 1;
  }

  .code-btn {
    padding: 0 16px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s;

    &:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    &:not(:disabled):hover {
      transform: scale(1.02);
    }
  }
}

.agreement-section {
  margin-bottom: 24px;

  .checkbox-wrapper {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    cursor: pointer;

    input[type="checkbox"] {
      width: 18px;
      height: 18px;
      margin-top: 2px;
      accent-color: #667eea;
    }
  }

  .checkbox-text {
    font-size: 13px;
    color: #666;
    line-height: 1.5;

    a {
      color: #667eea;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }
}

.submit-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  }

  .ml-2 {
    margin-left: 8px;
  }
}

.security-tips {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 16px;
  font-size: 12px;
  color: #999;
}

// 人脸识别区域
.face-verify-container {
  min-height: 100vh;
  background: #f5f5f5;
}

.face-header {
  background: linear-gradient(135deg, #1677ff 0%, #0958d9 100%);
  padding: 16px;
  text-align: center;
  color: white;
  font-size: 18px;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(22, 119, 255, 0.3);
}

.camera-wrapper {
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.action-text {
  font-size: 20px;
  font-weight: 600;
  color: #1677ff;
  margin-bottom: 30px;
  height: 28px;
  transition: all 0.3s;

  &.success {
    color: #52c41a;
  }
}

.camera-frame {
  position: relative;
  width: 280px;
  height: 280px;
  background: #1a1a2e;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  &.detecting {
    .scan-line {
      display: block;
    }
  }

  &.success {
    .circle-mask::after {
      border-color: #52c41a;
    }
  }
}

.circle-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  overflow: hidden;
  z-index: 10;
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border: 4px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
  }

  .progress-ring,
  .success-ring {
    position: absolute;
    top: -4px;
    left: -4px;
    width: calc(100% + 8px);
    height: calc(100% + 8px);
    transform: rotate(-90deg);
  }

  .progress-circle {
    fill: none;
    stroke: #1677ff;
    stroke-width: 4;
    stroke-linecap: round;
    stroke-dasharray: 301.6;
    transition: stroke-dashoffset 0.3s ease;
  }

  .success-circle {
    fill: none;
    stroke: #52c41a;
    stroke-width: 4;
    stroke-linecap: round;
  }
}

.camera-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scaleX(-1);
}

.scan-line {
  display: none;
  position: absolute;
  left: 20%;
  right: 20%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #1677ff, transparent);
  animation: scan 2s linear infinite;
  box-shadow: 0 0 10px #1677ff;
  border-radius: 2px;
}

@keyframes scan {
  0% {
    top: 20%;
  }
  100% {
    top: 80%;
  }
}

.camera-hint {
  margin-top: 24px;
  text-align: center;
  color: #666;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 6px;

  .success-text {
    color: #52c41a;
    font-weight: 600;
  }
}

.face-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 20px 40px;

  .camera-error-msg {
    text-align: center;
    padding: 24px;
    background: #fff5f5;
    border-radius: 12px;
    margin-bottom: 12px;

    p {
      margin: 8px 0 0;
      color: #cf1322;
      font-size: 14px;
    }
  }

  .action-btn {
    padding: 16px 24px;
    border-radius: 24px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;

    &.primary {
      background: linear-gradient(135deg, #1677ff 0%, #0958d9 100%);
      color: white;
      border: none;
      box-shadow: 0 4px 12px rgba(22, 119, 255, 0.3);

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(22, 119, 255, 0.4);
      }
    }

    &.secondary {
      background: white;
      color: #666;
      border: 1px solid #e5e5e5;

      &:hover {
        background: #f5f5f5;
      }
    }

    &.text {
      background: transparent;
      color: #999;
      border: none;

      &:hover {
        color: #1677ff;
      }
    }

    .mr-2 {
      margin-right: 8px;
    }
  }
}

.capture-preview {
  background: white;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  text-align: center;

  h4 {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 16px;
  }

  img {
    width: 150px;
    height: 200px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 16px;
  }

  .retake-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    background: #f5f5f7;
    border: none;
    border-radius: 20px;
    font-size: 13px;
    color: #666;
    cursor: pointer;

    &:hover {
      background: #e5e5e5;
    }
  }
}

.face-tips {
  background: white;
  border-radius: 16px;
  padding: 20px;

  h4 {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin-bottom: 12px;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    font-size: 13px;
    color: #666;
    padding: 8px 0;
    padding-left: 16px;
    position: relative;

    &:before {
      content: '•';
      position: absolute;
      left: 0;
      color: #667eea;
    }
  }
}

.pending-view {
  padding: 40px 16px;
  text-align: center;
}

.pending-illustration {
  margin-bottom: 24px;
}

.pending-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.pending-desc {
  font-size: 14px;
  color: #999;
  margin-bottom: 32px;
  padding: 0 20px;
}

.pending-info {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin: 0 16px;
  text-align: left;

  .info-item {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }
  }

  .info-label {
    font-size: 14px;
    color: #999;
  }

  .info-value {
    font-size: 14px;
    color: #333;
    font-weight: 500;
  }
}


</style>

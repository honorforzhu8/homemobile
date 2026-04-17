<template>
  <div class="education-verify-page">
    <!-- 头部 -->
    <div class="verify-header">
      <button class="back-btn" @click="router.back()">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">
        <h1>学历认证</h1>
        <v-icon size="18" color="rgba(255,255,255,0.7)">mdi-help-circle</v-icon>
      </div>
      <div class="header-right"></div>
    </div>

    <!-- 副标题 -->
    <div class="sub-title">真实学历，同频社交</div>

    <!-- 进度指示器 -->
    <div class="progress-indicator">
      <div class="progress-dot"></div>
      <div class="progress-dot active"></div>
    </div>

    <!-- 标签切换 -->
    <div class="verify-tabs">
      <div 
        class="tab-item active"
      >
        中国大陆
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="content-area">
      <div class="tab-content">
        <div class="content-title">选择以下方式完成认证</div>
        <div class="content-subtitle">信息仅用于审核，使用阿里云技术严格加密储存</div>

        <div class="verify-options">
          <div class="option-card" @click="selectMethod('chsi-auto')">
            <div class="option-tag">快速通过</div>
            <div class="option-name">学信网自助认证</div>
          </div>

          <div class="option-card" @click="selectMethod('chsi-code')">
            <div class="option-name">提交学信网验证码</div>
          </div>

          <div class="option-card" @click="selectMethod('diploma')">
            <div class="option-name">提交毕业证编号</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 联系客服 -->
    <div class="contact-service" @click="contactService">
      <v-icon size="18" color="#10b981">mdi-headset</v-icon>
      <span>联系客服</span>
    </div>

    <!-- 学信网自助认证弹窗 -->
    <div v-if="showChsiAutoModal" class="modal-overlay" @click.self="closeModal">
      <div class="verify-modal">
        <div class="modal-header">
          <h3>学信网自助认证</h3>
          <button class="close-btn" @click="closeModal">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-item">
            <label>学信网账号</label>
            <input type="text" v-model="chsiForm.username" placeholder="请输入学信网账号" />
          </div>
          <div class="form-item">
            <label>学信网密码</label>
            <input type="password" v-model="chsiForm.password" placeholder="请输入学信网密码" />
          </div>
          <p class="form-tip">我们将 securely 连接学信网验证您的学历信息</p>
        </div>
        <div class="modal-footer">
          <button class="submit-btn" @click="submitChsiAuto">确认授权并验证</button>
        </div>
      </div>
    </div>

    <!-- 学信网自助认证指导弹窗 -->
    <div v-if="showChsiAutoGuide" class="modal-overlay" @click.self="closeModal">
      <div class="verify-modal auto-guide-modal">
        <div class="modal-header">
          <h3>登录学信网账号认证</h3>
          <button class="close-btn" @click="closeModal">✕</button>
        </div>
        <div class="auto-guide-body">
          <div class="guide-steps">
            <div class="guide-step-item">
              <span class="step-num">1.</span>
              <span class="step-desc">登录学信网，若忘记密码点击找回密码</span>
            </div>
            <div class="guide-step-item">
              <span class="step-num">2.</span>
              <span class="step-desc">点击【查看报告】，若报告已过期点击【延长有效期】</span>
            </div>
            <div class="guide-step-item">
              <span class="step-num">3.</span>
              <span class="step-desc">点击【提交验证报告】</span>
            </div>
            <div class="guide-step-item">
              <span class="step-num">4.</span>
              <span class="step-desc">提交审核后即可等待审核结果</span>
            </div>
          </div>
        </div>
        <div class="auto-guide-footer">
          <button class="submit-btn auto-submit" @click="goToChsiAuth">自助认证</button>
          <div class="agreement-row">
            <input type="checkbox" id="autoAgreement" />
            <label for="autoAgreement">我已查看并同意《个人信息授权协议》</label>
          </div>
        </div>
      </div>
    </div>

    <!-- 学信网验证码指导页面 -->
    <div v-if="showChsiCodeGuide" class="modal-overlay chsi-code-overlay" @click.self="closeModal">
      <div class="chsi-code-page">
        <div class="chsi-code-header">
          <button class="back-btn" @click="closeModal">
            <v-icon>mdi-arrow-left</v-icon>
          </button>
          <h3>学历认证</h3>
          <div class="header-right"></div>
        </div>
        <div class="chsi-code-body">
          <h2 class="guide-title">如何获取学信网在线验证码？</h2>
          
          <!-- 步骤1 -->
          <div class="guide-step-new">
            <div class="step-header">
              <span class="step-badge">1</span>
              <span class="step-title">访问中国高等教育学生信息网-学信档案</span>
            </div>
            <button class="visit-btn" @click="goToChsi">
              点击访问学信网
              <v-icon size="16">mdi-chevron-right</v-icon>
            </button>
            <div class="step-image-box">
              <div class="chsi-login-preview">
                <div class="preview-title">您的高等教育信息档案</div>
                <div class="preview-buttons">
                  <button class="login-btn">登录</button>
                  <button class="register-btn">注册学信网账号</button>
                </div>
              </div>
            </div>
          </div>

          <!-- 步骤2 -->
          <div class="guide-step-new">
            <div class="step-header">
              <span class="step-badge">2</span>
              <span class="step-title">登录进入学信档案信息，点击在线验证报告</span>
            </div>
            <div class="step-image-box">
              <div class="chsi-menu-preview">
                <div class="menu-item">
                  <v-icon size="24" color="#666">mdi-school</v-icon>
                  <span>高等教育信息</span>
                </div>
                <div class="menu-item active">
                  <div class="menu-icon-green">
                    <v-icon size="20" color="white">mdi-shield-check</v-icon>
                  </div>
                  <span>在线验证报告</span>
                </div>
                <div class="menu-item">
                  <v-icon size="24" color="#666">mdi-certificate</v-icon>
                  <span>学历学位认证<br/>与成绩验证</span>
                </div>
                <div class="menu-item">
                  <v-icon size="24" color="#666">mdi-earth</v-icon>
                  <span>出国报告发送</span>
                </div>
                <div class="menu-item">
                  <v-icon size="24" color="#666">mdi-image</v-icon>
                  <span>毕业证书图像<br/>校对</span>
                </div>
                <div class="menu-item">
                  <v-icon size="24" color="#666">mdi-briefcase</v-icon>
                  <span>就业</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 步骤3 -->
          <div class="guide-step-new">
            <div class="step-header">
              <span class="step-badge">3</span>
              <span class="step-title">选择《教育部学籍在线验证报告》，点击查看</span>
            </div>
            <div class="step-image-box">
              <div class="report-list-preview">
                <div class="report-list-header">
                  <span>学信档案</span>
                </div>
                <div class="report-list-item">
                  <span>教育部学籍在线验证报告</span>
                  <span class="view-btn">查看</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 验证码输入 -->
          <div class="code-input-area">
            <div class="code-input-box">
              <span class="code-label-new">在线验证码</span>
              <input type="text" v-model="chsiForm.code" placeholder="12-18位编号" maxlength="18" />
            </div>
          </div>
        </div>
        <div class="chsi-code-footer">
          <div class="footer-actions">
            <div class="contact-btn" @click="contactService">
              <v-icon size="20" color="#10b981">mdi-headset</v-icon>
              <span>联系客服</span>
            </div>
            <button class="submit-btn code-submit" @click="submitChsiCode">提交</button>
          </div>
          <div class="agreement-row">
            <input type="checkbox" id="codeAgreement" />
            <label for="codeAgreement">我已查看并同意《个人信息授权协议》</label>
          </div>
        </div>
      </div>
    </div>

    <!-- 毕业证编号弹窗 -->
    <div v-if="showDiplomaModal" class="modal-overlay" @click.self="closeModal">
      <div class="verify-modal">
        <div class="modal-header">
          <h3>提交毕业证编号</h3>
          <button class="close-btn" @click="closeModal">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-item">
            <label>毕业证书编号</label>
            <input type="text" v-model="diplomaForm.number" placeholder="请输入毕业证书编号" />
          </div>
        </div>
        <div class="modal-footer">
          <button class="submit-btn" @click="submitDiploma">提交审核</button>
        </div>
      </div>
    </div>


  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()

// 弹窗显示状态
const showChsiAutoModal = ref(false)
const showChsiCodeModal = ref(false)
const showDiplomaModal = ref(false)
const showChsiCodeGuide = ref(false)
const showChsiAutoGuide = ref(false)

// 表单数据
const chsiForm = ref({
  username: '',
  password: '',
  code: ''
})

const diplomaForm = ref({
  number: '',
  school: '',
  year: '',
  image: ''
})

// 选择认证方式
const selectMethod = (method: string) => {
  switch (method) {
    case 'chsi-auto':
      // 显示学信网自助认证弹窗
      showChsiAutoGuide.value = true
      break
    case 'chsi-code':
      // 显示学信网验证码指导页面
      showChsiCodeGuide.value = true
      break
    case 'diploma':
      showDiplomaModal.value = true
      break
  }
}

// 关闭弹窗
const closeModal = () => {
  showChsiAutoModal.value = false
  showChsiCodeModal.value = false
  showDiplomaModal.value = false
  showChsiCodeGuide.value = false
  showChsiAutoGuide.value = false
  // 清空表单
  chsiForm.value = { username: '', password: '', code: '' }
  diplomaForm.value = { number: '', school: '', year: '', image: '' }
}

// 提交学信网验证码
const submitChsiCode = () => {
  if (!chsiForm.value.code) {
    showToast('请输入在线验证码')
    return
  }
  showToast('验证成功')
  closeModal()
}

// 跳转到学信网认证
const goToChsiAuth = () => {
  window.open('https://my.chsi.com.cn/archive/index.jsp', '_blank')
}

// 跳转到学信网
const goToChsi = () => {
  window.open('https://my.chsi.com.cn', '_blank')
}

// 提交学信网自助认证
const submitChsiAuto = () => {
  if (!chsiForm.value.username || !chsiForm.value.password) {
    showToast('请填写完整信息')
    return
  }
  showToast('正在连接学信网验证...')
  setTimeout(() => {
    showToast('学历认证成功')
    closeModal()
    router.push('/verify-success')
  }, 2000)
}

// 上传毕业证
const uploadDiploma = () => {
  diplomaForm.value.image = 'uploaded'
  showToast('毕业证照片已上传')
}

// 提交毕业证编号
const submitDiploma = () => {
  if (!diplomaForm.value.number) {
    showToast('请输入毕业证书编号')
    return
  }
  showToast('已提交人工审核，预计1-3个工作日')
  closeModal()
  router.push('/verify-pending')
}



// 联系客服
const contactService = () => {
  router.push('/feedback')
}
</script>

<style scoped lang="scss">
.education-verify-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #4db6ac 0%, #4db6ac 35%, #f5f5f7 35%);
  padding-bottom: 40px;
}

.verify-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  padding-top: 48px;

  .back-btn {
    width: 40px;
    height: 40px;
    border: none;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: white;

    &:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  }

  .header-title {
    display: flex;
    align-items: center;
    gap: 8px;

    h1 {
      font-size: 20px;
      font-weight: 600;
      color: white;
    }
  }

  .header-right {
    width: 40px;
  }
}

.sub-title {
  text-align: center;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 24px;
}

.progress-indicator {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;

  .progress-dot {
    width: 24px;
    height: 4px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 2px;

    &.active {
      background: white;
    }
  }
}

.verify-tabs {
  display: flex;
  margin: 0 16px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 24px;
  padding: 4px;

  .tab-item {
    flex: 1;
    padding: 12px;
    text-align: center;
    font-size: 15px;
    color: #4db6ac;
    font-weight: 600;
    position: relative;
    z-index: 1;
    background: white;
    border-radius: 20px;
  }
}

.content-area {
  margin: 16px;
  margin-top: 24px;
  padding: 24px;
  background: white;
  border-radius: 16px;
  min-height: 400px;
}

.tab-content {
  .content-title {
    font-size: 17px;
    font-weight: 600;
    color: #333;
    margin-bottom: 8px;
  }

  .content-subtitle {
    font-size: 13px;
    color: #999;
    margin-bottom: 24px;
  }
}

.verify-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  .option-card {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 20px 16px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    min-height: 80px;
    display: flex;
    flex-direction: column;
    justify-content: center;

    &:hover {
      background: #e8f5f3;
      transform: translateY(-2px);
    }

    &.single {
      grid-column: span 2;
      align-items: center;
    }

    .option-tag {
      position: absolute;
      top: 8px;
      right: 8px;
      padding: 2px 8px;
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
      font-size: 11px;
      border-radius: 10px;
    }

    .option-name {
      font-size: 15px;
      font-weight: 600;
      color: #333;
      line-height: 1.4;
    }
  }
}

.contact-service {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 20px;
  cursor: pointer;

  span {
    font-size: 14px;
    color: #10b981;
  }
}

// 弹窗样式
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.verify-modal {
  background: white;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  max-height: 80vh;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  border-bottom: 1px solid #f0f0f0;

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }

  .close-btn {
    width: 32px;
    height: 32px;
    border: none;
    background: #f5f5f5;
    border-radius: 50%;
    font-size: 16px;
    color: #999;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background: #e5e5e5;
    }
  }
}

.modal-body {
  padding: 20px;
}

.form-item {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }

  label {
    display: block;
    font-size: 14px;
    font-weight: 500;
    color: #666;
    margin-bottom: 8px;
  }

  input {
    width: 100%;
    padding: 14px 16px;
    border: 1px solid #e5e5e5;
    border-radius: 12px;
    font-size: 15px;
    transition: all 0.2s;
    outline: none;

    &:focus {
      border-color: #4db6ac;
    }

    &::placeholder {
      color: #bbb;
    }
  }
}

.form-tip {
  font-size: 13px;
  color: #999;
  margin-top: 8px;
  line-height: 1.5;

  a {
    color: #4db6ac;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.upload-area {
  border: 2px dashed #ddd;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #4db6ac;
    background: #f8fafa;
  }

  span {
    display: block;
    margin-top: 8px;
    font-size: 14px;
    color: #999;
  }
}

.modal-footer {
  padding: 16px 20px 24px;

  .submit-btn {
    width: 100%;
    padding: 16px;
    background: linear-gradient(135deg, #4db6ac, #00897b);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(77, 182, 172, 0.3);
    }
  }
}

// 学信网验证码指导页面样式
.guide-modal {
  max-height: 90vh;
  overflow-y: auto;
}

.guide-body {
  padding: 20px;
  background: #f5f5f5;
}

.guide-step {
  display: flex;
  margin-bottom: 24px;

  .step-number {
    width: 28px;
    height: 28px;
    background: #10b981;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 600;
    flex-shrink: 0;
    margin-right: 12px;
    margin-top: 2px;
  }

  .step-content {
    flex: 1;

    .step-text {
      font-size: 15px;
      color: #333;
      line-height: 1.6;
      margin-bottom: 12px;

      .highlight {
        color: #ff6b6b;
      }
    }

    .step-image {
      background: white;
      border-radius: 12px;
      padding: 16px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }
  }
}

.report-preview {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;

  .report-header {
    background: #4a9b8e;
    color: white;
    padding: 12px 16px;
    font-size: 16px;
    font-weight: 500;
  }

  .report-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    .report-title {
      font-size: 14px;
      color: #333;
    }

    .report-btn {
      background: #10b981;
      color: white;
      padding: 6px 16px;
      border-radius: 4px;
      font-size: 13px;
    }
  }
}

.code-preview {
  background: #f8f8f8;
  border-radius: 8px;
  padding: 16px;

  .code-row {
    display: flex;
    align-items: center;
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
    }

    .code-label {
      width: 80px;
      font-size: 14px;
      color: #666;
    }

    .code-value {
      flex: 1;
      font-size: 14px;
      color: #333;
      background: white;
      padding: 8px 12px;
      border-radius: 4px;
      border: 1px solid #e0e0e0;
    }

    .code-status {
      background: #ff6b6b;
      color: white;
      padding: 4px 12px;
      border-radius: 4px;
      font-size: 13px;
      margin-right: 12px;
    }

    .code-extend {
      color: #10b981;
      font-size: 13px;
      text-decoration: underline;
    }
  }
}

.guide-notice {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;

  p {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin-bottom: 8px;

    &:last-child {
      margin-bottom: 0;
    }

    strong {
      color: #333;
    }
  }
}

.code-input-section {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;

  .code-input-wrapper {
    display: flex;
    align-items: center;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    overflow: hidden;

    .code-label-text {
      background: #f5f5f5;
      padding: 14px 16px;
      font-size: 15px;
      color: #333;
      font-weight: 500;
      border-right: 1px solid #e0e0e0;
    }

    input {
      flex: 1;
      border: none;
      padding: 14px 16px;
      font-size: 15px;
      outline: none;

      &::placeholder {
        color: #999;
      }
    }
  }
}

.guide-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px 16px;
  gap: 12px;

  .footer-left {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #10b981;
    font-size: 14px;
    cursor: pointer;
  }

  .guide-submit {
    flex: 1;
    max-width: 200px;
  }
}

.agreement-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 20px 20px;
  font-size: 13px;
  color: #999;

  input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: #10b981;
  }

  label {
    cursor: pointer;
  }
}

// 学信网自助认证指导弹窗样式
.auto-guide-modal {
  .auto-guide-body {
    padding: 24px 20px;
    background: #f8f8f8;
  }

  .guide-steps {
    background: white;
    border-radius: 12px;
    padding: 20px;
  }

  .guide-step-item {
    display: flex;
    margin-bottom: 16px;
    line-height: 1.6;

    &:last-child {
      margin-bottom: 0;
    }

    .step-num {
      color: #333;
      font-size: 15px;
      font-weight: 500;
      margin-right: 8px;
      flex-shrink: 0;
    }

    .step-desc {
      color: #666;
      font-size: 15px;
    }
  }

  .auto-guide-footer {
    padding: 20px;
    background: white;

    .auto-submit {
      width: 100%;
      margin-bottom: 16px;
    }

    .agreement-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 13px;
      color: #999;

      input[type="checkbox"] {
        width: 16px;
        height: 16px;
        accent-color: #10b981;
      }

      label {
        cursor: pointer;
      }
    }
  }
}

// 学信网验证码指导页面样式
.chsi-code-overlay {
  align-items: flex-start;
  padding-top: 0;
}

.chsi-code-page {
  width: 100%;
  height: 100%;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.chsi-code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;

  .back-btn {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    cursor: pointer;
  }

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }

  .header-right {
    width: 40px;
  }
}

.chsi-code-body {
  flex: 1;
  padding: 20px;
  overflow-y: auto;

  .guide-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin-bottom: 24px;
  }
}

.guide-step-new {
  margin-bottom: 24px;

  .step-header {
    display: flex;
    align-items: center;
    margin-bottom: 12px;

    .step-badge {
      width: 24px;
      height: 24px;
      background: #10b981;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 600;
      margin-right: 10px;
      flex-shrink: 0;
    }

    .step-title {
      font-size: 15px;
      color: #333;
      line-height: 1.5;
    }
  }

  .visit-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    background: #10b981;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 20px;
    font-size: 14px;
    cursor: pointer;
    margin-bottom: 16px;
  }

  .step-image-box {
    background: white;
    border-radius: 12px;
    padding: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
}

.chsi-login-preview {
  text-align: center;

  .preview-title {
    font-size: 16px;
    color: #333;
    margin-bottom: 20px;
    font-weight: 500;
  }

  .preview-buttons {
    display: flex;
    gap: 12px;
    justify-content: center;

    .login-btn {
      flex: 1;
      max-width: 140px;
      padding: 12px 24px;
      background: #10b981;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 15px;
      cursor: pointer;
    }

    .register-btn {
      flex: 1;
      max-width: 140px;
      padding: 12px 24px;
      background: white;
      color: #666;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 15px;
      cursor: pointer;
    }
  }
}

.chsi-menu-preview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  .menu-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;

    span {
      font-size: 12px;
      color: #666;
      line-height: 1.3;
    }

    &.active {
      .menu-icon-green {
        width: 48px;
        height: 48px;
        background: #10b981;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      span {
        color: #10b981;
        font-weight: 500;
      }
    }
  }
}

.report-list-preview {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;

  .report-list-header {
    background: #4a9b8e;
    color: white;
    padding: 10px 16px;
    font-size: 14px;
  }

  .report-list-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    background: white;

    span:first-child {
      font-size: 14px;
      color: #333;
    }

    .view-btn {
      background: #10b981;
      color: white;
      padding: 6px 16px;
      border-radius: 4px;
      font-size: 13px;
    }
  }
}

.code-input-area {
  margin-top: 24px;

  .code-input-box {
    display: flex;
    align-items: center;
    background: white;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #e0e0e0;

    .code-label-new {
      padding: 14px 16px;
      background: #f5f5f5;
      font-size: 15px;
      color: #333;
      font-weight: 500;
      border-right: 1px solid #e0e0e0;
    }

    input {
      flex: 1;
      border: none;
      padding: 14px 16px;
      font-size: 15px;
      outline: none;

      &::placeholder {
        color: #999;
      }
    }
  }
}

.chsi-code-footer {
  background: white;
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;

  .footer-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;

    .contact-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      color: #10b981;
      font-size: 12px;
      cursor: pointer;
    }

    .code-submit {
      flex: 1;
    }
  }

  .agreement-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 13px;
    color: #999;

    input[type="checkbox"] {
      width: 16px;
      height: 16px;
      accent-color: #10b981;
    }

    label {
      cursor: pointer;
    }
  }
}


</style>

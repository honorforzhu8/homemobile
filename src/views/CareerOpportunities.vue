<template>
  <div class="career-opportunities">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="header-title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF9800" stroke-width="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
        推荐职位
      </div>
      <div class="header-right"></div>
    </div>

    <!-- 职位列表 -->
    <div class="jobs-list">
      <div v-for="job in recommendedJobs" :key="job.id" class="job-card">
        <!-- 大蒙层包裹内容区域 -->
        <div class="job-content-wrapper">
          <div class="job-content-blur">
            <div class="job-header">
              <div class="job-main-info">
                <div class="job-title-row">
                  <ImageLockOverlay type="gradient" :show-line="true" class="title-overlay">
                    <h3 class="job-title">{{ job.title }}</h3>
                  </ImageLockOverlay>
                  <span class="match-badge match-badge-no-blur">{{ job.matchScore }}%匹配</span>
                </div>
              </div>
            </div>

            <!-- 技能要求 -->
            <div class="info-section">
              <div class="section-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF9800" stroke-width="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                </svg>
                <span>技能要求</span>
              </div>
              <div class="skills-list">
                <ImageLockOverlay v-for="(skill, index) in job.skills" :key="index" type="orange" :show-shine="true">
                  <span class="skill-tag">{{ skill }}</span>
                </ImageLockOverlay>
              </div>
            </div>

            <!-- 经验要求 -->
            <div class="info-section">
              <div class="section-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2196F3" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>经验要求</span>
              </div>
              <ImageLockOverlay type="blue" :show-line="true" class="experience-wrapper">
                <div class="experience-content">
                  <div class="exp-item">
                    <span class="exp-label">工作年限：</span>
                    <span class="exp-value">{{ job.experience }}</span>
                  </div>
                  <div class="exp-item">
                    <span class="exp-label">学历要求：</span>
                    <span class="exp-value">{{ job.education }}</span>
                  </div>
                  <div class="exp-desc">{{ job.experienceDesc }}</div>
                </div>
              </ImageLockOverlay>
            </div>

            <!-- 证书要求 -->
            <div class="info-section">
              <div class="section-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="2">
                  <circle cx="12" cy="8" r="7"/>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                </svg>
                <span>证书资质</span>
              </div>
              <div class="certificates-list">
                <ImageLockOverlay v-for="(cert, index) in job.certificates" :key="index" type="green">
                  <div class="cert-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span>{{ cert }}</span>
                  </div>
                </ImageLockOverlay>
              </div>
            </div>

            <!-- 职位亮点 -->
            <ImageLockOverlay type="purple" class="job-highlight-wrapper">
              <div class="job-highlight">
                <span class="highlight-label">职位亮点：</span>
                <span class="highlight-text">{{ job.highlight }}</span>
              </div>
            </ImageLockOverlay>
          </div>
          <!-- 大蒙层 -->
          <div class="big-blur-mask"></div>
        </div>

        <!-- 操作按钮（在蒙层外） -->
        <div class="job-actions">
          <button class="btn-unlock full-width" @click="viewDetail(job.id)">
            <svg class="unlock-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <span class="unlock-text">解锁</span>
            <span class="unlock-price">(30🪙)</span>
            <span class="unlock-badge">限时优惠</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ImageLockOverlay from '@/components/ImageLockOverlay.vue'

const router = useRouter()

interface Job {
  id: number
  title: string
  companyName: string
  location: string
  salary: string
  experience: string
  education: string
  experienceDesc: string
  skills: string[]
  certificates: string[]
  highlight: string
  matchScore: number
}

const recommendedJobs = ref<Job[]>([
  {
    id: 1,
    title: '高级UI/UX设计师',
    companyName: '创意科技有限公司',
    location: '上海',
    salary: '20K-35K',
    experience: '3-5年',
    education: '本科及以上',
    experienceDesc: '具备完整的项目设计经验，能独立负责产品从0到1的设计流程，有成功案例者优先',
    skills: ['Figma/Sketch', '用户研究', '交互设计', '视觉设计', '设计系统', '原型制作', '数据分析'],
    certificates: ['Adobe认证设计师', 'Nielsen Norman Group UX认证', 'Google UX设计证书'],
    highlight: '充分发挥创意能力，参与产品全流程设计，团队氛围开放包容，提供设计决策权',
    matchScore: 95
  },
  {
    id: 2,
    title: '用户研究员',
    companyName: '互联网大厂',
    location: '北京',
    salary: '25K-40K',
    experience: '2-4年',
    education: '本科及以上',
    experienceDesc: '有用户研究相关工作经验，熟悉各类研究方法，能独立完成研究项目并输出有效洞察',
    skills: ['用户访谈', '可用性测试', '问卷调查', '数据分析', 'SPSS/Python', '行为分析', '报告撰写'],
    certificates: ['UXPA用户研究认证', '心理学相关学位', '数据分析专业证书'],
    highlight: '深度研究用户行为，数据驱动产品决策，研究资源充足，影响力大',
    matchScore: 92
  },
  {
    id: 3,
    title: '职业规划咨询师',
    companyName: '教育科技集团',
    location: '深圳',
    salary: '18K-30K',
    experience: '1-3年',
    education: '硕士及以上',
    experienceDesc: '有咨询、教育或人力资源相关背景，具备良好的沟通能力和同理心，热爱帮助他人成长',
    skills: ['职业咨询', '心理测评', '沟通技巧', '课程设计', '数据分析', '方案制定', '演讲培训'],
    certificates: ['全球职业规划师(GCDF)', '国家心理咨询师', '人力资源管理师'],
    highlight: '帮助他人规划职业发展，成就感强，客户群体优质，工作时间灵活',
    matchScore: 90
  }
])

const goBack = () => {
  router.back()
}

const viewDetail = (jobId: number) => {
  console.log('查看职位详情:', jobId)
}

const applyJob = (jobId: number) => {
  console.log('申请职位:', jobId)
}
</script>

<style scoped>
.career-opportunities {
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 20px;
}

/* 顶部导航 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  gap: 6px;
}

.header-right {
  width: 36px;
}

/* 职位列表 */
.jobs-list {
  padding: 16px;
}

.job-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

/* 职位头部 */
.job-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.job-main-info {
  flex: 1;
}

.job-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.job-title {
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin: 0;
  display: inline-block;
}

.title-overlay {
  display: inline-block;
  border-radius: 4px;
}

.match-badge {
  padding: 4px 10px;
  background: linear-gradient(135deg, #FF9800, #FF5722);
  color: white;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.match-badge-no-blur {
  position: relative;
  z-index: 9999;
}

.job-actions {
  position: relative;
  z-index: 9999;
}

.job-salary {
  font-size: 20px;
  font-weight: 700;
  color: #FF5722;
}

/* 信息区块 */
.info-section {
  margin-bottom: 16px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

/* 技能标签 */
.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skills-list > :deep(.image-lock-overlay) {
  display: inline-block;
}

.skill-tag {
  display: inline-block;
  padding: 6px 12px;
  border: 1px solid #ffb74d;
  border-radius: 16px;
  font-size: 13px;
  color: #e65100;
  position: relative;
  z-index: 2;
}

/* 经验内容 */
.experience-wrapper {
  border-radius: 10px;
}

.experience-content {
  border-radius: 10px;
  padding: 12px;
  position: relative;
  z-index: 2;
}

.exp-item {
  display: flex;
  margin-bottom: 6px;
  font-size: 13px;
}

.exp-item:last-child {
  margin-bottom: 0;
}

.exp-label {
  color: #999;
  width: 70px;
  flex-shrink: 0;
}

.exp-value {
  color: #333;
  font-weight: 500;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.exp-desc {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed #e0e0e0;
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

/* 证书列表 */
.certificates-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.certificates-list > :deep(.image-lock-overlay) {
  border-radius: 8px;
}

.cert-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #333;
  padding: 8px 12px;
  position: relative;
  z-index: 2;
}

/* 职位亮点 */
.job-highlight-wrapper {
  margin: 16px 0;
  border-radius: 10px;
}

.job-highlight {
  padding: 12px;
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.6;
  position: relative;
  z-index: 2;
}

.highlight-label {
  color: #7b1fa2;
  font-weight: 600;
}

.highlight-text {
  color: #6a1b9a;
}

/* 操作按钮 */
.job-actions {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.btn-detail {
  flex: 1;
  padding: 12px 20px;
  background: white;
  border: 1.5px solid #FF9800;
  border-radius: 24px;
  font-size: 14px;
  color: #FF9800;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-detail:hover {
  background: #fff3e0;
}

.btn-detail.full-width {
  width: 100%;
}

/* 解锁按钮 */
.btn-unlock {
  flex: 1;
  padding: 14px 20px;
  background: linear-gradient(135deg, #9C27B0 0%, #7B1FA2 50%, #6A1B9A 100%);
  border: none;
  border-radius: 28px;
  font-size: 15px;
  color: white;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  position: relative;
  box-shadow: 0 4px 15px rgba(156, 39, 176, 0.4);
}

.btn-unlock:hover {
  background: linear-gradient(135deg, #BA68C8 0%, #9C27B0 50%, #7B1FA2 100%);
  box-shadow: 0 6px 20px rgba(156, 39, 176, 0.5);
  transform: translateY(-2px);
}

.btn-unlock:active {
  transform: translateY(0);
}

.unlock-icon {
  width: 20px;
  height: 20px;
}

.unlock-text {
  font-size: 15px;
  font-weight: 600;
}

.unlock-price {
  font-size: 14px;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.2);
  padding: 2px 8px;
  border-radius: 12px;
}

.unlock-badge {
  position: absolute;
  top: -8px;
  right: 8px;
  background: linear-gradient(135deg, #FF5722, #F44336);
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(255, 87, 34, 0.4);
  animation: pulse-badge 2s ease-in-out infinite;
}

@keyframes pulse-badge {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* 大蒙层包裹 */
.job-content-wrapper {
  position: relative;
  margin-bottom: 16px;
}

.job-content-blur {
  position: relative;
  z-index: 1;
}

.big-blur-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 998;
  pointer-events: none;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}

</style>

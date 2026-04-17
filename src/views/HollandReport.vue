<template>
  <div class="personality-report">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="header-title">性格报告</div>
      <div class="header-right"></div>
    </div>

    <!-- 页面内容 -->
    <div class="report-content">
      <!-- 性格类型头部 -->
      <div class="personality-header">
        <div class="personality-type">
          <span class="type-text">INFP</span>
          <div class="type-illustration">
            <img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=200&h=200&fit=crop" alt="INFP" />
          </div>
        </div>
        <div class="type-quote">"内心世界丰富，追求真实与意义"</div>
        <div class="type-tags">
          <span class="tag">理想主义者</span>
          <span class="tag">富有同理心</span>
          <span class="tag">创意无限</span>
        </div>
      </div>

      <!-- 性格概述 -->
      <div class="type-description card">
        <p>你的性格类型为 INFP（内倾-直觉-情感-知觉），属于理想主义者型人格。你拥有丰富的内心世界，对他人的情感极为敏感，善于理解他人的需求和感受。你追求真实、意义和深度，不喜欢表面的社交和功利性的关系。你的创造力和想象力使你能看到事物的多种可能性，并致力于让生活更符合内心的价值观。</p>
      </div>

      <!-- 性格特点 -->
      <div class="personality-traits card">
        <div class="section-title">
          <span class="title-highlight">性格特点</span>
        </div>
        <div class="traits-list">
          <div class="trait-item">
            <div class="trait-dot orange"></div>
            <div class="trait-content">
              <div class="trait-name">内省深思</div>
              <div class="trait-desc">你喜欢独处和反思，享受与自己对话的时光。在安静的环境中，你能更好地整理思绪、探索内心的想法和感受。这种内省特质让你对自己有深刻的认识。</div>
            </div>
          </div>
          <div class="trait-item">
            <div class="trait-dot blue"></div>
            <div class="trait-content">
              <div class="trait-name">价值导向</div>
              <div class="trait-desc">你拥有坚定的个人价值观，会根据自己的信念做决策。当现实与你的价值观冲突时，你会感到困扰。你追求有意义的生活和工作，而非单纯追求物质成功。</div>
            </div>
          </div>
          <div class="trait-item">
            <div class="trait-dot green"></div>
            <div class="trait-content">
              <div class="trait-name">情感细腻</div>
              <div class="trait-desc">你对他人的情绪变化极为敏感，能够设身处地理解他人的感受。这种同理心使你成为很好的倾听者和支持者，但也容易受到他人负面情绪的影响。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 个人优势 -->
      <div class="personal-strengths card">
        <div class="section-title">
          <span class="title-highlight">个人优势</span>
        </div>
        <div class="strengths-grid">
          <div class="strength-item orange">
            <div class="strength-title">创意表达</div>
            <div class="strength-desc">善于用文字、艺术或其他形式表达内心丰富的想法和情感。</div>
          </div>
          <div class="strength-item blue">
            <div class="strength-title">深度理解</div>
            <div class="strength-desc">能够透过表面看到事物的本质，理解复杂的情感和动机。</div>
          </div>
          <div class="strength-item green">
            <div class="strength-title">真诚待人</div>
            <div class="strength-desc">重视真诚的关系，对待亲近的人极为忠诚和体贴。</div>
          </div>
          <div class="strength-item purple">
            <div class="strength-title">开放包容</div>
            <div class="strength-desc">尊重个体差异，愿意接纳不同的观点和生活方式。</div>
          </div>
        </div>
      </div>

      <!-- 成长建议 -->
      <div class="growth-suggestions card">
        <div class="section-title">
          <span class="title-highlight">成长建议</span>
        </div>
        <div class="suggestions-list">
          <div class="suggestion-item">
            <div class="suggestion-dot orange"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">建立现实边界</div>
              <div class="suggestion-desc">学会区分自己的情感和他人的情感，避免过度共情导致情绪疲惫。适时地说"不"是保护自己的重要方式。</div>
            </div>
          </div>
          <div class="suggestion-item">
            <div class="suggestion-dot blue"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">将想法付诸行动</div>
              <div class="suggestion-desc">你有很多美好的想法，但可能会因追求完美而迟迟不行动。试着从小步骤开始，将内心的愿景逐步实现。</div>
            </div>
          </div>
          <div class="suggestion-item">
            <div class="suggestion-dot green"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">接纳不完美</div>
              <div class="suggestion-desc">世界和你自己都不需要完美。学会接纳生活中的矛盾和不确定性，会让你更加轻松自在。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部操作栏 -->
      <div class="bottom-actions">
        <button class="btn-share" @click="shareReport">
          <span>分享到家园</span>
        </button>
        <button class="btn-career" @click="exploreCareer">
          <span>职业推荐</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back()
}

const shareReport = () => {
  console.log('保存报告')
}

const exploreCareer = () => {
  router.push('/career-opportunities')
}
</script>

<style scoped>
.personality-report {
  min-height: 100vh;
  background: #f5f5f5;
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
}

.header-right {
  width: 36px;
}

/* 页面内容 */
.report-content {
  padding: 16px;
  padding-bottom: 100px;
}

.card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}

/* 性格类型头部 */
.personality-header {
  background: linear-gradient(135deg, #e8d5f2 0%, #d4c4e0 100%);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 12px;
  position: relative;
  overflow: hidden;
}

.personality-type {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.type-text {
  font-size: 48px;
  font-weight: 700;
  color: #6b4c7a;
  letter-spacing: 4px;
}

.type-illustration {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  overflow: hidden;
}

.type-illustration img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.type-quote {
  font-size: 14px;
  color: #666;
  margin-bottom: 16px;
  font-style: italic;
}

.type-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  padding: 6px 14px;
  background: white;
  border-radius: 16px;
  font-size: 13px;
  color: #333;
  border: 1px solid #e0e0e0;
}

/* 性格概述 */
.type-description p {
  font-size: 14px;
  line-height: 1.8;
  color: #333;
  margin: 0;
}

/* 标题样式 */
.section-title {
  text-align: center;
  margin-bottom: 16px;
}

.title-highlight {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  position: relative;
  padding: 0 16px;
}

.title-highlight::before,
.title-highlight::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 30px;
  height: 4px;
  background: linear-gradient(90deg, transparent, #9c27b0);
  transform: translateY(-50%);
}

.title-highlight::before {
  right: 100%;
}

.title-highlight::after {
  left: 100%;
  background: linear-gradient(90deg, #9c27b0, transparent);
}

/* 性格特点 */
.traits-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.trait-item {
  display: flex;
  gap: 12px;
}

.trait-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}

.trait-dot.orange {
  background: #ff9800;
}

.trait-dot.blue {
  background: #2196f3;
}

.trait-dot.green {
  background: #4caf50;
}

.trait-content {
  flex: 1;
}

.trait-name {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
}

.trait-name.orange {
  color: #ff9800;
}

.trait-name.blue {
  color: #2196f3;
}

.trait-name.green {
  color: #4caf50;
}

.trait-desc {
  font-size: 14px;
  line-height: 1.7;
  color: #666;
}

/* 个人优势 */
.strengths-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.strength-item {
  padding: 14px;
  border-radius: 10px;
  background: #f8f9fa;
}

.strength-item.orange {
  background: #fff3e0;
}

.strength-item.blue {
  background: #e3f2fd;
}

.strength-item.green {
  background: #e8f5e9;
}

.strength-item.purple {
  background: #f3e5f5;
}

.strength-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.strength-desc {
  font-size: 12px;
  line-height: 1.5;
  color: #666;
}

/* 成长建议 */
.suggestions-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.suggestion-item {
  display: flex;
  gap: 12px;
}

.suggestion-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}

.suggestion-dot.orange {
  background: #ff9800;
}

.suggestion-dot.blue {
  background: #2196f3;
}

.suggestion-dot.green {
  background: #4caf50;
}

.suggestion-content {
  flex: 1;
}

.suggestion-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.suggestion-desc {
  font-size: 14px;
  line-height: 1.7;
  color: #666;
}

/* 底部操作栏 */
.bottom-actions {
  display: flex;
  gap: 12px;
  padding: 12px 16px;
  background: white;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
}

.btn-share {
  flex: 1;
  padding: 14px 20px;
  background: #f5f5f5;
  color: #333;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}

.btn-career {
  flex: 1;
  padding: 14px 20px;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-career:active {
  opacity: 0.9;
  transform: scale(0.98);
}

.btn-primary {
  flex: 1;
  padding: 14px 20px;
  background: #9c27b0;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}
</style>

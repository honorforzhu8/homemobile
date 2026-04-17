<template>
  <div class="career-recommend">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="header-title">荣格认知功能八维</div>
      <div class="header-right"></div>
    </div>

    <!-- 页面内容 -->
    <div class="report-content">
      <!-- 八维类型头部 -->
      <div class="cognitive-header">
        <div class="cognitive-type">
          <span class="type-text">INTJ</span>
          <div class="type-illustration">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" alt="INTJ" />
          </div>
        </div>
        <div class="type-quote">"战略思维是职业成功的关键"</div>
        <div class="type-tags">
          <span class="tag">独立思考</span>
          <span class="tag">战略规划</span>
          <span class="tag">理性分析</span>
        </div>
      </div>

      <!-- 八维雷达图 -->
      <div class="cognitive-radar card">
        <div class="section-title">
          <span class="title-highlight">认知功能分析</span>
        </div>
        <div class="radar-container">
          <div class="radar-grid">
            <div class="radar-item">
              <div class="radar-label">外倾感觉 Se</div>
              <div class="radar-bar">
                <div class="radar-fill se" :style="{ width: '45%' }"></div>
              </div>
              <div class="radar-value">45%</div>
            </div>
            <div class="radar-item">
              <div class="radar-label">内倾感觉 Si</div>
              <div class="radar-bar">
                <div class="radar-fill si" :style="{ width: '60%' }"></div>
              </div>
              <div class="radar-value">60%</div>
            </div>
            <div class="radar-item">
              <div class="radar-label">外倾思考 Te</div>
              <div class="radar-bar">
                <div class="radar-fill te" :style="{ width: '92%' }"></div>
              </div>
              <div class="radar-value">92%</div>
            </div>
            <div class="radar-item">
              <div class="radar-label">内倾思考 Ti</div>
              <div class="radar-bar">
                <div class="radar-fill ti" :style="{ width: '85%' }"></div>
              </div>
              <div class="radar-value">85%</div>
            </div>
            <div class="radar-item">
              <div class="radar-label">外倾情感 Fe</div>
              <div class="radar-bar">
                <div class="radar-fill fe" :style="{ width: '38%' }"></div>
              </div>
              <div class="radar-value">38%</div>
            </div>
            <div class="radar-item">
              <div class="radar-label">内倾情感 Fi</div>
              <div class="radar-bar">
                <div class="radar-fill fi" :style="{ width: '52%' }"></div>
              </div>
              <div class="radar-value">52%</div>
            </div>
            <div class="radar-item">
              <div class="radar-label">外倾直觉 Ne</div>
              <div class="radar-bar">
                <div class="radar-fill ne" :style="{ width: '72%' }"></div>
              </div>
              <div class="radar-value">72%</div>
            </div>
            <div class="radar-item">
              <div class="radar-label">内倾直觉 Ni</div>
              <div class="radar-bar">
                <div class="radar-fill ni" :style="{ width: '88%' }"></div>
              </div>
              <div class="radar-value">88%</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 主导认知功能 -->
      <div class="dominant-function card">
        <div class="section-title">
          <span class="title-highlight">主导认知功能</span>
        </div>
        <div class="function-list">
          <div class="function-item primary">
            <div class="function-badge primary-badge">主</div>
            <div class="function-content">
              <div class="function-name">内倾直觉 (Ni)</div>
              <div class="function-desc">你具有强大的洞察力和预见能力，能够从复杂的信息中把握本质规律，预见未来的发展趋势。这种能力使你在战略规划、系统设计等领域具有显著优势。</div>
            </div>
          </div>
          <div class="function-item secondary">
            <div class="function-badge secondary-badge">辅</div>
            <div class="function-content">
              <div class="function-name">外倾思考 (Te)</div>
              <div class="function-desc">你擅长逻辑分析和效率优化，能够快速组织资源、推动项目落地。你的决策基于客观事实和逻辑推理，注重实际效果和目标达成。</div>
            </div>
          </div>
          <div class="function-item tertiary">
            <div class="function-badge tertiary-badge">三</div>
            <div class="function-content">
              <div class="function-name">内倾情感 (Fi)</div>
              <div class="function-desc">你拥有独特的价值观和道德标准，注重个人成长和内在一致性。在做决策时，你会考虑是否符合自己的核心价值追求。</div>
            </div>
          </div>
          <div class="function-item inferior">
            <div class="function-badge inferior-badge">四</div>
            <div class="function-content">
              <div class="function-name">外倾情感 (Fe)</div>
              <div class="function-desc">这是你正在发展的功能领域。你可能在社交场合中感到些许不适，需要更多时间来理解和回应他人的情感需求。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 职业风格 -->
      <div class="career-style card">
        <div class="section-title">
          <span class="title-highlight">职业风格</span>
        </div>
        <div class="style-list">
          <div class="style-item">
            <div class="style-dot purple"></div>
            <div class="style-content">
              <div class="style-name">战略规划型</div>
              <div class="style-desc">你擅长制定长期规划和战略布局，追求系统性解决方案。喜欢独立工作，在清晰的框架和目标下发挥最佳表现。</div>
            </div>
          </div>
          <div class="style-item">
            <div class="style-dot blue"></div>
            <div class="style-content">
              <div class="style-name">理性决策型</div>
              <div class="style-desc">你依靠数据和逻辑进行决策，避免情绪化的判断。在面对复杂问题时，能够保持冷静，找到最优解。</div>
            </div>
          </div>
          <div class="style-item">
            <div class="style-dot orange"></div>
            <div class="style-content">
              <div class="style-name">追求卓越型</div>
              <div class="style-desc">你对自己和团队都有高标准、高要求，追求卓越的工作成果。这种特质使你在专业领域不断精进，成为行业专家。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 职业优势 -->
      <div class="career-advantages card">
        <div class="section-title">
          <span class="title-highlight">职业优势</span>
        </div>
        <div class="advantages-grid">
          <div class="advantage-item purple">
            <div class="advantage-title">战略思维</div>
            <div class="advantage-desc">能够从宏观角度把握全局，制定长期发展规划。</div>
          </div>
          <div class="advantage-item blue">
            <div class="advantage-title">分析能力</div>
            <div class="advantage-desc">善于处理复杂信息，从中发现规律和趋势。</div>
          </div>
          <div class="advantage-item orange">
            <div class="advantage-title">独立工作</div>
            <div class="advantage-desc">不需要外部监督，能够自主高效完成任务。</div>
          </div>
          <div class="advantage-item green">
            <div class="advantage-title">创新能力</div>
            <div class="advantage-desc">敢于打破常规，提出创新性的解决方案。</div>
          </div>
        </div>
      </div>

      <!-- 发展建议 -->
      <div class="career-suggestions card">
        <div class="section-title">
          <span class="title-highlight">发展建议</span>
        </div>
        <div class="suggestions-list">
          <div class="suggestion-item">
            <div class="suggestion-dot purple"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">发展社交能力</div>
              <div class="suggestion-desc">有意识地参与团队协作，学习理解和回应他人的情感需求，提升人际关系处理能力。</div>
            </div>
          </div>
          <div class="suggestion-item">
            <div class="suggestion-dot blue"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">保持开放心态</div>
              <div class="suggestion-desc">虽然你倾向于独立思考，但也要学会倾听他人意见，避免过度自信导致的判断失误。</div>
            </div>
          </div>
          <div class="suggestion-item">
            <div class="suggestion-dot orange"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">平衡工作生活</div>
              <div class="suggestion-desc">在追求卓越的同时，也要注意休息和放松，保持身心健康和可持续的工作状态。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部操作栏 -->
      <div class="bottom-actions">
        <button class="btn-share" @click="shareReport">
          <span>分享报告</span>
        </button>
        <button class="btn-career" @click="findCareer">
          <span>探索职业机会</span>
        </button>
      </div>

      <!-- 更多操作 -->
      <div class="more-actions">
        <div class="action-item" @click="retakeTest">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="23 4 23 10 17 10"/>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
          </svg>
          <span>重新测试</span>
        </div>
        <div class="action-item" @click="hideFromOthers">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
          </svg>
          <span>对他人隐藏</span>
        </div>
        <div class="action-item" @click="shareToFriends">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
          <span>分享给好友</span>
        </div>
        <div class="action-item" @click="saveToAlbum">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>保存到相册</span>
        </div>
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
  console.log('分享报告')
}

const findCareer = () => {
  router.push('/career-opportunities')
}

const retakeTest = () => {
  console.log('重新测试')
}

const hideFromOthers = () => {
  console.log('对他人隐藏')
}

const shareToFriends = () => {
  console.log('分享给好友')
}

const saveToAlbum = () => {
  console.log('保存到相册')
}
</script>

<style scoped>
.career-recommend {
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

/* 八维类型头部 */
.cognitive-header {
  background: linear-gradient(135deg, #e8e0f0 0%, #d4c8e8 100%);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 12px;
  position: relative;
  overflow: hidden;
}

.cognitive-type {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.type-text {
  font-size: 48px;
  font-weight: 700;
  color: #6b4dab;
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

/* 八维雷达图 */
.radar-container {
  margin-top: 16px;
}

.radar-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.radar-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.radar-label {
  width: 120px;
  font-size: 13px;
  color: #666;
  flex-shrink: 0;
}

.radar-bar {
  flex: 1;
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.radar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.5s ease;
}

.radar-fill.se { background: linear-gradient(90deg, #34d399, #10b981); }
.radar-fill.si { background: linear-gradient(90deg, #60a5fa, #3b82f6); }
.radar-fill.te { background: linear-gradient(90deg, #f472b6, #ec4899); }
.radar-fill.ti { background: linear-gradient(90deg, #a78bfa, #8b5cf6); }
.radar-fill.fe { background: linear-gradient(90deg, #fbbf24, #f59e0b); }
.radar-fill.fi { background: linear-gradient(90deg, #f87171, #ef4444); }
.radar-fill.ne { background: linear-gradient(90deg, #2dd4bf, #14b8a6); }
.radar-fill.ni { background: linear-gradient(90deg, #c084fc, #a855f7); }

.radar-value {
  width: 36px;
  font-size: 13px;
  font-weight: 600;
  color: #333;
  text-align: right;
}

/* 认知功能列表 */
.function-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.function-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  border-radius: 10px;
  background: #f8f9fa;
}

.function-item.primary {
  background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%);
}

.function-item.secondary {
  background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%);
}

.function-badge {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}

.primary-badge { background: #8b5cf6; }
.secondary-badge { background: #ec4899; }
.tertiary-badge { background: #3b82f6; }
.inferior-badge { background: #f59e0b; }

.function-content {
  flex: 1;
}

.function-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.function-desc {
  font-size: 13px;
  line-height: 1.6;
  color: #666;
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
  background: linear-gradient(90deg, transparent, #8b5cf6);
  transform: translateY(-50%);
}

.title-highlight::before {
  right: 100%;
}

.title-highlight::after {
  left: 100%;
  background: linear-gradient(90deg, #8b5cf6, transparent);
}

/* 职业风格 */
.style-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.style-item {
  display: flex;
  gap: 12px;
}

.style-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}

.style-dot.purple { background: #8b5cf6; }
.style-dot.blue { background: #3b82f6; }
.style-dot.orange { background: #f59e0b; }

.style-content {
  flex: 1;
}

.style-name {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
  color: #333;
}

.style-desc {
  font-size: 14px;
  line-height: 1.7;
  color: #666;
}

/* 职业优势 */
.advantages-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.advantage-item {
  padding: 14px;
  border-radius: 10px;
  background: #f8f9fa;
}

.advantage-item.purple {
  background: #f3e8ff;
}

.advantage-item.blue {
  background: #dbeafe;
}

.advantage-item.orange {
  background: #fef3c7;
}

.advantage-item.green {
  background: #d1fae5;
}

.advantage-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.advantage-desc {
  font-size: 12px;
  line-height: 1.5;
  color: #666;
}

/* 发展建议 */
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

.suggestion-dot.purple { background: #8b5cf6; }
.suggestion-dot.blue { background: #3b82f6; }
.suggestion-dot.orange { background: #f59e0b; }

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
  background: #8b5cf6;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}

.btn-career {
  flex: 1.5;
  padding: 14px 20px;
  background: #424242;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}

/* 更多操作 */
.more-actions {
  background: white;
  border-radius: 12px;
  padding: 8px 0;
  margin-bottom: 80px;
}

.action-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px;
  cursor: pointer;
  border-bottom: 1px solid #f5f5f5;
  color: #333;
}

.action-item:last-child {
  border-bottom: none;
}

.action-item span {
  font-size: 14px;
  color: #333;
}
</style>

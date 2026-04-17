<template>
  <div class="jung-report">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">荣格八维</div>
      <div class="header-right"></div>
    </div>

    <!-- 页面内容 -->
    <div class="report-content">
      <!-- 主导功能头部 -->
      <div class="jung-header">
        <div class="jung-type">
          <div class="type-label">主导功能</div>
          <span class="type-text">Te</span>
          <div class="type-illustration">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" alt="Te" />
          </div>
        </div>
        <div class="type-quote">"高效执行，逻辑组织，达成目标"</div>
        <div class="type-tags">
          <span class="tag">外倾思考</span>
          <span class="tag">效率优先</span>
          <span class="tag">结果导向</span>
        </div>
      </div>

      <!-- 功能描述 -->
      <div class="type-description card">
        <p>你的主导认知功能是外倾思考（Te），这意味着你天生具有强大的逻辑组织能力和高效执行力。你善于将复杂问题分解为可操作的步骤，制定清晰的计划并推动执行。你注重客观数据和实际结果，能够快速评估资源配置和流程效率。这种功能让你成为天然的项目管理者和战略执行者，在实现目标方面展现出卓越的领导力。</p>
      </div>

      <!-- 认知功能分析 -->
      <div class="cognitive-analysis card">
        <div class="section-title">
          <span class="title-highlight">认知功能分析</span>
        </div>
        <div class="analysis-list">
          <div class="analysis-item">
            <span class="analysis-name">外倾思考 Te</span>
            <div class="analysis-bar">
              <div class="analysis-progress" style="width: 95%; background: #ec4899;"></div>
            </div>
            <span class="analysis-value">95%</span>
          </div>
          <div class="analysis-item">
            <span class="analysis-name">内倾直觉 Ni</span>
            <div class="analysis-bar">
              <div class="analysis-progress" style="width: 88%; background: #a855f7;"></div>
            </div>
            <span class="analysis-value">88%</span>
          </div>
          <div class="analysis-item">
            <span class="analysis-name">内倾思考 Ti</span>
            <div class="analysis-bar">
              <div class="analysis-progress" style="width: 75%; background: #8b5cf6;"></div>
            </div>
            <span class="analysis-value">75%</span>
          </div>
          <div class="analysis-item">
            <span class="analysis-name">外倾直觉 Ne</span>
            <div class="analysis-bar">
              <div class="analysis-progress" style="width: 42%; background: #14b8a6;"></div>
            </div>
            <span class="analysis-value">42%</span>
          </div>
          <div class="analysis-item">
            <span class="analysis-name">外倾感觉 Se</span>
            <div class="analysis-bar">
              <div class="analysis-progress" style="width: 58%; background: #10b981;"></div>
            </div>
            <span class="analysis-value">58%</span>
          </div>
          <div class="analysis-item">
            <span class="analysis-name">内倾感觉 Si</span>
            <div class="analysis-bar">
              <div class="analysis-progress" style="width: 55%; background: #3b82f6;"></div>
            </div>
            <span class="analysis-value">55%</span>
          </div>
          <div class="analysis-item">
            <span class="analysis-name">内倾情感 Fi</span>
            <div class="analysis-bar">
              <div class="analysis-progress" style="width: 48%; background: #ef4444;"></div>
            </div>
            <span class="analysis-value">48%</span>
          </div>
          <div class="analysis-item">
            <span class="analysis-name">外倾情感 Fe</span>
            <div class="analysis-bar">
              <div class="analysis-progress" style="width: 35%; background: #f59e0b;"></div>
            </div>
            <span class="analysis-value">35%</span>
          </div>
        </div>
      </div>

      <!-- 八维功能排序 -->
      <div class="function-stack card">
        <div class="section-title">
          <span class="title-highlight">八维功能排序</span>
        </div>
        <div class="stack-list">
          <div class="stack-item primary">
            <div class="stack-number">1</div>
            <div class="stack-info">
              <div class="stack-name">Te - 外倾思考</div>
              <div class="stack-desc">主导功能：逻辑组织、高效执行、客观决策</div>
            </div>
          </div>
          <div class="stack-item auxiliary">
            <div class="stack-number">2</div>
            <div class="stack-info">
              <div class="stack-name">Ni - 内倾直觉</div>
              <div class="stack-desc">辅助功能：洞察本质、预见趋势、战略视野</div>
            </div>
          </div>
          <div class="stack-item tertiary">
            <div class="stack-number">3</div>
            <div class="stack-info">
              <div class="stack-name">Ti - 内倾思考</div>
              <div class="stack-desc">第三功能：逻辑分析、精确理解、内在一致性</div>
            </div>
          </div>
          <div class="stack-item inferior">
            <div class="stack-number">4</div>
            <div class="stack-info">
              <div class="stack-name">Ne - 外倾直觉</div>
              <div class="stack-desc">劣势功能：探索可能、发散思维、灵活应变</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 认知优势 -->
      <div class="cognitive-advantages card">
        <div class="section-title">
          <span class="title-highlight">认知优势</span>
        </div>
        <div class="advantages-grid">
          <div class="advantage-item purple">
            <div class="advantage-title">高效执行</div>
            <div class="advantage-desc">善于制定计划并推动实施，以结果为导向。</div>
          </div>
          <div class="advantage-item blue">
            <div class="advantage-title">战略视野</div>
            <div class="advantage-desc">结合Ni的洞察力，制定长远战略目标。</div>
          </div>
          <div class="advantage-item green">
            <div class="advantage-title">逻辑决策</div>
            <div class="advantage-desc">基于客观数据和逻辑分析做出理性决策。</div>
          </div>
          <div class="advantage-item orange">
            <div class="advantage-title">资源整合</div>
            <div class="advantage-desc">善于优化资源配置，提升整体效率。</div>
          </div>
        </div>
      </div>

      <!-- 认知特点详解 -->
      <div class="cognitive-traits card">
        <div class="section-title">
          <span class="title-highlight">认知特点详解</span>
        </div>
        <div class="traits-list">
          <div class="trait-item">
            <div class="trait-dot purple"></div>
            <div class="trait-content">
              <div class="trait-name">结果导向</div>
              <div class="trait-desc">Te 让你专注于目标的达成和效率的提升。你善于将想法转化为行动，通过合理的资源配置和流程优化来实现预期结果。</div>
            </div>
          </div>
          <div class="trait-item">
            <div class="trait-dot blue"></div>
            <div class="trait-content">
              <div class="trait-name">战略洞察</div>
              <div class="trait-desc">Ni 的辅助让你能够洞察事物的本质和发展趋势。你不仅关注当下执行，更能预见长远方向，制定符合未来需求的策略。</div>
            </div>
          </div>
          <div class="trait-item">
            <div class="trait-dot green"></div>
            <div class="trait-content">
              <div class="trait-name">内在逻辑</div>
              <div class="trait-desc">Ti 帮助你追求精确和一致性。你在追求效率的同时，也重视对事物运作原理的深入理解，追求内在的逻辑自洽。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 发展建议 -->
      <div class="growth-suggestions card">
        <div class="section-title">
          <span class="title-highlight">发展建议</span>
        </div>
        <div class="suggestions-list">
          <div class="suggestion-item">
            <div class="suggestion-dot purple"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">发展外倾直觉(Ne)</div>
              <div class="suggestion-desc">你的劣势功能是外倾直觉，容易忽视其他可能性。多进行头脑风暴、接触新领域，培养开放性和灵活性，避免思维固化。</div>
            </div>
          </div>
          <div class="suggestion-item">
            <div class="suggestion-dot blue"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">关注人际情感</div>
              <div class="suggestion-desc">Te 的强势可能让你忽视他人感受。学会在决策中考虑情感因素，培养同理心，建立更和谐的人际关系。</div>
            </div>
          </div>
          <div class="suggestion-item">
            <div class="suggestion-dot green"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">平衡效率与耐心</div>
              <div class="suggestion-desc">虽然追求效率是你的优势，但有时也需要耐心等待和细致打磨。学会在适当的时候放慢节奏，追求质量而非单纯速度。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 功能互补 -->
      <div class="function-complement card">
        <div class="section-title">
          <span class="title-highlight">功能互补</span>
        </div>
        <div class="complement-list">
          <div class="complement-item">
            <div class="complement-icon ne">Ne</div>
            <div class="complement-content">
              <div class="complement-name">外倾直觉 (Ne)</div>
              <div class="complement-desc">Ne 是你的劣势功能。与 Ne 主导者交流可以帮助你拓展思维边界，发现更多可能性和创意方案。</div>
            </div>
          </div>
          <div class="complement-item">
            <div class="complement-icon fi">Fi</div>
            <div class="complement-content">
              <div class="complement-name">内倾情感 (Fi)</div>
              <div class="complement-desc">Fi 注重内在价值和情感真诚。Fi 主导者能够帮你更好地理解个人价值观，平衡理性与感性。</div>
            </div>
          </div>
          <div class="complement-item">
            <div class="complement-icon se">Se</div>
            <div class="complement-content">
              <div class="complement-name">外倾感觉 (Se)</div>
              <div class="complement-desc">Se 关注当下体验和现实细节。Se 主导者能够补充你对未来的关注，帮助你更好地活在当下。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部操作栏 -->
      <div class="bottom-actions">
        <button class="btn-share" @click="shareReport">
          <span>分享到家园</span>
        </button>
        <button class="btn-primary" @click="retakeTest">
          <span>职业推荐</span>
        </button>
      </div>

      <!-- 更多操作 -->
      <div class="more-actions">
        <div class="action-item" @click="hideFromOthers">
          <v-icon size="18">mdi-eye-off</v-icon>
          <span>对他人隐藏</span>
        </div>
        <div class="action-item" @click="shareToFriends">
          <v-icon size="18">mdi-share-variant</v-icon>
          <span>分享给好友</span>
        </div>
        <div class="action-item" @click="saveToAlbum">
          <v-icon size="18">mdi-download</v-icon>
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
  console.log('分享到家园')
}



const retakeTest = () => {
  router.push('/career-opportunities')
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
.jung-report {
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

/* 主导功能头部 */
.jung-header {
  background: linear-gradient(135deg, #e1bee7 0%, #ce93d8 100%);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 12px;
  position: relative;
  overflow: hidden;
}

.jung-type {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 10px;
}

.type-label {
  font-size: 14px;
  color: #6a1b9a;
  font-weight: 500;
  width: 100%;
}

.type-text {
  font-size: 56px;
  font-weight: 700;
  color: #4a148c;
  letter-spacing: 2px;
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

/* 类型描述 */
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
  background: linear-gradient(90deg, transparent, #ab47bc);
  transform: translateY(-50%);
}

.title-highlight::before {
  right: 100%;
}

.title-highlight::after {
  left: 100%;
  background: linear-gradient(90deg, #ab47bc, transparent);
}

/* 认知功能分析 */
.cognitive-analysis {
  margin-bottom: 12px;
}

.analysis-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.analysis-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.analysis-name {
  width: 90px;
  font-size: 14px;
  color: #333;
  font-weight: 500;
  flex-shrink: 0;
}

.analysis-bar {
  flex: 1;
  height: 10px;
  background: #f0f0f0;
  border-radius: 5px;
  overflow: hidden;
}

.analysis-progress {
  height: 100%;
  border-radius: 5px;
  transition: width 0.5s ease;
}

.analysis-value {
  width: 40px;
  font-size: 14px;
  color: #666;
  text-align: right;
  font-weight: 500;
}

/* 八维功能排序 */
.stack-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stack-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 12px;
  background: #f8f9fa;
}

.stack-item.primary {
  background: #f3e5f5;
}

.stack-item.auxiliary {
  background: #e3f2fd;
}

.stack-item.tertiary {
  background: #e8f5e9;
}

.stack-item.inferior {
  background: #fff3e0;
}

.stack-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #ab47bc;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  flex-shrink: 0;
}

.stack-info {
  flex: 1;
}

.stack-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.stack-desc {
  font-size: 13px;
  color: #666;
}

/* 认知优势 */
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
  background: #f3e5f5;
}

.advantage-item.blue {
  background: #e3f2fd;
}

.advantage-item.green {
  background: #e8f5e9;
}

.advantage-item.orange {
  background: #fff3e0;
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

/* 认知特点详解 */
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

.trait-dot.purple {
  background: #ab47bc;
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
  color: #333;
  margin-bottom: 6px;
}

.trait-desc {
  font-size: 14px;
  line-height: 1.7;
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

.suggestion-dot.purple {
  background: #ab47bc;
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

/* 功能互补 */
.complement-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.complement-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 12px;
}

.complement-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  flex-shrink: 0;
  color: white;
}

.complement-icon.se {
  background: #ff9800;
}

.complement-icon.ne {
  background: #4caf50;
}

.complement-icon.si {
  background: #2196f3;
}

.complement-icon.fi {
  background: #e91e63;
}

.complement-content {
  flex: 1;
}

.complement-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.complement-desc {
  font-size: 13px;
  line-height: 1.5;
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
  background: linear-gradient(135deg, #5c6bc0 0%, #3f51b5 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}

.btn-primary {
  flex: 1;
  padding: 14px 20px;
  background: linear-gradient(135deg, #7986cb 0%, #5c6bc0 100%);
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
}

.action-item:last-child {
  border-bottom: none;
}

.action-item span {
  font-size: 14px;
  color: #333;
}
</style>

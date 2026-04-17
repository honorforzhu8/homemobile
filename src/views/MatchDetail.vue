<template>
  <div class="zhiyin-match">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">INTJ性格分析</div>
      <div class="header-right"></div>
    </div>

    <!-- 页面内容 -->
    <div class="content">
      <!-- INTJ 类型头部 -->
      <div class="mbti-header">
        <div class="type-badge">INTJ</div>
        <div class="type-subtitle">建筑师型人格</div>
        <div class="type-quote">理性驱动的秩序构建者</div>
        <div class="type-tags">
          <span class="tag">内向</span>
          <span class="tag">直觉</span>
          <span class="tag">思考</span>
          <span class="tag">判断</span>
        </div>
      </div>

      <!-- 一、INTJ四个字母释义及条状图 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">一、INTJ四个字母释义及条状图</span>
        </div>
        <div class="core-content">
          <p>I（内向）：向内汲取能量，专注内心思考，厌恶无意义互动；N（直觉）：关注规律与未来，擅长抽象推演，忽略琐碎细节；T（思考）：以逻辑为核心判断，冷静客观，排斥情绪干扰；J（判断）：偏好计划与秩序，快速决策，厌恶模糊状态。</p>
          <div class="chart-section">
            <div class="chart-item">
              <span class="chart-label">I 内向</span>
              <div class="chart-bar">
                <div class="chart-fill" style="width: 95%"></div>
              </div>
              <span class="chart-value">95%</span>
            </div>
            <div class="chart-item">
              <span class="chart-label">N 直觉</span>
              <div class="chart-bar">
                <div class="chart-fill" style="width: 60%"></div>
              </div>
              <span class="chart-value">60%</span>
            </div>
            <div class="chart-item">
              <span class="chart-label">T 思考</span>
              <div class="chart-bar">
                <div class="chart-fill" style="width: 91%"></div>
              </div>
              <span class="chart-value">91%</span>
            </div>
            <div class="chart-item">
              <span class="chart-label">J 判断</span>
              <div class="chart-bar">
                <div class="chart-fill" style="width: 85%"></div>
              </div>
              <span class="chart-value">85%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 二、核心性格内核 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">二、核心性格内核</span>
        </div>
        <div class="core-content">
          <p>核心是理性驱动的秩序构建者，以内向思考为基础，用直觉捕规律、逻辑判对错、秩序控内在。不依赖外部反馈，看重逻辑自洽与内在秩序，厌恶混乱与无意义内耗。</p>
        </div>
      </div>

      <!-- 三、信息处理模式 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">三、信息处理模式</span>
        </div>
        <div class="core-content">
          <p>感知上筛选抽象有价值信息，提炼规律；判断决策以逻辑为核心，客观严谨，排斥情绪干扰，快速得出结论并转化为秩序，避免信息模糊悬而未决。</p>
        </div>
      </div>

      <!-- 四、思维运作特征 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">四、思维运作特征</span>
        </div>
        <div class="core-content">
          <p>偏好"本质到现象"的逆向推演，追求严谨自洽的逻辑闭环，擅长前瞻性推演，能预判趋势与问题，大脑持续处于思考、完善的本能状态。</p>
        </div>
      </div>

      <!-- 五、情绪与内在状态 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">五、情绪与内在状态</span>
        </div>
        <div class="core-content">
          <p>情绪受内在逻辑与秩序影响，正向源于逻辑闭环，负向源于秩序被破坏；内敛理性，自行消化情绪，内心秩序感极强，规则被打破会产生强烈不适。</p>
        </div>
      </div>

      <!-- 六、行为风格倾向 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">六、行为风格倾向</span>
        </div>
        <div class="core-content">
          <p>内敛寡言、精准表达，专注深度拒绝浅尝辄止，计划先行厌恶混乱，坚持自我不轻易妥协，所有行为围绕理性、秩序、效率展开。</p>
        </div>
      </div>

      <!-- 七、自我认知与价值观 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">七、自我认知与价值观</span>
        </div>
        <div class="core-content">
          <p>自我认知清晰客观，不依赖外部评价；不盲从无逻辑规则，认可合理秩序；认为意义源于逻辑闭环与内在价值实现，规避无意义消耗。</p>
        </div>
      </div>

      <!-- 八、性格优势特质 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">八、性格优势特质</span>
        </div>
        <div class="core-content">
          <p>深度思考能力强，逻辑严谨自洽，前瞻性突出，内在坚定自律，自我认知清晰，均为纯性格自带的正向特质，不涉及能力延伸。</p>
        </div>
      </div>

      <!-- 九、性格内在张力 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">九、性格内在张力</span>
        </div>
        <div class="core-content">
          <p>存在完美主义与现实落地、深度思考与情绪压抑、秩序需求与突发变化、理性与情绪的四大内在矛盾，均源于自身性格，易引发内耗。</p>
        </div>
      </div>

      <!-- 十、独处与环境偏好 -->
      <div class="section card">
        <div class="section-title">
          <span class="title-highlight">十、独处与环境偏好</span>
        </div>
        <div class="core-content">
          <p>独处是能量补给，需大量独处梳理思考；偏好安静整洁、可预测的环境，厌恶嘈杂混乱与无逻辑变化，贴合自身秩序需求。</p>
        </div>
      </div>

      <!-- 底部操作栏 -->
      <div class="bottom-actions">
        <button class="btn-share" @click="shareReport">
          <v-icon size="18">mdi-share-variant</v-icon>
          <span>分享到家园</span>
        </button>
        <button class="btn-match" @click="findMatch">
          <div class="match-avatars">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop" alt="avatar1">
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop" alt="avatar2">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop" alt="avatar3">
          </div>
          <span>寻找知音</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { onMounted } from 'vue'

const router = useRouter()
const route = useRoute()

onMounted(() => {
  console.log('ZhiyinMatch Detail mounted with id:', route.params.id)
})

const goBack = () => {
  router.back()
}

const shareReport = () => {
  console.log('分享知音交友报告')
}

const findMatch = () => {
  router.push('/zhiyin-match')
}
</script>

<style scoped>
.zhiyin-match {
  min-height: 100vh;
  background: linear-gradient(180deg, #f0f5ff 0%, #e8f0fe 100%);
  padding-bottom: 100px;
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
  box-shadow: 0 2px 8px rgba(139, 122, 216, 0.1);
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
.content {
  padding: 16px;
}

/* INTJ 类型头部 */
.mbti-header {
  background: linear-gradient(135deg, #8b7ad8 0%, #9b8ce8 50%, #b8a8f0 100%);
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 16px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(139, 122, 216, 0.3);
  text-align: center;
}

.mbti-header::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%);
}

.type-badge {
  display: inline-block;
  font-size: 56px;
  font-weight: 800;
  color: white;
  letter-spacing: 4px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
  position: relative;
  z-index: 1;
}

.type-subtitle {
  font-size: 14px;
  color: rgba(255,255,255,0.9);
  margin: 8px 0;
  position: relative;
  z-index: 1;
}

.type-quote {
  font-size: 15px;
  color: white;
  margin: 12px 0 16px;
  font-style: italic;
  position: relative;
  z-index: 1;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
}

.type-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.tag {
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  font-size: 13px;
  color: #8b7ad8;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

/* 卡片样式 */
.section {
  background: white;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(139, 122, 216, 0.08);
}

/* 标题样式 */
.section-title {
  margin-bottom: 16px;
}

.title-highlight {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  position: relative;
  padding-left: 16px;
}

.title-highlight::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 20px;
  background: linear-gradient(180deg, #8b7ad8, #b8a8f0);
  border-radius: 2px;
}

/* 核心底色 */
.core-content p {
  font-size: 14px;
  line-height: 1.8;
  color: #555;
  margin: 0 0 12px 0;
}

.highlight-text {
  font-size: 16px !important;
  font-weight: 600;
  color: #8b7ad8 !important;
  margin-bottom: 16px !important;
}

.core-content strong {
  color: #333;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-list li {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
  font-size: 14px;
  line-height: 1.7;
  color: #555;
}

.bullet-icon {
  font-size: 18px;
  flex-shrink: 0;
}

/* 核心特质 */
.traits-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.trait-item {
  display: flex;
  gap: 14px;
  padding: 16px;
  background: linear-gradient(135deg, #fafaff 0%, #f5f5ff 100%);
  border-radius: 14px;
  border: 1px solid #f0effe;
}

.trait-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.trait-icon.purple {
  background: linear-gradient(135deg, #8b7ad8, #9b8ce8);
}

.trait-icon.pink {
  background: linear-gradient(135deg, #ff6b9d, #ff8fab);
}

.trait-icon.blue {
  background: linear-gradient(135deg, #5856D6, #6B69E8);
}

.trait-icon.green {
  background: linear-gradient(135deg, #34C759, #4CD964);
}

.trait-content {
  flex: 1;
}

.trait-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.trait-desc {
  font-size: 13px;
  line-height: 1.7;
  color: #666;
}

.trait-desc strong {
  color: #8b7ad8;
}

/* 优势表格 */
.advantage-table {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #f0effe;
}

.table-header {
  display: flex;
  background: linear-gradient(135deg, #8b7ad8 0%, #9b8ce8 100%);
  color: white;
  font-weight: 600;
  font-size: 14px;
}

.table-header .col-dimension {
  width: 120px;
  padding: 12px 16px;
}

.table-header .col-desc {
  flex: 1;
  padding: 12px 16px;
}

.table-body {
  background: white;
}

.table-row {
  display: flex;
  border-bottom: 1px solid #f5f5f5;
}

.table-row:last-child {
  border-bottom: none;
}

.table-row .row-label {
  width: 120px;
  padding: 14px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #8b7ad8;
  background: #fafaff;
  display: flex;
  align-items: center;
}

.table-row .row-content {
  flex: 1;
  padding: 14px 16px;
  font-size: 13px;
  line-height: 1.6;
  color: #555;
  display: flex;
  align-items: center;
}

/* 交友短板 */
.shortboard-intro {
  font-size: 13px;
  color: #888;
  margin-bottom: 16px;
  padding: 12px;
  background: #fff9f0;
  border-radius: 8px;
  border-left: 3px solid #ff9800;
}

.shortboard-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.shortboard-item {
  display: flex;
  gap: 14px;
  padding: 14px;
  background: #fafafa;
  border-radius: 12px;
}

.shortboard-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}

.shortboard-num.orange {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.shortboard-num.blue {
  background: linear-gradient(135deg, #5856D6, #6B69E8);
}

.shortboard-num.purple {
  background: linear-gradient(135deg, #8b7ad8, #9b8ce8);
}

.shortboard-num.pink {
  background: linear-gradient(135deg, #ff6b9d, #ff8fab);
}

.shortboard-content {
  flex: 1;
}

.shortboard-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.shortboard-desc {
  font-size: 13px;
  line-height: 1.6;
  color: #666;
}

/* 适配交友类型 */
.match-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.match-item {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: linear-gradient(135deg, #fafaff 0%, #f5f5ff 100%);
  border-radius: 14px;
  border: 1px solid #f0effe;
  transition: transform 0.2s, box-shadow 0.2s;
}

.match-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(139, 122, 216, 0.15);
}

.match-avatar {
  width: 64px;
  height: 64px;
  border-radius: 14px;
  overflow: hidden;
  flex-shrink: 0;
  background: #f0f0f0;
}

.match-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.match-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.match-type {
  font-size: 18px;
  font-weight: 700;
  color: #8b7ad8;
  margin-bottom: 2px;
}

.match-name {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.match-desc {
  font-size: 12px;
  line-height: 1.5;
  color: #666;
}

/* 相处指南 */
.guide-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.guide-item {
  display: flex;
  gap: 14px;
  padding: 14px;
  background: linear-gradient(135deg, #f5f8ff 0%, #f0f5ff 100%);
  border-radius: 12px;
  border-left: 3px solid #8b7ad8;
}

.guide-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.guide-content {
  flex: 1;
}

.guide-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.guide-desc {
  font-size: 13px;
  line-height: 1.6;
  color: #666;
}

/* 图表样式 */
.chart-section {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chart-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chart-label {
  width: 80px;
  font-size: 14px;
  color: #555;
  flex-shrink: 0;
}

.chart-bar {
  flex: 1;
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.chart-fill {
  height: 100%;
  background: linear-gradient(90deg, #8b7ad8, #9b8ce8);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.chart-value {
  width: 40px;
  font-size: 14px;
  color: #8b7ad8;
  font-weight: 600;
  flex-shrink: 0;
  text-align: right;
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
  box-shadow: 0 -4px 16px rgba(139, 122, 216, 0.15);
}

.btn-share {
  flex: 1;
  padding: 14px 20px;
  background: white;
  color: #8b7ad8;
  border: 2px solid #8b7ad8;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;
}

.btn-share:hover {
  background: #f5f5ff;
}

.btn-match {
  flex: 2;
  padding: 12px 20px;
  background: linear-gradient(135deg, #8b7ad8 0%, #9b8ce8 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 4px 16px rgba(139, 122, 216, 0.4);
}

.match-avatars {
  display: flex;
  align-items: center;
}

.match-avatars img {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid white;
  margin-left: -8px;
  object-fit: cover;
  background: #f0f0f0;
}

.match-avatars img:first-child {
  margin-left: 0;
}
</style>

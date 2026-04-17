<template>
  <div class="mbti-report">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">INTJ性格类型报告</div>
      <div class="header-right"></div>
    </div>

    <!-- 页面内容 -->
    <div class="report-content">
      <!-- 页面标题 -->
      <div class="page-title">
        <h1>INTJ性格分析</h1>
        <span class="subtitle">精简版·每模块≤100字</span>
      </div>

      <!-- 一、INTJ四个字母释义及条状图 -->
      <div class="card section-1">
        <div class="section-header">
          <span class="section-number">一</span>
          <span class="section-name">INTJ四个字母释义及条状图</span>
        </div>
        <div class="letter-grid">
          <div class="letter-item">
            <div class="letter-label">I<span>内向</span></div>
            <div class="letter-desc">向内汲取能量，专注内心思考，厌恶无意义互动</div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 95%;"></div>
            </div>
            <div class="progress-text">95%</div>
          </div>
          <div class="letter-item">
            <div class="letter-label">N<span>直觉</span></div>
            <div class="letter-desc">关注规律与未来，擅长抽象推演，忽略琐碎细节</div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 60%;"></div>
            </div>
            <div class="progress-text">60%</div>
          </div>
          <div class="letter-item">
            <div class="letter-label">T<span>思考</span></div>
            <div class="letter-desc">以逻辑为核心判断，冷静客观，排斥情绪干扰</div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 91%;"></div>
            </div>
            <div class="progress-text">91%</div>
          </div>
          <div class="letter-item">
            <div class="letter-label">J<span>判断</span></div>
            <div class="letter-desc">偏好计划与秩序，快速决策，厌恶模糊状态</div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 85%;"></div>
            </div>
            <div class="progress-text">85%</div>
          </div>
        </div>
      </div>

      <!-- 二、核心性格内核 -->
      <div class="card section-2">
        <div class="section-header">
          <span class="section-number">二</span>
          <span class="section-name">核心性格内核</span>
        </div>
        <div class="core-content">
          <p>核心是理性驱动的秩序构建者，以内向思考为基础，用直觉捕规律、逻辑判对错、秩序控内在。不依赖外部反馈，看重逻辑自洽与内在秩序，厌恶混乱与无意义内耗。</p>
        </div>
      </div>

      <!-- 三、信息处理模式 -->
      <div class="card section-3">
        <div class="section-header">
          <span class="section-number">三</span>
          <span class="section-name">信息处理模式</span>
        </div>
        <div class="core-content">
          <p>感知上筛选抽象有价值信息，提炼规律；判断决策以逻辑为核心，客观严谨，排斥情绪干扰，快速得出结论并转化为秩序，避免信息模糊悬而未决。</p>
        </div>
      </div>

      <!-- 四、思维运作特征 -->
      <div class="card section-4">
        <div class="section-header">
          <span class="section-number">四</span>
          <span class="section-name">思维运作特征</span>
        </div>
        <div class="core-content">
          <p>偏好"本质到现象"的逆向推演，追求严谨自洽的逻辑闭环，擅长前瞻性推演，能预判趋势与问题，大脑持续处于思考、完善的本能状态。</p>
        </div>
      </div>

      <!-- 五、情绪与内在状态 -->
      <div class="card section-5">
        <div class="section-header">
          <span class="section-number">五</span>
          <span class="section-name">情绪与内在状态</span>
        </div>
        <div class="core-content">
          <p>情绪受内在逻辑与秩序影响，正向源于逻辑闭环，负向源于秩序被破坏；内敛理性，自行消化情绪，内心秩序感极强，规则被打破会产生强烈不适。</p>
        </div>
      </div>

      <!-- 六、行为风格倾向 -->
      <div class="card section-6">
        <div class="section-header">
          <span class="section-number">六</span>
          <span class="section-name">行为风格倾向</span>
        </div>
        <div class="core-content">
          <p>内敛寡言、精准表达，专注深度拒绝浅尝辄止，计划先行厌恶混乱，坚持自我不轻易妥协，所有行为围绕理性、秩序、效率展开。</p>
        </div>
      </div>

      <!-- 七、自我认知与价值观 -->
      <div class="card section-7">
        <div class="section-header">
          <span class="section-number">七</span>
          <span class="section-name">自我认知与价值观</span>
        </div>
        <div class="core-content">
          <p>自我认知清晰客观，不依赖外部评价；不盲从无逻辑规则，认可合理秩序；认为意义源于逻辑闭环与内在价值实现，规避无意义消耗。</p>
        </div>
      </div>

      <!-- 八、性格优势特质 -->
      <div class="card section-8">
        <div class="section-header">
          <span class="section-number">八</span>
          <span class="section-name">性格优势特质</span>
        </div>
        <div class="advantage-grid">
          <div class="advantage-item">
            <div class="advantage-icon">🧠</div>
            <div class="advantage-text">深度思考能力强</div>
          </div>
          <div class="advantage-item">
            <div class="advantage-icon">⚙️</div>
            <div class="advantage-text">逻辑严谨自洽</div>
          </div>
          <div class="advantage-item">
            <div class="advantage-icon">🔭</div>
            <div class="advantage-text">前瞻性突出</div>
          </div>
          <div class="advantage-item">
            <div class="advantage-icon">💪</div>
            <div class="advantage-text">内在坚定自律</div>
          </div>
          <div class="advantage-item">
            <div class="advantage-icon">🎯</div>
            <div class="advantage-text">自我认知清晰</div>
          </div>
        </div>
        <div class="advantage-note">
          <p>均为纯性格自带的正向特质，不涉及能力延伸</p>
        </div>
      </div>

      <!-- 九、性格内在张力 -->
      <div class="card section-9">
        <div class="section-header">
          <span class="section-number">九</span>
          <span class="section-name">性格内在张力</span>
        </div>
        <div class="tension-list">
          <div class="tension-item">
            <span class="tension-label">完美主义</span>
            <span class="tension-separator">vs</span>
            <span class="tension-desc">现实落地</span>
          </div>
          <div class="tension-item">
            <span class="tension-label">深度思考</span>
            <span class="tension-separator">vs</span>
            <span class="tension-desc">情绪压抑</span>
          </div>
          <div class="tension-item">
            <span class="tension-label">秩序需求</span>
            <span class="tension-separator">vs</span>
            <span class="tension-desc">突发变化</span>
          </div>
          <div class="tension-item">
            <span class="tension-label">理性追求</span>
            <span class="tension-separator">vs</span>
            <span class="tension-desc">情绪存在</span>
          </div>
        </div>
        <div class="tension-note">
          <p>均源于自身性格，易引发内耗</p>
        </div>
      </div>

      <!-- 十、独处与环境偏好 -->
      <div class="card section-10">
        <div class="section-header">
          <span class="section-number">十</span>
          <span class="section-name">独处与环境偏好</span>
        </div>
        <div class="core-content">
          <p>独处是能量补给，需大量独处梳理思考；偏好安静整洁、可预测的环境，厌恶嘈杂混乱与无逻辑变化，贴合自身秩序需求。</p>
        </div>
      </div>

      <!-- 底部操作栏 -->
      <div class="bottom-actions">
        <button class="btn-share" @click="shareReport">
          <v-icon size="18">mdi-home-variant</v-icon>
          <span>分享到家园</span>
        </button>
        <button class="btn-match" @click="findMatch">
          <div class="match-avatars">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" alt="avatar1" />
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop" alt="avatar2" />
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop" alt="avatar3" />
          </div>
          <span>寻找合拍的人</span>
        </button>
      </div>

      <!-- 更多操作 -->
      <div class="more-actions">
        <div class="action-item" @click="retest">
          <v-icon size="18">mdi-refresh</v-icon>
          <span>重新测试</span>
        </div>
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
  // 跳转到发布页面，携带MBTI报告分享数据
  router.push({
    path: '/publish',
    query: {
      shareType: 'mbti',
      mbtiType: 'INTJ',
      title: 'INTJ性格分析报告'
    }
  })
}

const retest = () => {
  router.push('/assessment/jung')
}

const findMatch = () => {
  router.push('/match-users')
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
.mbti-report {
  min-height: 100vh;
  background: linear-gradient(180deg, #f0f4f8 0%, #e8eef4 100%);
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
  box-shadow: 0 2px 8px rgba(63, 81, 181, 0.08);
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
  color: #3f51b5;
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: #e8eaf6;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #3f51b5;
  letter-spacing: 0.5px;
}

.header-right {
  width: 36px;
}

/* 页面内容 */
.report-content {
  padding: 16px;
  padding-bottom: 100px;
}

/* 页面标题 */
.page-title {
  text-align: center;
  margin-bottom: 20px;
}

.page-title h1 {
  font-size: 26px;
  font-weight: 700;
  color: #1a237e;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.subtitle {
  font-size: 13px;
  color: #7986cb;
  font-weight: 400;
}

/* 卡片通用样式 */
.card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 14px;
  box-shadow: 0 2px 12px rgba(63, 81, 181, 0.06);
  border: 1px solid rgba(63, 81, 181, 0.08);
}

/* 模块标题 */
.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e8eaf6;
}

.section-number {
  font-size: 18px;
  font-weight: 700;
  color: white;
  background: linear-gradient(135deg, #5c6bc0 0%, #3f51b5 100%);
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.section-name {
  font-size: 17px;
  font-weight: 600;
  color: #3f51b5;
  flex: 1;
}

/* 一、INTJ四个字母释义及条状图 */
.letter-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.letter-item {
  background: linear-gradient(180deg, #f5f7fa 0%, #fafbfc 100%);
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #e8eaf6;
}

.letter-label {
  font-size: 20px;
  font-weight: 700;
  color: #3f51b5;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.letter-label span {
  font-size: 12px;
  font-weight: 400;
  color: #7986cb;
  background: #e8eaf6;
  padding: 2px 8px;
  border-radius: 4px;
}

.letter-desc {
  font-size: 12px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 10px;
}

.progress-bar {
  height: 8px;
  background: #e8eaf6;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 6px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #7986cb, #5c6bc0);
  border-radius: 4px;
  transition: width 0.6s ease;
}

.progress-text {
  font-size: 12px;
  font-weight: 600;
  color: #5c6bc0;
  text-align: right;
}

/* 核心内容 */
.core-content {
  padding: 12px;
  background: #f8f9fb;
  border-radius: 8px;
  border-left: 3px solid #5c6bc0;
}

.core-content p {
  font-size: 14px;
  line-height: 1.8;
  color: #333;
  margin: 0;
  font-weight: 400;
}

/* 八、性格优势特质 */
.advantage-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 14px;
}

.advantage-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  background: linear-gradient(135deg, #f5f7fa 0%, #fafbfc 100%);
  border-radius: 10px;
  border: 1px solid #e8eaf6;
  transition: all 0.2s ease;
}

.advantage-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(63, 81, 181, 0.12);
}

.advantage-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.advantage-text {
  font-size: 13px;
  font-weight: 500;
  color: #333;
}

.advantage-note {
  text-align: center;
  padding: 10px;
  background: #f0f4f8;
  border-radius: 8px;
}

.advantage-note p {
  font-size: 12px;
  color: #666;
  margin: 0;
  font-style: italic;
}

/* 九、性格内在张力 */
.tension-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 14px;
}

.tension-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 14px;
  background: linear-gradient(180deg, #fff5f5 0%, #fef2f2 100%);
  border-radius: 10px;
  border: 1px solid #ffcdd2;
}

.tension-label {
  font-size: 14px;
  font-weight: 600;
  color: #d32f2f;
  text-align: right;
  flex: 1;
}

.tension-separator {
  font-size: 12px;
  font-weight: 700;
  color: #b71c1c;
  padding: 4px 10px;
  background: white;
  border-radius: 4px;
  border: 1px solid #ffcdd2;
}

.tension-desc {
  font-size: 14px;
  font-weight: 600;
  color: #388e3c;
  text-align: left;
  flex: 1;
}

.tension-note {
  text-align: center;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 8px;
}

.tension-note p {
  font-size: 12px;
  color: #666;
  margin: 0;
  font-style: italic;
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
  box-shadow: 0 -2px 12px rgba(63, 81, 181, 0.1);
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.3s ease;
}

.btn-share:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(63, 81, 181, 0.3);
}

.btn-retest {
  flex: 1;
  padding: 14px 20px;
  background: linear-gradient(135deg, #7986cb 0%, #5c6bc0 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.3s ease;
}

.btn-retest:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(121, 134, 203, 0.3);
}

.btn-match {
  flex: 1.5;
  padding: 14px 20px;
  background: #424242;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.match-avatars {
  display: flex;
  margin-right: 4px;
}

.match-avatars img {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid #424242;
  margin-left: -8px;
}

.match-avatars img:first-child {
  margin-left: 0;
}

/* 更多操作 */
.more-actions {
  background: white;
  border-radius: 12px;
  padding: 8px 0;
  margin-bottom: 80px;
  box-shadow: 0 2px 8px rgba(63, 81, 181, 0.06);
}

.action-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px;
  cursor: pointer;
  border-bottom: 1px solid #f5f5f5;
  transition: all 0.2s ease;
}

.action-item:last-child {
  border-bottom: none;
}

.action-item:hover {
  background: #f8f9fb;
}

.action-item span {
  font-size: 14px;
  color: #333;
}

/* 响应式优化 */
@media (max-width: 360px) {
  .letter-grid {
    grid-template-columns: 1fr;
  }
  
  .advantage-grid {
    grid-template-columns: 1fr;
  }
}
</style>

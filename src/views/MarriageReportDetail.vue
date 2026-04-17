<template>
  <div class="attachment-report">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">依恋类型</div>
      <div class="header-right"></div>
    </div>

    <!-- 页面内容 -->
    <div class="report-content">
      <!-- 依恋类型头部 -->
      <div class="attachment-header">
        <div class="attachment-type">
          <span class="type-text">安全型</span>
          <div class="type-illustration">
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop" alt="安全型" />
          </div>
        </div>
        <div class="type-quote">"在亲密关系中感到舒适和自信"</div>
        <div class="type-tags">
          <span class="tag">信任他人</span>
          <span class="tag">情感稳定</span>
          <span class="tag">独立亲密</span>
        </div>
      </div>

      <!-- 类型描述 -->
      <div class="type-description card">
        <p>安全型依恋是最健康的依恋模式。你在亲密关系中既能保持自我独立，又能与伴侣建立深厚的情感连接。你信任他人，相信自己是值得被爱的，也相信伴侣会给予你支持和关怀。你能够有效沟通自己的需求，同时也尊重伴侣的边界。这种依恋类型让你在亲密关系中感到自在，既能享受独处的时光，也能在亲密中找到满足。</p>
      </div>

      <!-- 亲密关系风格 -->
      <div class="relationship-style card">
        <div class="section-title">
          <span class="title-highlight">亲密关系风格</span>
        </div>
        <div class="style-list">
          <div class="style-item">
            <div class="style-dot green"></div>
            <div class="style-content">
              <div class="style-name">平衡独立与亲密</div>
              <div class="style-desc">你既享受与伴侣的亲密时光，也珍视个人空间。你不会因为伴侣的暂时离开而感到焦虑，也不会过度依赖对方来满足自己的情感需求。这种平衡让你在关系中保持健康的自我。</div>
            </div>
          </div>
          <div class="style-item">
            <div class="style-dot blue"></div>
            <div class="style-content">
              <div class="style-name">有效沟通</div>
              <div class="style-desc">你能够清晰地表达自己的感受和需求，不会因为害怕冲突而压抑自己，也不会在争吵中伤害对方。你理解沟通是解决关系问题的关键，愿意倾听伴侣的想法并寻找双方都能接受的解决方案。</div>
            </div>
          </div>
          <div class="style-item">
            <div class="style-dot orange"></div>
            <div class="style-content">
              <div class="style-name">信任与安全感</div>
              <div class="style-desc">你对伴侣抱有基本的信任，不会无端猜疑或嫉妒。你相信关系是稳定的，即使遇到困难也能共同克服。这种内在的安全感让你能够以开放的心态去爱和被爱。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 亲密关系中的优势 -->
      <div class="relationship-advantages card">
        <div class="section-title">
          <span class="title-highlight">亲密关系中的优势</span>
        </div>
        <div class="advantages-grid">
          <div class="advantage-item green">
            <div class="advantage-title">情绪稳定</div>
            <div class="advantage-desc">能够在压力下保持冷静，为关系提供安全感。</div>
          </div>
          <div class="advantage-item blue">
            <div class="advantage-title">支持伴侣</div>
            <div class="advantage-desc">当伴侣遇到困难时，能够给予理解和实际帮助。</div>
          </div>
          <div class="advantage-item yellow">
            <div class="advantage-title">冲突处理</div>
            <div class="advantage-desc">面对矛盾时能够理性沟通，寻求双赢的解决方案。</div>
          </div>
          <div class="advantage-item pink">
            <div class="advantage-title">自我认知</div>
            <div class="advantage-desc">清楚自己的需求和边界，不会委屈求全。</div>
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
            <div class="suggestion-dot green"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">理解不同依恋类型</div>
              <div class="suggestion-desc">并非所有人都像你一样容易建立安全感。如果伴侣是焦虑型或回避型，试着理解他们的不安来源，给予更多耐心和包容。</div>
            </div>
          </div>
          <div class="suggestion-item">
            <div class="suggestion-dot blue"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">保持觉察</div>
              <div class="suggestion-desc">即使在安全型依恋中，也可能在某些压力情境下表现出焦虑或回避。保持对自己的觉察，及时调整状态。</div>
            </div>
          </div>
          <div class="suggestion-item">
            <div class="suggestion-dot orange"></div>
            <div class="suggestion-content">
              <div class="suggestion-name">持续投资关系</div>
              <div class="suggestion-desc">安全感不是一劳永逸的，需要通过日常的关心、陪伴和沟通来维护。不要让"安全"变成"忽视"。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 适配类型 -->
      <div class="compatible-types card">
        <div class="section-title">
          <span class="title-highlight">与我最适配的类型</span>
        </div>
        <div class="types-list">
          <div class="type-card">
            <div class="type-avatar green">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="安全型" />
            </div>
            <div class="type-info">
              <div class="type-name green">安全型</div>
              <div class="type-desc">两个安全型在一起是最理想的组合，能够相互支持、共同成长。</div>
            </div>
          </div>
          <div class="type-card">
            <div class="type-info reverse">
              <div class="type-name purple">焦虑型</div>
              <div class="type-desc">安全型能够帮助焦虑型建立安全感，但需要有足够的耐心。</div>
            </div>
            <div class="type-avatar purple">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="焦虑型" />
            </div>
          </div>
          <div class="type-card">
            <div class="type-avatar purple">
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" alt="回避型" />
            </div>
            <div class="type-info">
              <div class="type-name purple">回避型</div>
              <div class="type-desc">安全型能够给回避型足够的空间，但需要尊重对方独立的需要。</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部操作栏 -->
      <div class="bottom-actions">
        <button class="btn-share" @click="shareReport">
          <span>分享至家园</span>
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
        <div class="action-item" @click="retakeTest">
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
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const goBack = () => {
  router.back()
}

const shareReport = () => {
  console.log('分享至家园')
}

const findMatch = () => {
  router.push('/match-users')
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
.attachment-report {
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

/* 依恋类型头部 */
.attachment-header {
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 12px;
  position: relative;
  overflow: hidden;
}

.attachment-type {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.type-text {
  font-size: 40px;
  font-weight: 700;
  color: #2e7d32;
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
  background: linear-gradient(90deg, transparent, #81c784);
  transform: translateY(-50%);
}

.title-highlight::before {
  right: 100%;
}

.title-highlight::after {
  left: 100%;
  background: linear-gradient(90deg, #81c784, transparent);
}

/* 亲密关系风格 */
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

.style-dot.green {
  background: #4caf50;
}

.style-dot.blue {
  background: #2196f3;
}

.style-dot.orange {
  background: #ff9800;
}

.style-content {
  flex: 1;
}

.style-name {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
}

.style-name.green {
  color: #4caf50;
}

.style-name.blue {
  color: #2196f3;
}

.style-name.orange {
  color: #ff9800;
}

.style-desc {
  font-size: 14px;
  line-height: 1.7;
  color: #666;
}

/* 亲密关系中的优势 */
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

.advantage-item.green {
  background: #e8f5e9;
}

.advantage-item.blue {
  background: #e3f2fd;
}

.advantage-item.yellow {
  background: #fff8e1;
}

.advantage-item.pink {
  background: #fce4ec;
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

.suggestion-dot.green {
  background: #4caf50;
}

.suggestion-dot.blue {
  background: #2196f3;
}

.suggestion-dot.orange {
  background: #ff9800;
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

/* 适配类型 */
.types-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.type-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 12px;
}

.type-avatar {
  width: 70px;
  height: 70px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.type-avatar.green {
  background: #e8f5e9;
}

.type-avatar.purple {
  background: #f3e5f5;
}

.type-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.type-info {
  flex: 1;
}

.type-info.reverse {
  text-align: right;
}

.type-name {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
}

.type-name.green {
  color: #4caf50;
}

.type-name.purple {
  color: #9b7cb6;
}

.type-desc {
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
  background: #81c784;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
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

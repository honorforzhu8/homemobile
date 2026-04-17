<template>
  <div class="profile-about">
    <div class="content-area">
      <!-- 照片卡片1 -->
      <div class="photo-card" v-if="user?.photos?.[0]">
        <img :src="user.photos[0]" class="photo-large" />
        <button class="qa-yo-btn" @click="$emit('sendHi', 'photo', user.photos[0])">yo</button>
      </div>

      <!-- 基础资料 -->
      <div class="section-card" v-if="user?.basicInfo?.length">
        <div class="section-header-row">
          <span class="section-title">基础资料</span>
        </div>
        <div class="basic-info-list">
          <div v-for="(item, index) in user.basicInfo" :key="index" class="basic-info-pill">
            <svg class="info-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
              <path v-if="item.type === 'height'" d="M7 17V7h2v10H7zm4 0V7h2v10h-2zm4 0V7h2v10h-2z"/>
              <path v-else-if="item.type === 'zodiac'" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              <path v-else-if="item.type === 'education'" d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
              <path v-else-if="item.type === 'job'" d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
              <path v-else-if="item.type === 'marriage'" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
              <path v-else d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span class="basic-info-text">{{ item.value }}</span>
          </div>
        </div>
      </div>

      <!-- 我的认证 -->
      <div class="section-card" v-if="user?.certifications?.length">
        <div class="section-header-row">
          <span class="section-title">我的认证</span>
        </div>
        <div class="cert-list-row" style="cursor:pointer" @click="showCertModal = true">
          <div v-for="(cert, index) in user.certifications" :key="index" class="cert-pill" :class="{ certified: cert.done }">
            <svg class="cert-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path v-if="cert.name === '头像'" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              <path v-else-if="cert.name === '实名'" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-9 6H9v2h2v-2zm0-4H9v2h2V6zm4 8h-2v2h2v-2zm0-4h-2v2h2v-2z"/>
              <path v-else d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
            <svg v-if="cert.done" class="cert-check-inline" width="12" height="12" viewBox="0 0 24 24" fill="#07c160">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
            <span class="cert-name-text">{{ cert.name }}</span>
          </div>
        </div>
      </div>

      <!-- 照片卡片2 -->
      <div class="photo-card" v-if="user?.photos?.[1]">
        <img :src="user.photos[1]" class="photo-large" />
        <button class="qa-yo-btn" @click="$emit('sendHi', 'photo', user.photos[1])">yo</button>
      </div>

      <!-- Q&A 卡片1 -->
      <div class="section-card qa-card" v-if="user?.qaList?.[0]">
        <div class="qa-simple">
          <div class="qa-question-simple">{{ user.qaList[0].question }}</div>
          <div class="qa-answer-simple">{{ user.qaList[0].answer }}</div>
        </div>
        <button class="qa-yo-btn qa-yo-btn-right" @click="$emit('sendHi', 'qa', user.qaList[0])">yo</button>
      </div>

      <!-- Q&A 卡片2 -->
      <div class="section-card qa-card" v-if="user?.qaList?.[1]">
        <div class="qa-simple">
          <div class="qa-question-simple">{{ user.qaList[1].question }}</div>
          <div class="qa-answer-simple">{{ user.qaList[1].answer }}</div>
        </div>
        <button class="qa-yo-btn qa-yo-btn-right" @click="$emit('sendHi', 'qa', user.qaList[1])">yo</button>
      </div>

      <!-- 照片卡片3 -->
      <div class="photo-card" v-if="user?.photos?.[2]">
        <img :src="user.photos[2]" class="photo-large" />
        <button class="qa-yo-btn" @click="$emit('sendHi', 'photo', user.photos[2])">yo</button>
      </div>

      <!-- Q&A 卡片3 -->
      <div class="section-card qa-card" v-if="user?.qaList?.[2]">
        <div class="qa-simple">
          <div class="qa-question-simple">{{ user.qaList[2].question }}</div>
          <div class="qa-answer-simple">{{ user.qaList[2].answer }}</div>
        </div>
        <button class="qa-yo-btn qa-yo-btn-right" @click="$emit('sendHi', 'qa', user.qaList[2])">yo</button>
      </div>

      <!-- Q&A 卡片4 -->
      <div class="section-card qa-card" v-if="user?.qaList?.[3]">
        <div class="qa-simple">
          <div class="qa-question-simple">{{ user.qaList[3].question }}</div>
          <div class="qa-answer-simple">{{ user.qaList[3].answer }}</div>
        </div>
        <button class="qa-yo-btn qa-yo-btn-right" @click="$emit('sendHi', 'qa', user.qaList[3])">yo</button>
      </div>

      <!-- 照片卡片4 -->
      <div class="photo-card" v-if="user?.photos?.[3]">
        <img :src="user.photos[3]" class="photo-large" />
        <button class="qa-yo-btn" @click="$emit('sendHi', 'photo', user.photos[3])">yo</button>
      </div>

      <!-- 魂韵测试 -->
      <div class="section-card mbti-card" v-if="user?.mbti">
        <div class="section-header-row">
          <span class="section-title">魂韵测试</span>
          <span class="section-link">揭秘你们的合拍度 ></span>
        </div>
        <div class="mbti-bubbles">
          <div class="bubble bubble-pink"></div>
          <div class="bubble bubble-blue"></div>
          <div class="bubble bubble-yellow"></div>
          <div class="bubble bubble-green"></div>
          <div class="mbti-center-new">
            <div class="mbti-label-small">MBTI类型</div>
            <div class="mbti-result">{{ user.mbti }} {{ user.mbtiTitle }}</div>
          </div>
        </div>
        <button class="qa-yo-btn mbti-yo-btn" @click="$emit('sendHi', 'mbti', { mbti: user.mbti, mbtiTitle: user.mbtiTitle })">yo</button>
      </div>

      <!-- 照片卡片5 -->
      <div class="photo-card" v-if="user?.photos?.[4]">
        <img :src="user.photos[4]" class="photo-large" />
        <button class="qa-yo-btn" @click="$emit('sendHi', 'photo', user.photos[4])">yo</button>
      </div>

      <!-- 照片卡片6 -->
      <div class="photo-card" v-if="user?.photos?.[5]">
        <img :src="user.photos[5]" class="photo-large" />
        <button class="qa-yo-btn" @click="$emit('sendHi', 'photo', user.photos[5])">yo</button>
      </div>

      <!-- 爱听的歌曲 -->
      <div class="section-card song-card" v-if="user?.favoriteSong">
        <div class="section-header-row">
          <span class="section-title">爱听的歌曲</span>
        </div>
        <div class="song-item">
          <div class="vinyl-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="#1a1a1a"/>
              <circle cx="12" cy="12" r="4" fill="#333"/>
              <circle cx="12" cy="12" r="1.5" fill="#07c160"/>
            </svg>
          </div>
          <div class="song-info">
            <div class="song-name">{{ user.favoriteSong.name }}</div>
            <div class="song-desc">{{ user.favoriteSong.desc }}</div>
          </div>
        </div>
        <button class="qa-yo-btn song-yo-btn" @click="$emit('sendHi', 'song', user.favoriteSong)">yo</button>
      </div>

      <!-- 我的动态 -->
      <div class="section-card moments-card">
        <div class="section-header-row moments-header-row">
          <span class="section-title">我的动态</span>
          <span class="moment-count-badge">{{ userMoments.length }}</span>
        </div>
        <div v-if="userMoments.length > 0" class="moments-preview-list">
          <div v-for="(moment, index) in userMoments" :key="index" class="moment-preview-item">
            <!-- 动态头部：用户头像和昵称 -->
            <div class="moment-header">
              <img :src="user?.avatar || moment.avatar" class="moment-avatar" :alt="user?.nickname">
              <span class="moment-nickname">{{ user?.nickname || moment.nickname }}</span>
            </div>

            <!-- 动态内容 -->
            <div class="moment-content-text">{{ moment.content }}</div>

            <!-- 动态图片/视频 -->
            <div v-if="moment.images && moment.images.length > 0" class="moment-media">
              <div v-for="(img, imgIndex) in moment.images.slice(0, 3)" :key="imgIndex" class="media-wrapper">
                <img :src="img" class="media-image" />
                <!-- 视频播放按钮 -->
                <div v-if="moment.isVideo && imgIndex === 0" class="play-button">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                    <circle cx="12" cy="12" r="12" fill="rgba(0,0,0,0.5)"/>
                    <polygon points="10,8 16,12 10,16" fill="white"/>
                  </svg>
                </div>
              </div>
            </div>

            <!-- 动态底部操作栏 -->
            <div class="moment-actions">
              <!-- Yo 私信按钮 -->
              <button class="action-btn yo-btn" @click="sendYo(moment)">
                <span class="yo-icon">Yo</span>
                <span class="yo-text">私信</span>
              </button>

              <!-- 评论 -->
              <button class="action-btn" @click="onComment(moment)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <span class="action-count">{{ moment.comments || 3 }}</span>
              </button>

              <!-- 点赞 -->
              <button class="action-btn" :class="{ liked: moment.isLiked }" @click="toggleLike(moment)">
                <div class="circle-icon small">
                  <svg width="12" height="12" viewBox="0 0 24 24" :fill="moment.isLiked ? '#f59e0b' : 'none'" :stroke="moment.isLiked ? '#f59e0b' : 'currentColor'" stroke-width="1.5">
                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                  </svg>
                </div>
                <span class="action-count" :class="{ liked: moment.isLiked }">{{ moment.likes || 19 }}</span>
              </button>
            </div>
          </div>
        </div>
        <!-- 空状态 -->
        <div v-else class="empty-moments">
          <div class="empty-icon">📭</div>
          <div class="empty-text">还没有发布动态</div>
          <button class="post-moment-btn" @click="$emit('goToPost')">发布第一条动态</button>
        </div>
      </div>

      <!-- 发布动态提示 -->
      <div class="section-card post-prompt-card" v-if="user?.showPostPrompt">
        <div class="post-prompt-content">
          <div class="post-prompt-text">
            <div class="post-prompt-title">发布动态丰富自己的主页</div>
            <div class="post-prompt-subtitle">可以收获更多喜欢</div>
          </div>
          <button class="post-prompt-btn" @click="$emit('goToPost')">立即发布</button>
        </div>
      </div>

      <!-- IP所属地 -->
      <div class="section-card ip-location-card" v-if="user?.ipLocation">
        <div class="section-header-row ip-title-row">
          <span class="section-title">IP所属地</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" class="ip-info-icon" @click="$emit('showIPModal')">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 7v6M12 17h.01" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="ip-location-map">
          <div class="map-bg"></div>
          <div class="location-marker">
            <svg width="32" height="40" viewBox="0 0 24 24" fill="#07c160">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span class="location-name">{{ user.ipLocation }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 认证详情弹窗 -->
  <Teleport to="body">
    <div class="cert-modal-overlay" v-if="showCertModal" @click="showCertModal = false">
      <div class="cert-modal-sheet" @click.stop>
        <div class="cert-modal-header">
          <div class="cert-modal-bg-check">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="12" fill="rgba(7,193,96,0.08)"/>
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="rgba(7,193,96,0.2)"/>
            </svg>
          </div>
          <div class="cert-modal-user-row">
            <img class="cert-modal-avatar" :src="user?.avatar" :alt="user?.nickname" />
            <div class="cert-modal-user-info">
              <div class="cert-modal-name">{{ user?.nickname }} <span>🩷</span></div>
              <div class="cert-modal-title-text">
                <strong>已通过 {{ (user?.certifications?.length || 0) }} 项认证</strong>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" style="margin-left:4px;vertical-align:middle;flex-shrink:0">
                  <circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 17h.01" stroke-linecap="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div class="cert-modal-list">
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M5 19c0-2.2 1.8-4 4-4h2"/><path d="M13 10h4M13 14h3"/></svg>
                <div class="cert-modal-item-check"><svg width="8" height="8" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></div>
              </div>
              <div class="cert-modal-item-info">
                <div class="cert-modal-item-title">实名已认证</div>
                <div class="cert-modal-item-desc">认证方式：居民身份证</div>
              </div>
            </div>
            <div class="cert-modal-item-score">
              <div class="cert-score-row"><span class="cert-score-num">99</span><span class="cert-score-unit">%</span></div>
              <div class="cert-score-label">可信度</div>
            </div>
          </div>
          <div class="cert-modal-divider"></div>
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M5 19c0-2.2 1.8-4 4-4h2"/><path d="M13 10h4M13 14h3"/><path d="M19 5l-1.5-3M5 5l1.5-3" stroke-width="1.5"/></svg>
                <div class="cert-modal-item-check"><svg width="8" height="8" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></div>
              </div>
              <div class="cert-modal-item-info">
                <div class="cert-modal-item-title">学历已认证</div>
                <div class="cert-modal-item-desc">认证方式：学信网在线认证</div>
                <div class="cert-modal-item-desc">上海交通大学</div>
              </div>
            </div>
            <div class="cert-modal-item-score">
              <div class="cert-score-row"><span class="cert-score-num">99</span><span class="cert-score-unit">%</span></div>
              <div class="cert-score-label">可信度</div>
            </div>
          </div>
          <div class="cert-modal-divider"></div>
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M7 19c0-2.8 2.2-5 5-5s5 2.2 5 5"/></svg>
                <div class="cert-modal-item-check"><svg width="8" height="8" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></div>
              </div>
              <div class="cert-modal-item-info">
                <div class="cert-modal-item-title">头像已认证</div>
                <div class="cert-modal-item-desc">认证方式：头像完成人脸对比</div>
              </div>
            </div>
            <div class="cert-modal-item-score">
              <div class="cert-score-row"><span class="cert-score-num">99</span><span class="cert-score-unit">%</span></div>
              <div class="cert-score-label">可信度</div>
            </div>
          </div>
          <div class="cert-modal-divider"></div>
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><circle cx="15" cy="11" r="2.2"/><path d="M9 13.2c0 0 1 1.8 3 1.8s3-1.8 3-1.8"/></svg>
                <div class="cert-modal-item-check"><svg width="8" height="8" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></div>
              </div>
              <div class="cert-modal-item-info">
                <div class="cert-modal-item-title">婚况已认证</div>
                <div class="cert-modal-item-desc">认证时间：2026.03.29</div>
                <div class="cert-modal-item-desc">认证方式：授权第三方核验婚况</div>
              </div>
            </div>
            <div class="cert-modal-item-score">
              <div class="cert-score-row"><span class="cert-score-num">99</span><span class="cert-score-unit">%</span></div>
              <div class="cert-score-label">可信度</div>
            </div>
          </div>
        </div>
        <div class="cert-modal-footer">
          <button class="cert-modal-confirm-btn" @click="showCertModal = false">我知道了</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { User } from '@/data/user-profile'

const props = defineProps<{
  user: User | null
}>()

const emit = defineEmits<{
  'sendHi': [contentType: string, contentData: any]
  'goToPost': []
  'showIPModal': []
}>()

const router = useRouter()
const showCertModal = ref(false)

// 模拟动态数据
const userMoments = computed(() => {
  // 如果用户有动态数据则使用
  if (props.user?.moments && props.user.moments.length > 0) {
    return props.user.moments.map((m, index) => ({
      ...m,
      id: m.id || (props.user?.id ? props.user.id * 100 + index : 401 + index),
      nickname: props.user?.nickname || '春雪化风',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    }))
  }

  // 默认模拟数据 - 增加更多动态
  // 使用401-405的ID，避免与其他postId冲突
  return [
    {
      id: 401,
      nickname: props.user?.nickname || '春雪化风',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      content: '97年沪漂，在同行业深耕多年，工作之余喜欢记录生活。\n\n相信缘分，希望老天爷早点安排！',
      images: [
        'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=600&fit=crop',
      ],
      isVideo: true,
      comments: 3,
      likes: 19,
      isLiked: false,
    },
    {
      id: 402,
      nickname: props.user?.nickname || '春雪化风',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      content: '电量满格\n周末充电成功🌱',
      images: [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      ],
      isVideo: false,
      comments: 5,
      likes: 12,
      isLiked: true,
    },
    {
      id: 403,
      nickname: props.user?.nickname || '春雪化风',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      content: '今日咖啡探店打卡～\n这家店的拿铁很不错，环境也很适合放空',
      images: [
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop',
      ],
      isVideo: false,
      comments: 8,
      likes: 25,
      isLiked: false,
    },
    {
      id: 404,
      nickname: props.user?.nickname || '春雪化风',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      content: '最近在追的剧，有没有小伙伴一起讨论呀～',
      images: [
        'https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?w=800&h=600&fit=crop',
      ],
      isVideo: false,
      comments: 12,
      likes: 34,
      isLiked: false,
    },
    {
      id: 405,
      nickname: props.user?.nickname || '春雪化风',
      avatar: props.user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      content: '健身打卡 Day 7\n坚持就是胜利💪',
      images: [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      ],
      isVideo: true,
      comments: 6,
      likes: 28,
      isLiked: true,
    },
  ]
})

// 跳转到动态页面
const goToMoments = () => {
  router.push(`/user/${props.user?.id}/moments`)
}

// 发送 Yo 私信
const sendYo = (moment: any) => {
  console.log('发送 Yo 给:', moment.nickname)
  emit('sendHi', 'moment', moment)
}

// 评论 - 跳转到帖子详情页
const onComment = (moment: any) => {
  router.push(`/post/${moment.id}`)
}

// 点赞/取消点赞
const toggleLike = (moment: any) => {
  moment.isLiked = !moment.isLiked
  moment.likes += moment.isLiked ? 1 : -1
}
</script>

<style scoped>
.profile-about {
  padding-bottom: 100px;
}

/* 内容区域 */
.content-area {
  padding: 0 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 照片卡片 */
.photo-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background: white;
}

.photo-large {
  width: 100%;
  height: auto;
  min-height: 300px;
  object-fit: cover;
  display: block;
}

.qa-yo-btn {
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #8b7ad8;
  border: none;
  color: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139, 122, 216, 0.4);
}

/* 卡片样式 */
.section-card {
  background: white;
  border-radius: 16px;
  padding: 16px;
}

.section-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.section-link {
  font-size: 13px;
  color: #07c160;
}

.moment-count-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0;
  background: transparent;
  color: #666;
  font-size: 12px;
  font-weight: 600;
}

/* 基础资料列表 */
.basic-info-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.basic-info-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: #f8f8f8;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
}

.info-icon-svg {
  flex-shrink: 0;
}

.basic-info-text {
  color: #333;
}

/* 认证列表 */
.cert-list-row {
  display: flex;
  gap: 10px;
}

.cert-pill {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  background: #f5f5f5;
  border-radius: 20px;
  font-size: 13px;
  color: #999;
}

.cert-pill.certified {
  background: #e8f5e9;
  color: #07c160;
}

.cert-icon-svg {
  flex-shrink: 0;
}

.cert-check-inline {
  flex-shrink: 0;
}

.cert-name-text {
  margin-left: 2px;
}

/* Q&A 简化版 */
.qa-card {
  position: relative;
  padding-bottom: 60px;
}

.qa-simple {
  padding: 4px 0;
}

.qa-question-simple {
  font-size: 13px;
  color: #999;
  margin-bottom: 6px;
}

.qa-answer-simple {
  font-size: 16px;
  color: #333;
  font-weight: 500;
}

.qa-yo-btn-right {
  position: absolute;
  bottom: 12px;
  right: 12px;
}

/* 魂韵测试区域 */
.mbti-card {
  position: relative;
  padding-bottom: 24px;
}

.mbti-yo-btn {
  position: absolute;
  bottom: 24px;
  right: 16px;
}

.mbti-bubbles {
  position: relative;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bubble {
  position: absolute;
  border-radius: 50%;
}

.bubble-pink {
  width: 60px;
  height: 60px;
  background: rgba(255, 182, 193, 0.4);
  top: 10px;
  left: 20%;
}

.bubble-blue {
  width: 40px;
  height: 40px;
  background: rgba(173, 216, 230, 0.5);
  top: 5px;
  right: 25%;
}

.bubble-yellow {
  width: 50px;
  height: 50px;
  background: rgba(255, 223, 186, 0.5);
  bottom: 15px;
  left: 15%;
}

.bubble-green {
  width: 70px;
  height: 70px;
  background: rgba(144, 238, 144, 0.3);
  bottom: 10px;
  right: 10%;
}

.mbti-center-new {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c8f6e8 0%, #a8e6cf 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.mbti-label-small {
  font-size: 11px;
  color: #666;
  margin-bottom: 4px;
}

.mbti-result {
  font-size: 16px;
  font-weight: 600;
  color: #2d6a4f;
  text-align: center;
  line-height: 1.3;
}

/* 爱听的歌曲 */
.song-card {
  position: relative;
}

.song-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.vinyl-icon {
  flex-shrink: 0;
}

.song-info {
  flex: 1;
}

.song-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.song-desc {
  font-size: 13px;
  color: #999;
}

.song-yo-btn {
  position: absolute;
  bottom: 16px;
  right: 16px;
}

/* 发布动态提示 */
.post-prompt-card {
  padding: 16px;
}

.post-prompt-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.post-prompt-text {
  flex: 1;
}

.post-prompt-title {
  font-size: 15px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.post-prompt-subtitle {
  font-size: 13px;
  color: #999;
}

.post-prompt-btn {
  padding: 8px 16px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
}

/* IP所属地 */
.ip-location-card {
  padding: 16px;
}

.ip-title-row {
  gap: 4px;
}

.ip-info-icon {
  margin-left: -6px;
}

.ip-location-map {
  position: relative;
  height: 140px;
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e9 100%);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 12px;
}

.map-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0.3;
  background: 
    linear-gradient(45deg, transparent 48%, #c8e6c9 49%, #c8e6c9 51%, transparent 52%),
    linear-gradient(-45deg, transparent 48%, #c8e6c9 49%, #c8e6c9 51%, transparent 52%);
  background-size: 30px 30px;
}

.location-marker {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.location-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

/* 我的动态卡片 */
.moments-card {
  padding: 16px;
}

.moments-header-row {
  justify-content: flex-start;
  gap: 0px;
}

.moments-preview-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.moment-preview-item {
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.moment-preview-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

/* 动态头部 */
.moment-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.moment-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.moment-nickname {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

/* 动态内容 */
.moment-content-text {
  font-size: 14px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 10px;
  white-space: pre-line;
}

/* 动态媒体 */
.moment-media {
  margin-bottom: 12px;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  gap: 8px;
}

.media-wrapper {
  position: relative;
  flex: 1;
  aspect-ratio: 16/10;
  background: #f0f0f0;
  border-radius: 8px;
  overflow: hidden;
}

.media-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 视频播放按钮 */
.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
}

/* 动态操作栏 */
.moment-actions {
  display: flex;
  align-items: center;
  justify-content: space-around;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #666;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 16px;
  transition: all 0.2s;
}

.action-btn:hover {
  background: #f5f5f5;
}

.action-btn svg {
  width: 18px;
  height: 18px;
}

/* Yo 按钮特殊样式 */
.yo-btn {
  color: #667eea;
}

.yo-icon {
  font-size: 12px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.yo-text {
  font-size: 13px;
}

.action-count {
  font-size: 13px;
  color: #666;
}

.action-count.liked {
  color: #f59e0b;
}

.action-btn.liked {
  color: #f59e0b;
}

/* 空状态 */
.empty-moments {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  text-align: center;
}

.empty-icon {
  font-size: 40px;
  margin-bottom: 12px;
}

.empty-text {
  font-size: 14px;
  color: #999;
  margin-bottom: 16px;
}

.post-moment-btn {
  padding: 10px 20px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
}

/* ===== 认证详情弹窗（Teleport到body，需要:global） ===== */
:global(.cert-modal-overlay) {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

:global(.cert-modal-sheet) {
  background: #fff;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  overflow: hidden;
  animation: certSlideUp 0.28s ease;
}

@keyframes certSlideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

:global(.cert-modal-header) {
  position: relative;
  padding: 24px 20px 16px;
  background: linear-gradient(160deg, #f0faf4 0%, #fff 60%);
  overflow: hidden;
}

:global(.cert-modal-bg-check) {
  position: absolute;
  right: -10px;
  top: -10px;
  opacity: 0.5;
  transform: scale(2.5);
}

:global(.cert-modal-user-row) {
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 1;
}

:global(.cert-modal-avatar) {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

:global(.cert-modal-user-info) {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

:global(.cert-modal-name) {
  font-size: 15px;
  color: #555;
}

:global(.cert-modal-title-text) {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  display: flex;
  align-items: center;
}

:global(.cert-modal-list) {
  padding: 0 20px;
}

:global(.cert-modal-item) {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 18px 0;
}

:global(.cert-modal-item-left) {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  flex: 1;
}

:global(.cert-modal-item-icon) {
  position: relative;
  width: 40px;
  height: 40px;
  background: #f4fdf7;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

:global(.cert-modal-item-check) {
  position: absolute;
  bottom: -3px;
  right: -3px;
  width: 14px;
  height: 14px;
  background: #07c160;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid #fff;
}

:global(.cert-modal-item-info) {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-top: 2px;
}

:global(.cert-modal-item-title) {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

:global(.cert-modal-item-desc) {
  font-size: 13px;
  color: #888;
  line-height: 1.5;
}

:global(.cert-modal-item-score) {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;
  padding-top: 2px;
}

:global(.cert-score-row) {
  display: flex;
  align-items: flex-end;
  line-height: 1;
}

:global(.cert-score-num) {
  font-size: 32px;
  font-weight: 700;
  color: #07c160;
  line-height: 1;
}

:global(.cert-score-unit) {
  font-size: 16px;
  font-weight: 600;
  color: #07c160;
  line-height: 1;
  align-self: flex-end;
  margin-bottom: 4px;
  margin-left: 1px;
}

:global(.cert-score-label) {
  font-size: 11px;
  color: #07c160;
  margin-top: 2px;
  text-align: right;
}

:global(.cert-modal-divider) {
  height: 1px;
  background: #f0f0f0;
}

:global(.cert-modal-footer) {
  padding: 16px 20px 24px;
}

:global(.cert-modal-confirm-btn) {
  width: 100%;
  height: 50px;
  background: #07c160;
  color: #fff;
  font-size: 17px;
  font-weight: 600;
  border: none;
  border-radius: 100px;
  cursor: pointer;
  letter-spacing: 0.5px;
}
</style>

<template>
  <div class="fate-card-wrapper">
    <div class="card-container" ref="cardContainer">
      <div
        class="user-card"
        :style="cardStyle"
        @touchstart="onTouchStart"
        @touchmove="onTouchMove"
        @touchend="onTouchEnd"
        @mousedown="onMouseDown"
      >
        <!-- 用户信息卡片 -->
        <div class="user-info-card">
          <div class="user-info-main">
            <img :src="currentUser.avatar" class="user-info-avatar" />
            <div class="user-info-right">
              <div class="user-info-top">
                <span class="user-info-nickname">{{ currentUser.nickname }}</span>
                <div class="user-cert-badge" v-if="currentUser.verify">
                  <svg class="cert-icon" width="14" height="14" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  <span>{{ currentUser.verify }}</span>
                </div>
              </div>
              <div class="user-info-bottom">
                <span class="user-info-detail">{{ currentUser.age }}岁 · {{ currentUser.school?.split(' · ')[0] }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 个性标签区域 -->
        <div class="profile-tags-section" v-if="currentUser.tags?.length">
          <div class="profile-tags-row">
            <div v-for="tag in currentUser.tags.slice(0, 5)" :key="tag.text" class="profile-tag">
              <span v-if="tag.icon" class="tag-icon">{{ tag.icon }}</span>
              <span>{{ tag.text }}</span>
            </div>
          </div>
        </div>

        <!-- 个人简介 -->
        <div class="profile-bio-section" v-if="currentUser.introList?.length">
          <p v-for="(item, index) in currentUser.introList" :key="index" class="bio-text">
            {{ item.icon }} {{ item.text }}
          </p>
          <button class="bio-yo-btn" @click.stop="openWhisperModal">yo</button>
        </div>

        <!-- 照片1 -->
        <div class="photo-card" v-if="currentUser.photoCards?.[0]">
          <img :src="currentUser.photoCards[0].image" class="photo-large" />
          <button class="qa-yo-btn" @click.stop="$emit('sayHi', 'photo')">yo</button>
        </div>

        <!-- 基础资料 -->
        <div class="section-card" v-if="currentUser.basicInfo?.length">
          <div class="section-header-row">
            <span class="section-title">基础资料</span>
          </div>
          <div class="basic-info-list">
            <div v-for="(item, index) in currentUser.basicInfo" :key="index" class="basic-info-pill">
              <svg class="info-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span class="basic-info-text">{{ item.text }}</span>
            </div>
          </div>
        </div>

        <!-- 我的认证 -->
        <div class="section-card" v-if="currentUser.verifyItems?.length">
          <div class="section-header-row">
            <span class="section-title">我的认证</span>
          </div>
          <div class="cert-list-row" style="cursor:pointer" @click="showCertModal = true">
            <div v-for="(item, index) in currentUser.verifyItems" :key="index" class="cert-pill certified">
              <svg class="cert-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
              <svg class="cert-check-inline" width="12" height="12" viewBox="0 0 24 24" fill="#07c160">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              <span class="cert-name-text">{{ item.text }}</span>
            </div>
            <!-- 学历认证 -->
            <div class="cert-pill certified">
              <svg class="cert-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
              </svg>
              <svg class="cert-check-inline" width="12" height="12" viewBox="0 0 24 24" fill="#07c160">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              <span class="cert-name-text">学历</span>
            </div>

          </div>
        </div>

        <!-- 照片2 -->
        <div class="photo-card" v-if="currentUser.photoCards?.[1]">
          <img :src="currentUser.photoCards[1].image" class="photo-large" />
          <button class="qa-yo-btn" @click.stop="$emit('sayHi', 'photo')">yo</button>
        </div>

        <!-- Q&A 卡片1 -->
        <div class="section-card qa-card" v-if="currentUser.qaList?.[0]">
          <div class="qa-simple">
            <div class="qa-question-simple">{{ currentUser.qaList[0].question }}</div>
            <div class="qa-answer-simple">{{ currentUser.qaList[0].answer }}</div>
          </div>
          <button class="qa-yo-btn qa-yo-btn-right" @click.stop="$emit('sayHi', currentUser.qaList[0].question)">yo</button>
        </div>

        <!-- Q&A 卡片2 -->
        <div class="section-card qa-card" v-if="currentUser.qaList?.[1]">
          <div class="qa-simple">
            <div class="qa-question-simple">{{ currentUser.qaList[1].question }}</div>
            <div class="qa-answer-simple">{{ currentUser.qaList[1].answer }}</div>
          </div>
          <button class="qa-yo-btn qa-yo-btn-right" @click.stop="$emit('sayHi', currentUser.qaList[1].question)">yo</button>
        </div>

        <!-- 照片3 -->
        <div class="photo-card" v-if="currentUser.photoCards?.[2]">
          <img :src="currentUser.photoCards[2].image" class="photo-large" />
          <button class="qa-yo-btn" @click.stop="$emit('sayHi', 'photo')">yo</button>
        </div>

        <!-- Q&A 卡片3 -->
        <div class="section-card qa-card" v-if="currentUser.qaList?.[2]">
          <div class="qa-simple">
            <div class="qa-question-simple">{{ currentUser.qaList[2].question }}</div>
            <div class="qa-answer-simple">{{ currentUser.qaList[2].answer }}</div>
          </div>
          <button class="qa-yo-btn qa-yo-btn-right" @click.stop="$emit('sayHi', currentUser.qaList[2].question)">yo</button>
        </div>

        <!-- Q&A 卡片4 -->
        <div class="section-card qa-card" v-if="currentUser.qaList?.[3]">
          <div class="qa-simple">
            <div class="qa-question-simple">{{ currentUser.qaList[3].question }}</div>
            <div class="qa-answer-simple">{{ currentUser.qaList[3].answer }}</div>
          </div>
          <button class="qa-yo-btn qa-yo-btn-right" @click.stop="$emit('sayHi', currentUser.qaList[3].question)">yo</button>
        </div>

        <!-- 照片4 -->
        <div class="photo-card" v-if="currentUser.photoCards?.[3]">
          <img :src="currentUser.photoCards[3].image" class="photo-large" />
          <button class="qa-yo-btn" @click.stop="$emit('sayHi', 'photo')">yo</button>
        </div>

        <!-- MBTI 魂韵测试 -->
        <div class="section-card mbti-card" v-if="currentUser.mbti">
          <div class="section-header-row">
            <span class="section-title">魂韵测试</span>
            <span class="section-link" @click="handleCompatibilityClick">揭秘你们的合拍度 ></span>
            <!-- 点击逻辑：
              1. 双方都做过测评(都有mbti) → 跳转 /compatibility 合拍度分析页面
              2. 任一方未完成测评 → 跳转 /assessment/jung 心印测试页面引导
            -->
          </div>
          <div class="mbti-bubbles">
            <div class="bubble bubble-pink"></div>
            <div class="bubble bubble-blue"></div>
            <div class="bubble bubble-yellow"></div>
            <div class="bubble bubble-green"></div>
            <div class="mbti-center-new">
              <div class="mbti-label-small">MBTI类型</div>
              <div class="mbti-result">{{ currentUser.mbti }} {{ currentUser.mbtiTitle }}</div>
            </div>
          </div>
          <button class="qa-yo-btn mbti-yo-btn" @click.stop="$emit('sayHi', 'mbti')">yo</button>
        </div>

        <!-- 照片5 -->
        <div class="photo-card" v-if="currentUser.photoCards?.[4]">
          <img :src="currentUser.photoCards[4].image" class="photo-large" />
          <button class="qa-yo-btn" @click.stop="$emit('sayHi', 'photo')">yo</button>
        </div>

        <!-- 照片6 -->
        <div class="photo-card" v-if="currentUser.photoCards?.[5]">
          <img :src="currentUser.photoCards[5].image" class="photo-large" />
          <button class="qa-yo-btn" @click.stop="$emit('sayHi', 'photo')">yo</button>
        </div>

        <!-- 我的动态 -->
        <div class="section-card moments-card" v-if="currentUser.moments?.length">
          <div class="section-header-row moments-header">
            <span class="section-title moments-title">我的动态<span class="moment-count-badge">{{ currentUser.moments.length }}</span></span>
          </div>
          <div class="moments-preview-list">
            <div v-for="(moment, index) in currentUser.moments" :key="index" class="moment-preview-item">
              <div class="moment-header">
                <img :src="currentUser.avatar" class="moment-avatar" />
                <span class="moment-nickname">{{ currentUser.nickname }}</span>
              </div>
              <div class="moment-content-text">{{ moment.content }}</div>
              <div class="moment-media" v-if="moment.img">
                <img :src="moment.img" class="media-image" />
                <div class="play-button" v-if="moment.isVideo">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                    <circle cx="12" cy="12" r="12" fill="rgba(0,0,0,0.5)"/>
                    <polygon points="10,8 16,12 10,16" fill="white"/>
                  </svg>
                </div>
              </div>
              <div class="moment-actions">
                <YoMessageBtnGroup @message="openWhisperModal" />
                <button class="action-btn" @click="goToPostDetail">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  <span class="action-count">{{ currentUser.moments?.[0]?.comments || 3 }}</span>
                </button>
                <button class="action-btn" @click="handleLikeMoment">
                  <div class="circle-icon small">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                  </div>
                  <span class="action-count">19</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- IP所属地 -->
        <div class="section-card ip-location-card" v-if="currentUser.ipCity">
          <div class="section-header-row ip-title-row">
            <span class="section-title">IP所属地</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" class="ip-info-icon">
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
              <span class="location-name">{{ currentUser.ipCity }}</span>
            </div>
          </div>
        </div>

        <!-- 滑动指示器 -->
        <div class="swipe-indicator left" :class="{ show: swipeOffset < -50 }">
          <span>不喜欢</span>
        </div>
        <div class="swipe-indicator right" :class="{ show: swipeOffset > 50 }">
          <span>喜欢</span>
        </div>
      </div>
    </div>

    <!-- 底部操作栏 - 悬浮不随滚动 -->
    <div class="bottom-action-bar" :style="actionBarStyle">
      <button class="action-btn reject" @click="handleReject">
        <svg class="close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <button class="action-btn message" @click="$emit('sendNote')">
        <svg class="message-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
        </svg>
        <span class="note-text">悄悄话</span>
      </button>
      <button class="action-btn like" @click="handleLike">
        <svg class="heart-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    </div>

    <!-- 用户菜单 -->
    <div v-if="showUserMenu" class="user-menu-overlay" @click="showUserMenu = false">
      <div class="user-menu-sheet" @click.stop>
        <div class="menu-item wechat" @click="$emit('shareUser'); showUserMenu = false">
          <svg viewBox="0 0 24 24" width="20" height="20"><path fill="#07C160" d="M8.5,13.5A1.5,1.5 0 0,1 7,12A1.5,1.5 0 0,1 8.5,10.5A1.5,1.5 0 0,1 10,12A1.5,1.5 0 0,1 8.5,13.5M14.5,13.5A1.5,1.5 0 0,1 13,12A1.5,1.5 0 0,1 14.5,10.5A1.5,1.5 0 0,1 16,12A1.5,1.5 0 0,1 14.5,13.5M18.5,10.5C18.5,10.5 17.5,10.5 17.5,10.5C17.5,10.5 17.5,9.5 17.5,9.5C17.5,6.5 14.5,4 10.5,4C6.5,4 3.5,6.5 3.5,9.5C3.5,12.5 6.5,15 10.5,15C11.5,15 12.5,14.8 13.4,14.5L16,16.5L15.5,14C17,13 18,11.5 18.5,10.5M20.5,14.5C20.5,14.5 19.5,14.5 19.5,14.5C19.5,14.5 19.5,13.5 19.5,13.5C19.5,11.5 17.5,9.5 14.5,9.5C14,9.5 13.5,9.6 13.1,9.7C14.5,11 15.5,12.8 15.5,14.8C15.5,15.3 15.4,15.8 15.3,16.2L17,17.5L16.5,15.5C18.5,15.5 20.5,14.5 20.5,14.5Z"/></svg>
          <span>分享</span>
        </div>
        <div class="menu-item" @click="$emit('reportUser'); showUserMenu = false">举报</div>
        <div class="menu-item" @click="$emit('blockUser'); showUserMenu = false">屏蔽该用户</div>
        <div class="menu-divider"></div>
        <div class="menu-item cancel" @click="showUserMenu = false">取消</div>
      </div>
    </div>

    <!-- 悄悄话弹窗 -->
    <WhisperModal
      v-model:visible="showWhisperModal"
      :user="whisperTargetUser"
      :remaining-count="remainingWhisperCount"
      placeholder="写点什么..."
      @send="onWhisperSend"
    />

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
              <img class="cert-modal-avatar" :src="currentUser?.avatar" :alt="currentUser?.nickname" />
              <div class="cert-modal-user-info">
                <div class="cert-modal-name">{{ currentUser?.nickname }} <span>🩷</span></div>
                <div class="cert-modal-title-text">
                  <strong>已通过 {{ (currentUser?.verifyItems?.length || 0) + 1 }} 项认证</strong>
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
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted, onUnmounted, onActivated, onDeactivated } from 'vue'
import { useRouter } from 'vue-router'
import { useSwipeCard } from './composables/useSwipeCard'
import WhisperModal from '@/components/WhisperModal.vue'
import YoMessageBtnGroup from '@/components/YoMessageBtnGroup.vue'

const router = useRouter()

const emit = defineEmits<{
  (e: 'back'): void
  (e: 'sayHi', topic: string): void
  (e: 'privateMessage'): void
  (e: 'sendNote'): void
  (e: 'shareUser'): void
  (e: 'reportUser'): void
  (e: 'blockUser'): void
  (e: 'exhausted'): void
  (e: 'reject'): void
}>()

const showUserMenu = ref(false)
// 卡片容器引用
const cardContainer = ref<HTMLElement | null>(null)

// 处理"揭秘你们的合拍度"点击
const handleCompatibilityClick = () => {
  // 检查双方是否都做过测评（当前用户 + 匹配用户都有mbti数据）
  const hasCurrentUserMbti = true // 当前登录用户默认已做
  const hasMatchUserMbti = !!currentUser.value?.mbti

  if (hasCurrentUserMbti && hasMatchUserMbti) {
    // 双方都做过测评 → 跳转到合拍度页面
    router.push(`/compatibility?u1=5&u2=${currentUser.value.id}`)
  } else {
    // 未完成测评 → 引导去心印测试页面
    router.push('/assessment/jung')
  }
}

// WhisperModal 状态
const showWhisperModal = ref(false)
const showCertModal = ref(false)
const remainingWhisperCount = ref(1)

// 底部操作栏位置样式 - 固定在底部菜单上方
const actionBarStyle = computed(() => {
  return {
    position: 'fixed' as const,
    bottom: '76px',  // 底部导航栏 56px + 20px 间距
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 100
  }
})

// WhisperModal 目标用户
const whisperTargetUser = computed(() => {
  if (!currentUser.value) return null
  return {
    avatar: currentUser.value.avatar,
    nickname: currentUser.value.nickname,
    meta: currentUser.value.meta,
    age: currentUser.value.age,
  }
})

// 滚动检测相关
const hasRedirected = ref(false)

// 处理滚动事件 - 统一用window滚动检测
const handleScroll = () => {
  if (hasRedirected.value) return
  
  // 使用window滚动距离，更可靠
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  console.log('window 滚动距离:', scrollTop)
  
  // 当滚动超过200px时，跳转到home页面
  if (scrollTop > 200) {
    console.log('滚动超过200px，准备跳转到/home')
    hasRedirected.value = true
    router.push('/home')
  }
}

// 生命周期钩子
onMounted(() => {
  console.log('FateCard 组件挂载')
  hasRedirected.value = false
  
  // 始终监听window滚动，最可靠
  window.addEventListener('scroll', handleScroll, { passive: true })
  console.log('滚动监听已添加到 window')
})

onActivated(() => {
  hasRedirected.value = false
  console.log('FateCard 激活，重置滚动状态')
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onDeactivated(() => {
  window.removeEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  console.log('FateCard 组件卸载')
  hasRedirected.value = false
  window.removeEventListener('scroll', handleScroll)
})

// 打开悄悄话弹窗
const openWhisperModal = () => {
  showWhisperModal.value = true
}

// 跳转到帖子详情
const goToPostDetail = () => {
  // 使用第一条动态的ID，如果没有则使用用户ID作为帖子ID
  const momentId = currentUser.value?.moments?.[0]?.id || currentUser.value?.id || 1
  router.push(`/post/${momentId}`)
}

// 处理点赞动态
const handleLikeMoment = () => {
  // 点赞功能，可以触发事件或本地处理
  console.log('点赞动态')
}

// 发送悄悄话
const onWhisperSend = (content: string) => {
  console.log('发送悄悄话:', content)
  showWhisperModal.value = false
  remainingWhisperCount.value--
  emit('sayHi', 'whisper')
}

const {
  currentUser, swipeOffset,
  cardStyle, isExhausted,
  onTouchStart, onTouchMove, onTouchEnd, onMouseDown,
  onReject, onLike, reset,
} = useSwipeCard(3)

watch(isExhausted, (exhausted) => {
  if (exhausted) {
    emit('exhausted')
  }
})

const handleReject = () => {
  const result = onReject()
  emit('reject')
  // 如果卡片耗尽，触发 exhausted 事件
  if (result === 'waiting') {
    emit('exhausted')
  }
}

const handleLike = () => {
  const result = onLike()
  // 如果卡片耗尽，触发 exhausted 事件
  if (result === 'waiting') {
    emit('exhausted')
  }
}

defineExpose({
  reset,
})
</script>

<style scoped>
.fate-card-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
}

.card-container {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 20px;
}

.user-card {
  background: #f5f5f5;
  position: relative;
  touch-action: pan-y;
}

/* 用户信息卡片 */
.user-info-card {
  margin: 16px;
  margin-top: 16px;
  padding: 16px;
  background: url('https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=400&fit=crop') center/cover no-repeat;
  border-radius: 16px;
  position: relative;
  z-index: 1;
}

.user-info-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 16px;
  z-index: -1;
}

.user-info-main {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.user-info-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 4px solid #fff;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-info-right {
  flex: 1;
  padding-top: 8px;
}

.user-info-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.user-info-nickname {
  font-size: 22px;
  font-weight: 600;
  color: #333;
}

.user-cert-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 500;
}

.cert-icon {
  width: 14px;
  height: 14px;
}

.user-info-bottom {
  display: flex;
  align-items: center;
}

.user-info-detail {
  font-size: 14px;
  color: #666;
  background: rgba(255, 255, 255, 0.7);
  padding: 6px 14px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

/* 个性标签区域 */
.profile-tags-section {
  margin: 0 16px;
}

.profile-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.profile-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  background: white;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}

.tag-icon {
  font-size: 14px;
}

/* 个人简介 */
.profile-bio-section {
  margin: 16px;
  padding: 16px;
  background: white;
  border-radius: 16px;
  position: relative;
}

.bio-text {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: #333;
  line-height: 1.6;
}

.bio-text:last-child {
  margin-bottom: 0;
}

.bio-yo-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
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

/* 照片卡片网格 */
.photo-cards-section {
  margin: 16px;
}

.photo-cards-title {
  font-size: 15px;
  color: #999;
  margin-bottom: 12px;
  text-align: center;
}

.photo-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.photo-card-item {
  position: relative;
  aspect-ratio: 3/4;
  background: #f5f5f5;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
}

.photo-card-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.photo-card-title {
  font-size: 12px;
  color: #999;
  text-align: center;
  line-height: 1.3;
}

.photo-card-number {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 28px;
  height: 28px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0 12px 0 0;
}

.photo-card-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 照片卡片 */
.photo-card {
  margin: 16px;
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

.qa-yo-btn-right {
  position: absolute;
  bottom: 12px;
  right: 12px;
}

/* 区块卡片 */
.section-card {
  margin: 0 16px;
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

.moments-header {
  justify-content: flex-start;
}

.moments-title {
  position: relative;
  display: inline-block;
}

.moment-count-badge {
  position: absolute;
  top: -4px;
  right: -16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: #ff4757;
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  border-radius: 8px;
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

/* Q&A 卡片 */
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

/* MBTI 魂韵测试 */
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

/* 动态 */
.moments-card {
  padding-bottom: 16px;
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

.moment-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.moment-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.moment-nickname {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.moment-content-text {
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
  line-height: 1.5;
}

.moment-media {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 8px;
}

.media-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.moment-actions {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding-top: 8px;
  width: 100%;
}

.moment-actions .action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: #999;
  font-size: 14px;
  cursor: pointer;
  padding: 6px 0;
}

.moment-actions :deep(.yo-message-combo-btn) {
  flex: 0 0 auto;
  background: transparent;
  border-radius: 16px;
  padding: 4px 10px 4px 4px;
  box-shadow: none;
}

.moment-actions :deep(.yo-message-combo-btn .yo-icon) {
  background: #667eea;
  color: white;
  width: 18px;
  height: 18px;
  font-size: 9px;
}

.moment-actions :deep(.yo-message-combo-btn .message-text) {
  color: #667eea;
  font-size: 12px;
}

.action-count {
  color: #666;
}

/* IP所属地 */
.ip-location-card {
  margin-bottom: 100px;
}

.ip-title-row {
  margin-bottom: 12px;
}

.ip-info-icon {
  cursor: pointer;
}

.ip-location-map {
  position: relative;
}

.map-bg {
  height: 80px;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 12px;
}

.location-marker {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.location-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

/* 底部操作栏 - 悬浮不随滚动 */
.bottom-action-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  padding: 12px 20px;
  background: transparent;
  border-radius: 50px;
}

.bottom-action-bar .action-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.bottom-action-bar .action-btn.reject {
  background: rgba(224, 224, 224, 0.9);
  color: #666;
}

.bottom-action-bar .action-btn.message {
  background: linear-gradient(135deg, #8b7ad8 0%, #a78bfa 100%);
  color: #fff;
  width: 80px;
  height: 44px;
  border-radius: 22px;
  flex-direction: row;
  gap: 6px;
  box-shadow: 0 4px 12px rgba(139, 122, 216, 0.4);
}

.bottom-action-bar .action-btn.like {
  background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
  color: #fff;
  box-shadow: 0 4px 12px rgba(255, 107, 157, 0.4);
}

.bottom-action-bar .action-btn:active {
  transform: scale(0.92);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.bottom-action-bar .close-icon,
.bottom-action-bar .heart-icon {
  width: 24px;
  height: 24px;
}

.bottom-action-bar .message-icon {
  width: 18px;
  height: 18px;
}

.bottom-action-bar .note-text {
  font-size: 13px;
  font-weight: 500;
}

/* 滑动指示器 */
.swipe-indicator {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  opacity: 0;
  transition: opacity 0.2s;
  pointer-events: none;
}

.swipe-indicator.left {
  left: 20px;
  background: rgba(102, 102, 102, 0.9);
  color: #fff;
}

.swipe-indicator.right {
  right: 20px;
  background: rgba(255, 107, 157, 0.9);
  color: #fff;
}

.swipe-indicator.show {
  opacity: 1;
}

/* 用户菜单 */
.user-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  z-index: 200;
  display: flex;
  align-items: flex-end;
}

.user-menu-sheet {
  width: 100%;
  background: #fff;
  border-radius: 16px 16px 0 0;
  padding: 16px;
}

.menu-item {
  padding: 16px;
  text-align: center;
  font-size: 16px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
}

.menu-item.cancel {
  color: #999;
  border-bottom: none;
  margin-top: 8px;
}

.menu-divider {
  height: 8px;
  background: #f5f5f5;
  margin: 0 -16px;
}
</style>

<template>
  <div class="user-profile-page">
    <!-- 吸顶导航栏（滚动超过20px显示） -->
    <div v-if="isCompactNav && user" class="sticky-nav">
      <button class="sticky-back" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="sticky-user-info">
        <img :src="user.avatar" class="sticky-avatar" :class="{ blurred: shouldLockPhotos }" />
        <span class="sticky-nickname">{{ user.nickname }}</span>
      </div>
      <button class="sticky-more" @click="showMoreModal = true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="5" r="2"/>
          <circle cx="12" cy="12" r="2"/>
          <circle cx="12" cy="19" r="2"/>
        </svg>
      </button>
    </div>
    <div v-if="isCompactNav && user && !shouldLockPhotos" class="sticky-tabs">
      <div class="sticky-tab" :class="{ active: activeTab === 'about' }" @click="goToAboutMe">关于我</div>
      <div class="sticky-tab" :class="{ active: activeTab === 'moments' }" @click="goToMyMoments">
        动态
        <span v-if="user?.moments?.length" class="sticky-tab-badge">{{ user.moments.length }}</span>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading-state">
      <div class="loading-spinner"></div>
      <p>加载中...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-state">
      <p>加载失败，请稍后重试</p>
      <button @click="$router.back()">返回</button>
    </div>

    <div class="profile-content" :class="{ 'profile-content-compact': isCompactNav }" v-else-if="user">
      <!-- 用户信息卡片 -->
      <div class="user-info-card">
        <div class="user-info-main">
          <img :src="user.avatar" class="user-info-avatar" :class="{ blurred: shouldLockPhotos }" />
          <div class="user-info-right">
            <div class="user-info-top">
              <span class="user-info-nickname">{{ user.nickname }}</span>
              <div class="user-cert-badge" v-if="user.verify">
                <svg class="cert-icon" width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                <span>{{ user.verify }}</span>
              </div>
            </div>
            <div class="user-info-bottom">
              <span class="user-info-detail">{{ user.age }}岁 · {{ user.school?.split(' · ')[0] }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 个性标签区域 -->
      <div class="profile-tags-section" v-if="user.tags?.length">
        <div class="profile-tags-row">
          <div v-for="(tag, index) in user.tags.slice(0, 5)" :key="index" class="profile-tag">
            <span v-if="tag.icon" class="tag-icon">{{ tag.icon }}</span>
            <span>{{ tag.text }}</span>
          </div>
        </div>
      </div>

      <!-- 个人简介 (introList) -->
      <div class="profile-bio-section" v-if="user.introList?.length">
        <div class="bio-list">
          <div v-for="(item, index) in user.introList" :key="index" class="bio-item">
            <span v-if="item.icon" class="bio-item-icon">{{ item.icon }}</span>
            <span class="bio-item-text">{{ item.text }}</span>
          </div>
        </div>
        <button class="bio-yo-btn" @click="openWhisperCard('bio')">yo</button>
      </div>

      <!-- 照片1 -->
      <div class="photo-card" v-if="user.photoCards?.[0]">
        <img :src="user.photoCards[0].image" class="photo-large" :class="{ blurred: shouldLockPhotos }" />
        <button v-if="!shouldLockPhotos" class="qa-yo-btn" @click="openWhisperCard('photo0')">yo</button>
      </div>

      <!-- 基础资料 -->
      <div class="section-card" v-if="user.basicInfo?.length">
        <div class="section-header-row">
          <span class="section-title">基础资料</span>
        </div>
        <div class="basic-info-list">
          <div v-for="(item, index) in user.basicInfo" :key="index" class="basic-info-pill">
            <span v-if="item.icon" class="basic-info-icon">{{ item.icon }}</span>
            <span class="basic-info-text">{{ item.text }}</span>
          </div>
        </div>
      </div>

      <!-- 我的认证 (verifyItems) -->
      <div class="section-card" v-if="user.verifyItems?.length">
        <div class="section-header-row">
          <span class="section-title">我的认证</span>
        </div>
        <div class="cert-list-row" style="cursor:pointer" @click="showCertModal = true">
          <div v-for="(item, index) in user.verifyItems" :key="index" class="cert-pill certified">
            <span v-if="item.icon" class="cert-icon">{{ item.icon }}</span>
            <svg class="cert-check-inline" width="12" height="12" viewBox="0 0 24 24" fill="#07c160">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
            <span class="cert-name-text">{{ item.text }}</span>
          </div>
        </div>
      </div>

      <!-- 照片2 -->
      <div class="photo-card" v-if="user.photoCards?.[1]">
        <img :src="user.photoCards[1].image" class="photo-large" :class="{ blurred: shouldLockPhotos }" />
        <button v-if="!shouldLockPhotos" class="qa-yo-btn" @click="openWhisperCard('photo1')">yo</button>
      </div>

      <!-- Q&A 卡片1 -->
      <div class="section-card qa-card" v-if="user.qaList?.[0]">
        <div class="qa-simple">
          <div class="qa-question-simple">{{ user.qaList[0].question }}</div>
          <div class="qa-answer-simple">{{ user.qaList[0].answer }}</div>
        </div>
        <button class="qa-yo-btn qa-yo-btn-right" @click="openWhisperCard('qa0')">yo</button>
      </div>

      <!-- Q&A 卡片2 -->
      <div class="section-card qa-card" v-if="user.qaList?.[1]">
        <div class="qa-simple">
          <div class="qa-question-simple">{{ user.qaList[1].question }}</div>
          <div class="qa-answer-simple">{{ user.qaList[1].answer }}</div>
        </div>
        <button class="qa-yo-btn qa-yo-btn-right" @click="openWhisperCard('qa1')">yo</button>
      </div>

      <!-- 照片3 -->
      <div class="photo-card" v-if="user.photoCards?.[2]">
        <img :src="user.photoCards[2].image" class="photo-large" :class="{ blurred: shouldLockPhotos }" />
        <button v-if="!shouldLockPhotos" class="qa-yo-btn" @click="openWhisperCard('photo2')">yo</button>
      </div>

      <!-- Q&A 卡片3 -->
      <div class="section-card qa-card" v-if="user.qaList?.[2]">
        <div class="qa-simple">
          <div class="qa-question-simple">{{ user.qaList[2].question }}</div>
          <div class="qa-answer-simple">{{ user.qaList[2].answer }}</div>
        </div>
        <button class="qa-yo-btn qa-yo-btn-right" @click="openWhisperCard('qa2')">yo</button>
      </div>

      <!-- Q&A 卡片4 -->
      <div class="section-card qa-card" v-if="user.qaList?.[3]">
        <div class="qa-simple">
          <div class="qa-question-simple">{{ user.qaList[3].question }}</div>
          <div class="qa-answer-simple">{{ user.qaList[3].answer }}</div>
        </div>
        <button class="qa-yo-btn qa-yo-btn-right" @click="openWhisperCard('qa3')">yo</button>
      </div>

      <!-- 照片4 -->
      <div class="photo-card" v-if="user.photoCards?.[3]">
        <img :src="user.photoCards[3].image" class="photo-large" :class="{ blurred: shouldLockPhotos }" />
        <button v-if="!shouldLockPhotos" class="qa-yo-btn" @click="openWhisperCard('photo3')">yo</button>
      </div>

      <!-- MBTI 魂韵测试 -->
      <div class="section-card mbti-card" v-if="user.mbti">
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
        <button class="qa-yo-btn mbti-yo-btn" @click="openWhisperCard('mbti')">yo</button>
      </div>

      <!-- 照片5 -->
      <div class="photo-card" v-if="user.photoCards?.[4]">
        <img :src="user.photoCards[4].image" class="photo-large" :class="{ blurred: shouldLockPhotos }" />
        <button v-if="!shouldLockPhotos" class="qa-yo-btn" @click="openWhisperCard('photo4')">yo</button>
      </div>

      <!-- 照片6 -->
      <div class="photo-card" v-if="user.photoCards?.[5]">
        <img :src="user.photoCards[5].image" class="photo-large" :class="{ blurred: shouldLockPhotos }" />
        <button v-if="!shouldLockPhotos" class="qa-yo-btn" @click="openWhisperCard('photo5')">yo</button>
      </div>

      <!-- 我的动态 - 未解锁时隐藏，解锁后显示 -->
      <div class="section-card moments-card" v-if="user.moments?.length && !shouldLockPhotos">
        <div class="section-header-row moments-header">
          <span class="section-title moments-title">我的动态<span class="moment-count-badge">{{ (shouldLockPhotos && !isUnlocked) ? '**' : user.moments.length }}</span></span>
        </div>
        <!-- 未解锁状态 - 显示锁定提示 -->
        <div v-if="shouldLockPhotos && !isUnlocked" class="moments-locked" @click="handleUnlock">
          <v-icon size="40" color="#999">mdi-lock-outline</v-icon>
          <span class="moments-locked-text">解锁后即可查看{{ user.moments.length }}条动态</span>
          <button class="unlock-moments-btn">点击解锁</button>
        </div>
        <!-- 已解锁状态 - 显示真实动态 -->
        <div v-else class="moments-preview-list">
          <div v-for="(moment, index) in user.moments" :key="index" class="moment-preview-item">
            <div class="moment-header">
              <img :src="user.avatar" class="moment-avatar" />
              <span class="moment-nickname">{{ user.nickname }}</span>
            </div>
            <div class="moment-content-text" @click="goToPostDetail(moment.id)">{{ moment.content }}</div>
            <div class="moment-media" v-if="moment.img" @click="goToPostDetail(moment.id)">
              <img :src="moment.img" class="media-image" />
              <div class="play-button" v-if="moment.isVideo">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                  <circle cx="12" cy="12" r="12" fill="rgba(0,0,0,0.5)"/>
                  <polygon points="10,8 16,12 10,16" fill="white"/>
                </svg>
              </div>
            </div>
            <div class="moment-actions">
              <div class="btn-group-left">
                <span class="yo-text-btn" @click="openPrivateModal">yo</span>
                <span class="message-text-btn" @click="openPrivateModal">私信</span>
              </div>
              <div class="action-btn-group">
                <button class="action-btn comment-btn" @click="goToPostDetail(moment.id)">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  <span class="action-count">{{ moment.comments || 3 }}</span>
                </button>
                <button class="action-btn like-circle-btn" :class="{ liked: moment.isLiked }" @click="handleLikeMoment">
                  <div class="circle-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                  </div>
                  <span class="action-count">{{ moment.likes || 19 }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- IP所属地 -->
      <div class="section-card ip-location-card" v-if="user.ipCity">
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
            <span class="location-name">{{ user.ipCity }}</span>
          </div>
        </div>
      </div>

      <!-- 底部占位 -->
      <div class="bottom-spacer"></div>
    </div>

    <!-- IP所属地说明弹窗 -->
    <div class="ip-modal-overlay" v-if="showIPModal" @click="showIPModal = false">
      <div class="ip-modal-content" @click.stop>
        <div class="ip-modal-title">IP所属地说明</div>
        <div class="ip-modal-body">
          <p>为维护网络安全、保障良好生态，根据网络运营商数据，依法展示用户IP属地信息。</p>
        </div>
        <button class="ip-modal-btn" @click="showIPModal = false">知道了</button>
      </div>
    </div>

    <!-- 认证详情弹窗 -->
    <div class="cert-modal-overlay" v-if="showCertModal" @click="showCertModal = false">
      <div class="cert-modal-sheet" @click.stop>
        <!-- 顶部用户信息 -->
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
              <div class="cert-modal-name">
                {{ user?.nickname }}
                <span class="cert-modal-heart">🩷</span>
              </div>
              <div class="cert-modal-title-text">
                <strong>已通过 {{ user?.verifyItems?.length || 0 }} 项认证</strong>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" style="margin-left:4px;vertical-align:middle;flex-shrink:0">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 7v6M12 17h.01" stroke-linecap="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- 认证列表 -->
        <div class="cert-modal-list">
          <!-- 实名认证 -->
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <circle cx="9" cy="10" r="2"/>
                  <path d="M5 19c0-2.2 1.8-4 4-4h2"/>
                  <path d="M13 10h4M13 14h3"/>
                </svg>
                <div class="cert-modal-item-check">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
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

          <!-- 学历认证 -->
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <circle cx="9" cy="10" r="2"/>
                  <path d="M5 19c0-2.2 1.8-4 4-4h2"/>
                  <path d="M13 10h4M13 14h3"/>
                  <path d="M19 5l-1.5-3M5 5l1.5-3" stroke-width="1.5"/>
                </svg>
                <div class="cert-modal-item-check">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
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

          <!-- 头像认证 -->
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <circle cx="12" cy="11" r="3"/>
                  <path d="M7 19c0-2.8 2.2-5 5-5s5 2.2 5 5"/>
                </svg>
                <div class="cert-modal-item-check">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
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

          <!-- 婚况认证 -->
          <div class="cert-modal-item">
            <div class="cert-modal-item-left">
              <div class="cert-modal-item-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#07c160" stroke-width="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <circle cx="9" cy="11" r="2.2"/>
                  <circle cx="15" cy="11" r="2.2"/>
                  <path d="M9 13.2c0 0 1 1.8 3 1.8s3-1.8 3-1.8"/>
                </svg>
                <div class="cert-modal-item-check">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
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

        <!-- 底部按钮 -->
        <div class="cert-modal-footer">
          <button class="cert-modal-confirm-btn" @click="showCertModal = false">我知道了</button>
        </div>
      </div>
    </div>

    <!-- 更多操作弹窗 -->
    <MoreActionsModal
      v-model="showMoreModal"
      @share="handleShare"
      @follow="handleFollow"
      @like="handleUnlike"
      @hideMoments="handleHideMoments"
      @report="handleReport"
    />

    <!-- 举报弹窗 -->
    <ReportModal
      :visible="showReportModal"
      @close="showReportModal = false"
      @submit="onReportSubmit"
    />

    <!-- 悄悄话弹窗（NoteMessageModal） -->
    <NoteMessageModal
      v-model:visible="showWhisperModal"
      :cards="whisperCards"
      :initial-index="whisperInitialIndex"
      :placeholder="'看了你的照片，感觉你是个很有趣的人，交个朋友吧！'"
      @send="onWhisperSend"
      @openVipModal="onOpenVipModal"
    />

    <!-- 私信弹窗（WhisperModal） -->
    <WhisperModal
      v-model:visible="showPrivateModal"
      :user="user ? { nickname: user.name, avatar: user.avatar, age: user.age, height: user.height } : null"
      :remaining-count="remainingWhisperCount"
      :placeholder="'发条消息给TA吧～'"
      @send="onPrivateSend"
    />

    <!-- 成家会员弹窗 -->
    <VipModal v-model="showVipModal" />

    <!-- 选择最吸引你的部分弹窗（Likes页面进入时显示） -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showAttractionModal" class="attraction-modal-overlay" @click.self="closeAttractionModal">
          <Transition name="slide-up">
            <div v-if="showAttractionModal" class="attraction-modal-content">
              <div class="attraction-modal-header">
                <button class="attraction-close-btn" @click="closeAttractionModal">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
                <span class="attraction-title">选择ta最吸引你的部分</span>
                <button class="attraction-submit-btn" @click="submitAttraction">提交</button>
              </div>
              <div class="attraction-options-grid">
                <button
                  v-for="option in attractionOptions"
                  :key="option.value"
                  class="attraction-option-btn"
                  :class="{ active: selectedAttractions.includes(option.value) }"
                  @click="toggleAttraction(option.value)"
                >
                  <span class="attraction-option-icon">{{ option.icon }}</span>
                  <span class="attraction-option-text">{{ option.text }}</span>
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>

    <!-- 底部固定操作栏 - 根据场景显示不同按钮 -->
    <div class="bottom-action-bar">
      <!-- 场景1: 精选推荐/觅知音 - 对 ta 心动 -->
      <template v-if="actionBarType === 'heart'">
        <button class="action-btn heart-btn" @click="goToCoinRecharge">
          <svg class="rose-icon" viewBox="0 0 1024 1024" fill="none">
            <path d="M737.6 686.6c-2.9-5.2-8.2-8.7-14.2-9.2-17.5-1.6-34.3-2.4-49.8-2.4-64.2 0-111.6 13.6-141.4 40.5V547.9c4 0.2 8 0.4 12 0.4 52.2 0 99.3-18.4 129.1-50.5 26.8-28.9 39.2-68.4 35.8-114.2-4-54.4-19.1-80.8-32.3-104.1-6-10.5-11.6-20.4-15.8-32.4-21.3-59.9 22.1-117.7 22.5-118.3 4.9-6.3 5.1-15 0.5-21.5s-12.8-9.3-20.4-6.9c-2.5 0.8-20.9 6.8-47.1 18.2l-56.2-49.9c-4.6-4-10.8-5.5-16.7-4-83.7 22.1-122.3 46.2-135.9 56.4-4-1.7-40.8-14.9-49.2-17.3-16.4-4.7-20.3-5.9-27.1-2.3-5.1 2.6-8.6 7.4-9.6 13s0.7 11.3 4.6 15.5c0.4 0.4 41.3 45.3 21.4 103.5-2.2 6.5-5.5 14-9.3 22.7-13.1 30.2-31 71.4-31.1 127.2-0.1 44.6 14.1 81.4 42.3 109.4 45.8 45.6 112.7 53.1 146 53.8v113.1c-29.5-29.4-78.3-44.3-145.4-44.3-15.5 0-32.3 0.8-49.8 2.4-6 0.5-11.3 4-14.2 9.2-2.9 5.2-3.1 11.5-0.5 16.9 48.2 98.1 102.7 147.8 162 147.9 19.5 0 35.8-5.7 47.9-12v165c0 10 8.1 18.2 18.2 18.2 10 0 18.2-8.1 18.2-18.2V841.3c11.6 5.5 26.5 10 43.9 10 59.2 0 113.7-49.7 162-147.9 2.7-5.3 2.6-11.6-0.4-16.8z" fill="#E66978"/>
          </svg>
          <span class="heart-text">对 ta 心动</span>
        </button>
      </template>

      <!-- 场景2: 理想型页面 - 悄悄话 + 喜欢 -->
      <template v-if="actionBarType === 'whisper-like'">
        <div class="action-bar-group">
          <button class="action-btn whisper-btn" @click="openWhisperCard('photo0')">
            <span class="btn-icon">Yo</span>
            <span class="btn-text">悄悄话</span>
          </button>
          <button class="action-btn like-btn" @click="handleLikeUser">
            <svg class="like-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span class="btn-text">喜欢</span>
          </button>
        </div>
      </template>

      <!-- 场景3: 社区及其他页面 - 悄悄话 -->
      <template v-if="actionBarType === 'whisper'">
        <button class="action-btn whisper-btn-large" @click="openWhisperCard('photo0')">
          <span class="btn-icon">Yo</span>
          <span class="btn-text">悄悄话</span>
        </button>
      </template>

      <!-- 场景4: 相互喜欢-配对成功 - 继续聊天 -->
      <template v-if="actionBarType === 'mutual-matched'">
        <button class="action-btn chat-btn" @click="goToChat">
          <v-icon size="20" color="white">mdi-message-text</v-icon>
          <span class="btn-text">继续聊天</span>
        </button>
      </template>

      <!-- 场景5: match-users页面 - 解锁按钮 -->
      <template v-if="actionBarType === 'unlock'">
        <button class="action-btn unlock-action-btn" @click="handleUnlock">
          <v-icon size="20" color="white">mdi-lock-open-variant</v-icon>
          <span class="btn-text">解锁 (30<v-icon size="16" color="#FFD700">mdi-currency-usd</v-icon>)</span>
        </button>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'
import { useUserProfile } from '@/composables/useUserProfile'
import MoreActionsModal from '@/components/MoreActionsModal.vue'
import WhisperModal from '@/components/WhisperModal.vue'
import NoteMessageModal from '@/components/NoteMessageModal.vue'
import VipModal from '@/components/VipModal.vue'
import ReportModal from '@/components/ReportModal.vue'

const route = useRoute()
const router = useRouter()
const { showToast } = useToast()

// 从 router state 获取用户数据（从match-users页面传入）
// 优先从 window.history.state 获取，如果不存在则从 sessionStorage 获取
const stateUserData = computed(() => {
  // 首先尝试从 window.history.state 获取
  const state = (window.history.state as any) || {}
  if (state.userData) {
    return state.userData as any
  }
  
  // 如果state中没有，尝试从sessionStorage获取（用于页面刷新后的情况）
  const userId = Number(route.params.id)
  const storedData = sessionStorage.getItem(`match_user_${userId}`)
  if (storedData) {
    try {
      return JSON.parse(storedData)
    } catch {
      return null
    }
  }
  
  return null
})

// 使用 Vue Query 获取用户数据（仅在state中没有数据时才启用）
const userId = computed(() => Number(route.params.id))
const hasStateData = computed(() => !!stateUserData.value)

// 当使用state数据时，禁用Vue Query的fetch
const { user: fetchedUser, isLoading: fetchLoading, error: fetchError } = useUserProfile(userId, {
  enabled: computed(() => !hasStateData.value)
})

// 优先使用 state 中的数据，否则使用 fetched 数据
const user = computed(() => {
  if (stateUserData.value) {
    // 转换 state 数据为组件需要的格式
    return adaptStateUserData(stateUserData.value)
  }
  return fetchedUser.value
})

// 当使用state数据时，不显示加载和错误状态
const isLoading = computed(() => !hasStateData.value && fetchLoading.value)
const error = computed(() => hasStateData.value ? null : fetchError.value)

// 转换 state 用户数据为组件格式
function adaptStateUserData(stateData: any) {
  return {
    id: stateData.id,
    avatar: stateData.avatar,
    name: stateData.nickname,
    nickname: stateData.nickname,
    age: stateData.age,
    school: stateData.school,
    location: stateData.location || '',
    verify: stateData.verify,
    tags: stateData.tags || [],
    bio: stateData.bio || [],
    photos: stateData.photos || [],
    photoCards: stateData.photos?.map((photo: string, index: number) => ({
      id: index + 1,
      icon: ['😄', '🚴', '🏖️', '📷', '🎸', '🐾'][index] || '📷',
      title: ['笑起来的样子', '生活中的样子', '得意的旅行照', '认真凹造型', '自信的才艺', '宠物小伙伴'][index] || `照片${index + 1}`,
      image: photo
    })) || [],
    basicInfo: stateData.basicInfo?.map((item: any) => ({
      icon: item.icon || getBasicInfoIcon(item.label),
      value: item.value
    })) || [],
    detailInfo: stateData.detailInfo?.map((item: any) => ({
      icon: item.icon || getBasicInfoIcon(item.label),
      label: item.label,
      value: item.value
    })) || [],
    qaList: stateData.qaList || [],
    moments: stateData.moments?.map((m: any) => ({
      id: m.id,
      content: m.content,
      img: m.images?.[0],
      images: m.images,
      comments: m.comments,
      likes: m.likes,
      isVideo: false,
      isLiked: false
    })) || [],
    isFollowing: false
  }
}

// 辅助函数：获取基础资料图标
function getBasicInfoIcon(label: string): string {
  const iconMap: Record<string, string> = {
    '所在地': '📍',
    '学历': '🎓',
    '职业': '💼',
    '收入': '💰',
    '身高': '📏',
    '星座': '⭐',
    '房车': '🏠',
    '吸烟': '🚬',
    '饮酒': '🍺'
  }
  return iconMap[label] || '📋'
}

// 底部操作栏场景类型
// heart: 精选推荐/觅知音 - 对 ta 心动
// whisper-like: 理想型页面 - 悄悄话 + 喜欢
// whisper: 社区/likes/其他页面 - 悄悄话
// mutual-matched: 相互喜欢-配对成功 - 继续聊天
// unlock: match-users页面 - 解锁按钮
const actionBarType = computed(() => {
  const source = route.query.source as string
  const matched = route.query.matched === 'true'
  
  // 相互喜欢页面且已配对 - 显示"继续聊天"
  if (source === 'mutual-likes' && matched) {
    return 'mutual-matched'
  }
  
  switch (source) {
    case 'featured':
    case 'mizhiyin':
      return 'heart'
    case 'ideal':
      return 'whisper-like'
    case 'match':
      return 'unlock'
    case 'community':
    case 'likes':
    default:
      return 'whisper'
  }
})

// 滚动吸顶效果
const isCompactNav = ref(false)
const SCROLL_THRESHOLD = 20
const activeTab = ref<'about' | 'moments'>('about')

// 解锁状态 - 从match-users跳转时默认未解锁
const isUnlocked = ref(false)

// 是否锁定照片 - 只有match-users来源才需要锁定
const shouldLockPhotos = computed(() => route.query.source === 'match')

// 处理解锁
const handleUnlock = () => {
  isUnlocked.value = true
  showToast('解锁成功！现在可以查看清晰照片和动态了')
}

const handleScroll = () => {
  // 优先读取 .main-content 容器的 scrollTop（MobileLayout 内部滚动场景）
  const container = document.querySelector('.main-content') as HTMLElement | null
  const containerScrollTop = container?.scrollTop ?? 0
  // 兜底 window 滚动（非容器滚动场景）
  const windowScrollTop = window.pageYOffset || document.documentElement.scrollTop
  // 取较大值作为实际滚动距离
  const scrollTop = Math.max(containerScrollTop, windowScrollTop)
  isCompactNav.value = scrollTop > SCROLL_THRESHOLD
}

onMounted(() => {
  // 同时监听 window（主方案）和 .main-content 容器（备用）
  window.addEventListener('scroll', handleScroll, { passive: true })
  const container = document.querySelector('.main-content') as HTMLElement | null
  if (container) {
    container.addEventListener('scroll', handleScroll, { passive: true })
  }

  // 如果从 Likes 页面进入，显示"选择最吸引你的部分"弹窗
  if (route.query.source === 'likes') {
    showAttractionModal.value = true
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  const container = document.querySelector('.main-content') as HTMLElement | null
  if (container) {
    container.removeEventListener('scroll', handleScroll)
  }
})

// 弹窗状态
const showMoreModal = ref(false)
const showIPModal = ref(false)
const showWhisperModal = ref(false)
const showPrivateModal = ref(false)
const showVipModal = ref(false)
const showCertModal = ref(false)
const showReportModal = ref(false)

// 选择最吸引你的部分弹窗（Likes页面进入时显示）
const showAttractionModal = ref(false)
const selectedAttractions = ref<string[]>([])
const attractionOptions = [
  { value: 'appearance', icon: '👫', text: '外形/外貌' },
  { value: 'economic', icon: '💰', text: '经济条件' },
  { value: 'work', icon: '💼', text: '工作经历' },
  { value: 'education', icon: '🎓', text: '教育背景' },
  { value: 'interests', icon: '🎵', text: '兴趣/爱好' },
  { value: 'personality', icon: '💡', text: '性格/观念' }
]

const toggleAttraction = (value: string) => {
  const index = selectedAttractions.value.indexOf(value)
  if (index > -1) {
    selectedAttractions.value.splice(index, 1)
  } else {
    selectedAttractions.value.push(value)
  }
}

const submitAttraction = () => {
  console.log('[UserProfile] 提交最吸引的部分:', selectedAttractions.value)
  showToast(`已提交：${selectedAttractions.value.length}项选择`)
  closeAttractionModal()
}

const closeAttractionModal = () => {
  showAttractionModal.value = false
  selectedAttractions.value = []
}

// 悄悄话剩余次数
const remainingWhisperCount = ref(1)

// 悄悄话弹窗卡片列表（按页面顺序）
const whisperCards = computed(() => {
  if (!user.value) return []
  const cards: any[] = []
  // 照片1
  if (user.value.photoCards?.[0]) {
    cards.push({ type: 'photo', url: user.value.photoCards[0].image, _id: 'photo0' })
  }
  // 照片2
  if (user.value.photoCards?.[1]) {
    cards.push({ type: 'photo', url: user.value.photoCards[1].image, _id: 'photo1' })
  }
  // Q&A 卡片 + 交错照片（按页面顺序）
  if (user.value.qaList?.[0]) {
    cards.push({ type: 'qa', title: user.value.qaList[0].question, subtitle: user.value.qaList[0].answer, _id: 'qa0' })
  }
  if (user.value.qaList?.[1]) {
    cards.push({ type: 'qa', title: user.value.qaList[1].question, subtitle: user.value.qaList[1].answer, _id: 'qa1' })
  }
  if (user.value.photoCards?.[2]) {
    cards.push({ type: 'photo', url: user.value.photoCards[2].image, _id: 'photo2' })
  }
  if (user.value.qaList?.[2]) {
    cards.push({ type: 'qa', title: user.value.qaList[2].question, subtitle: user.value.qaList[2].answer, _id: 'qa2' })
  }
  if (user.value.qaList?.[3]) {
    cards.push({ type: 'qa', title: user.value.qaList[3].question, subtitle: user.value.qaList[3].answer, _id: 'qa3' })
  }
  if (user.value.photoCards?.[3]) {
    cards.push({ type: 'photo', url: user.value.photoCards[3].image, _id: 'photo3' })
  }
  // MBTI
  if (user.value.mbti) {
    cards.push({ type: 'mbti', title: user.value.mbti, subtitle: user.value.mbtiTitle, _id: 'mbti' })
  }
  // 照片5、6
  if (user.value.photoCards?.[4]) {
    cards.push({ type: 'photo', url: user.value.photoCards[4].image, _id: 'photo4' })
  }
  if (user.value.photoCards?.[5]) {
    cards.push({ type: 'photo', url: user.value.photoCards[5].image, _id: 'photo5' })
  }
  return cards
})

// 根据 _id 查找卡片在 whisperCards 中的索引
const getWhisperCardIndex = (id: string): number => {
  return whisperCards.value.findIndex(c => c._id === id)
}

// 当前选中的卡片索引
const whisperInitialIndex = ref(0)

// 返回上一页
const goBack = () => {
  router.back()
}

// 滚动到关于我区块（页面顶部）
const goToAboutMe = () => {
  activeTab.value = 'about'
  // 直接滚动到页面顶部
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 滚动到我的动态区块
const goToMyMoments = () => {
  activeTab.value = 'moments'
  const momentsSection = document.querySelector('.moments-card')
  if (momentsSection) {
    const navHeight = 100 // 导航栏(57px) + Tab栏(43px) 的高度
    const elementPosition = momentsSection.getBoundingClientRect().top + window.pageYOffset
    const offsetPosition = elementPosition - navHeight
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

// 跳转到帖子详情页
const goToPostDetail = (postId?: number) => {
  console.log('goToPostDetail called with postId:', postId)
  if (postId && postId > 0) {
    router.push(`/post/${postId}`)
  } else {
    // 帖子ID无效时，提示用户
    showToast('该动态暂无详情')
  }
}

// 打开悄悄话弹窗（NoteMessageModal）- 传入卡片 id
const openWhisperCard = (id: string) => {
  const index = getWhisperCardIndex(id)
  if (index < 0) return
  whisperInitialIndex.value = index
  showWhisperModal.value = true
}

// 打开私信弹窗（WhisperModal）
const openPrivateModal = () => {
  showPrivateModal.value = true
}

// 跳转到 VIP 会员页面（对 ta 心动按钮专用）
const goToCoinRecharge = () => {
  router.push('/vip-membership')
}

// 跳转到私信页面（继续聊天按钮专用）
const goToChat = () => {
  router.push(`/private-message/${userId.value}`)
}

// 更多操作回调
const handleShare = () => showToast('分享功能开发中')
const handleFollow = () => {
  if (user.value) {
    user.value.isFollowing = !user.value.isFollowing
    showToast(user.value.isFollowing ? '关注成功' : '已取消关注')
  }
}
const handleUnlike = (reason?: string) => {
  if (user.value) {
    user.value.isFollowing = false
    console.log('[UserProfile] 取消喜欢，原因:', reason)
    showToast(`已取消喜欢：${reason || '未选择原因'}`)
  }
}
const handleHideMoments = () => showToast('已屏蔽该用户动态')
const handleReport = () => {
  showReportModal.value = true
}

// 提交举报
const onReportSubmit = (reason: string) => {
  showToast(`已提交举报：${reason}，我们会尽快处理`)
  showReportModal.value = false
}

// 处理点赞动态
const handleLikeMoment = () => {
  showToast('点赞成功')
}

// 处理 Yo 点击（已由 openPrivateModal 替代，保留备用）
const handleYoClick = () => {
  showPrivateModal.value = true
}

// 处理私信点击（已由 openPrivateModal 替代，保留备用）
const handleMessageClick = () => {
  showPrivateModal.value = true
}

// 发送私信（WhisperModal）
const onPrivateSend = (content: string) => {
  showToast(`消息已发送: ${content}`)
  showPrivateModal.value = false
}

// 发送悄悄话
const onWhisperSend = (content: string, cardIndex: number) => {
  if (remainingWhisperCount.value <= 0) {
    showToast('今日悄悄话已用完')
    return
  }
  showToast(`Yo！已发送: ${content}`)
  remainingWhisperCount.value--
  showWhisperModal.value = false
}

// 打开成家会员弹窗
const onOpenVipModal = () => {
  showVipModal.value = true
}

// 喜欢用户（理想型页面用）
const handleLikeUser = () => {
  showToast('已喜欢 TA')
}
</script>

<style scoped>
.user-profile-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部导航栏 */
.nav-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: #fff;
  z-index: 100;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.2s, border-color 0.2s;
}

.nav-back,
.nav-more {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.06);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  color: #333;
  flex-shrink: 0;
}

.nav-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

/* 紧凑导航栏样式 */
.nav-header-compact {
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
}

.nav-user-card {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  justify-content: center;
}

.nav-user-card .nav-user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #f0f0f0;
  flex-shrink: 0;
}

.nav-user-name {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 吸顶 Tab 栏 */
.nav-tabs-sticky {
  position: fixed;
  top: 57px;
  left: 0;
  right: 0;
  z-index: 99;
  display: flex;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
}

.nav-tab {
  flex: 1;
  text-align: center;
  padding: 11px 0;
  font-size: 15px;
  color: #999;
  cursor: pointer;
  position: relative;
  transition: color 0.2s;
  font-weight: 500;
}

.nav-tab.active {
  color: #1a1a1a;
  font-weight: 600;
}

.nav-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: #07c160;
  border-radius: 2px;
}

/* Tab 徽章 */
.nav-tab-badge {
  position: absolute;
  top: 2px;
  margin-left: 2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: #ff4757;
  color: #fff;
  font-size: 10px;
  font-weight: 600;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* 页面内容区 */
.profile-content {
  padding-top: 0px;
  padding-bottom: 80px;
  transition: padding-top 0.2s;
}

.profile-content.profile-content-compact {
  padding-top: 100px; /* 导航栏 57px + Tab栏 43px */
}

/* 用户信息卡片 */
.user-info-card {
  margin: 16px;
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

.user-info-avatar.blurred {
  filter: blur(6px);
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

.bio-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bio-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: #333;
  line-height: 1.6;
}

.bio-item-icon {
  flex-shrink: 0;
  font-size: 14px;
}

.bio-item-text {
  flex: 1;
}

/* 兼容旧的 bio-text 格式 */
.bio-text {
  margin: 0;
  font-size: 14px;
  color: #333;
  line-height: 1.6;
  padding-right: 50px;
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
  transition: all 0.2s ease;
}

.bio-yo-btn:hover {
  background: #7a6ac5;
  transform: scale(1.08);
  box-shadow: 0 4px 12px rgba(139, 122, 216, 0.5);
}

.bio-yo-btn:active {
  transform: scale(0.95);
  box-shadow: 0 1px 4px rgba(139, 122, 216, 0.3);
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
  transition: filter 0.3s ease, opacity 0.3s ease;
}

.photo-large.blurred {
  filter: blur(15px);
  opacity: 0.6;
}

/* 照片锁定覆盖层 */
.photo-lock-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  backdrop-filter: blur(2px);
  transition: background 0.3s ease;
}

.photo-lock-overlay:hover {
  background: rgba(0, 0, 0, 0.5);
}

.lock-text {
  color: white;
  font-size: 14px;
  font-weight: 500;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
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
  transition: all 0.2s ease;
}

.qa-yo-btn:hover {
  background: #7a6ac5;
  transform: scale(1.08);
  box-shadow: 0 4px 12px rgba(139, 122, 216, 0.5);
}

.qa-yo-btn:active {
  transform: scale(0.95);
  box-shadow: 0 1px 4px rgba(139, 122, 216, 0.3);
}

.qa-yo-btn-right {
  position: absolute;
  bottom: 12px;
  right: 12px;
}

/* 区块卡片 */
.section-card {
  margin: 0 16px 16px;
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

.basic-info-icon {
  flex-shrink: 0;
  font-size: 14px;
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
  flex-wrap: wrap;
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

.cert-icon {
  flex-shrink: 0;
  font-size: 14px;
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

/* 动态锁定区域 */
.moments-locked {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  gap: 12px;
  background: linear-gradient(135deg, #f5f5f5 0%, #fafafa 100%);
  border-radius: 12px;
  margin: 0 16px;
  cursor: pointer;
  border: 2px dashed #e0e0e0;
  transition: all 0.3s ease;
}

.moments-locked:hover {
  background: linear-gradient(135deg, #f0f0f0 0%, #f5f5f5 100%);
  border-color: #ccc;
}

.moments-locked-text {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}

.unlock-moments-btn {
  padding: 8px 24px;
  background: linear-gradient(135deg, #8b7ad8 0%, #6b5ab8 100%);
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.unlock-moments-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(139, 122, 216, 0.4);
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
  cursor: pointer;
}

.moment-media {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 8px;
  cursor: pointer;
}

.media-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.moment-actions {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding-top: 8px;
  width: 100%;
}

.btn-group-left {
  display: flex;
  align-items: center;
  gap: 1px;
  margin-right: 32px;
}

.action-btn-group {
  display: flex;
  align-items: center;
  gap: 32px;
}

.yo-text-btn {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  font-size: 9px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.message-text-btn {
  color: #667eea;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
  transition: all 0.2s;
}

.message-text-btn:hover {
  background: rgba(102, 126, 234, 0.1);
}

/* 评论按钮 - 灰色 */
.comment-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #999;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 16px;
  transition: all 0.2s;
}

.comment-btn:hover {
  background: rgba(0, 0, 0, 0.05);
}

/* 圆形点赞按钮 - 灰色 */
.like-circle-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: #999;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 16px;
  transition: all 0.2s;
}

.like-circle-btn:hover {
  background: rgba(0, 0, 0, 0.05);
}

.like-circle-btn .circle-icon {
  width: 24px;
  height: 24px;
  border: 1px solid currentColor;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.like-circle-btn.liked {
  color: #ff6b9d;
}

.like-circle-btn.liked .circle-icon {
  border-color: #ff6b9d;
  background: rgba(255, 107, 157, 0.1);
}

.like-circle-btn.liked {
  color: #ff6b9d;
}

.action-count {
  color: inherit;
  font-size: 12px;
  font-weight: 500;
}

/* IP所属地 */
.ip-location-card {
  margin-bottom: 20px;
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

/* 底部占位 */
.bottom-spacer {
  height: 40px;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: #999;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #07c160;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 错误状态 */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: #666;
}

.error-state button {
  margin-top: 16px;
  padding: 10px 24px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

/* IP所属地说明弹窗 */
.ip-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.ip-modal-content {
  background: white;
  border-radius: 12px;
  padding: 24px;
  width: 80%;
  max-width: 300px;
  text-align: center;
}

.ip-modal-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
}

.ip-modal-body {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
  line-height: 1.5;
}

.ip-modal-btn {
  background: #07c160;
  color: white;
  border: none;
  padding: 10px 32px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

/* 底部固定操作栏 */
.bottom-action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: transparent;
  padding: 12px 16px;
  display: flex;
  justify-content: center;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.action-btn.heart-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 48px;
  background: #ffcdd2;
  color: #333;
  border: none;
  border-radius: 28px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(255, 182, 193, 0.4);
}

.action-btn.heart-btn:active {
  transform: scale(0.98);
}

.rose-icon {
  width: 22px;
  height: 22px;
  color: #e91e63;
}

.heart-text {
  font-weight: 600;
  color: #333;
}

/* 底部操作栏按钮组 */
.action-bar-group {
  display: flex;
  gap: 12px;
  width: 100%;
  max-width: 320px;
}

/* 悄悄话按钮 */
.action-btn.whisper-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px 24px;
  background: linear-gradient(135deg, #8b7ad8 0%, #9b8ae8 100%);
  color: white;
  border: none;
  border-radius: 28px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(139, 122, 216, 0.4);
}

.action-btn.whisper-btn:active {
  transform: scale(0.98);
}

/* 喜欢按钮 */
.action-btn.like-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px 24px;
  background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
  color: white;
  border: none;
  border-radius: 28px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(255, 107, 157, 0.4);
}

.action-btn.like-btn:active {
  transform: scale(0.98);
}

.like-icon {
  width: 20px;
  height: 20px;
}

/* 大号悄悄话按钮（社区页面用） */
.action-btn.whisper-btn-large {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 32px;
  background: linear-gradient(135deg, #8b7ad8 0%, #9b8ae8 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(139, 122, 216, 0.35);
}

.action-btn.whisper-btn-large:active {
  transform: scale(0.98);
}

/* 继续聊天按钮（相互喜欢-配对成功用） */
.action-btn.chat-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 40px;
  background: linear-gradient(135deg, #4a90e2 0%, #5ba3f5 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.4);
}

.action-btn.chat-btn:active {
  transform: scale(0.98);
}

/* 解锁按钮（match-users页面用） */
.action-btn.unlock-action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 40px;
  background: linear-gradient(135deg, #7c7cff 0%, #6b6be0 100%);
  border: none;
  border-radius: 28px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(124, 124, 255, 0.4);
  transition: all 0.2s ease;
}

.action-btn.unlock-action-btn:active {
  transform: scale(0.98);
  box-shadow: 0 2px 8px rgba(124, 124, 255, 0.3);
}

.btn-icon {
  font-size: 18px;
}

.btn-text {
  font-weight: 600;
}

/* ===== 认证详情弹窗 ===== */
.cert-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.cert-modal-sheet {
  background: #fff;
  border-radius: 20px 20px 0 0;
  width: 100%;
  max-width: 480px;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  overflow: hidden;
  animation: slideUpSheet 0.28s ease;
}

@keyframes slideUpSheet {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.cert-modal-header {
  position: relative;
  padding: 24px 20px 16px;
  background: linear-gradient(160deg, #f0faf4 0%, #fff 60%);
  overflow: hidden;
}

.cert-modal-bg-check {
  position: absolute;
  right: -10px;
  top: -10px;
  opacity: 0.5;
  transform: scale(2.5);
}

.cert-modal-user-row {
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 1;
}

.cert-modal-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.cert-modal-user-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cert-modal-name {
  font-size: 15px;
  color: #555;
  display: flex;
  align-items: center;
  gap: 4px;
}

.cert-modal-heart {
  font-size: 13px;
}

.cert-modal-title-text {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  display: flex;
  align-items: center;
}

.cert-modal-list {
  padding: 0 20px;
}

.cert-modal-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 18px 0;
}

.cert-modal-item-left {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  flex: 1;
}

.cert-modal-item-icon {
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

.cert-modal-item-check {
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

.cert-modal-item-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-top: 2px;
}

.cert-modal-item-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

.cert-modal-item-desc {
  font-size: 13px;
  color: #888;
  line-height: 1.5;
}

.cert-modal-item-score {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;
  padding-top: 2px;
}

.cert-score-num {
  font-size: 32px;
  font-weight: 700;
  color: #07c160;
  line-height: 1;
}

.cert-score-unit {
  font-size: 16px;
  font-weight: 600;
  color: #07c160;
  line-height: 1;
  align-self: flex-end;
  margin-bottom: 4px;
  margin-left: 1px;
}

.cert-score-label {
  font-size: 11px;
  color: #07c160;
  margin-top: 2px;
  text-align: right;
}

/* 数字+单位放一行 */
.cert-modal-item-score {
  flex-direction: column;
  align-items: flex-end;
}

.cert-modal-item-score > .cert-score-num {
  display: inline;
}

/* 让99%在同一行 */
.cert-score-row {
  display: flex;
  align-items: flex-end;
  line-height: 1;
}

.cert-modal-divider {
  height: 1px;
  background: #f0f0f0;
  margin: 0;
}

.cert-modal-footer {
  padding: 16px 20px 24px;
}

.cert-modal-confirm-btn {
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

/* 吸顶导航栏 */
.sticky-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 0 8px;
  z-index: 100;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.sticky-back {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
}

.sticky-user-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: 4px;
}

.sticky-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.sticky-avatar.blurred {
  filter: blur(4px);
}

.sticky-nickname {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.sticky-more {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #666;
}

.sticky-tabs {
  position: fixed;
  top: 44px;
  left: 0;
  right: 0;
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  z-index: 99;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.sticky-tab {
  flex: 1;
  text-align: center;
  font-size: 15px;
  color: #999;
  cursor: pointer;
  position: relative;
  padding: 12px 0;
}

.sticky-tab.active {
  color: #333;
  font-weight: 600;
}

.sticky-tab.active::after {
  content: '';
  position: absolute;
  bottom: 6px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: linear-gradient(135deg, #07c160, #10b981);
  border-radius: 2px;
}

.sticky-tab-badge {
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
  margin-left: 2px;
}

/* 内容区域适配吸顶导航 */
.user-profile-page {
  padding-top: 0;
}

/* 选择最吸引你的部分弹窗 */
.attraction-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 3000;
}

.attraction-modal-content {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 20px 20px 0 0;
  padding: 20px 16px 32px;
}

.attraction-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.attraction-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.attraction-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  flex: 1;
  text-align: center;
}

.attraction-submit-btn {
  padding: 8px 16px;
  border: none;
  background: transparent;
  color: #666;
  font-size: 15px;
  cursor: pointer;
}

.attraction-options-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.attraction-option-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 14px 8px;
  border: 1.5px solid #e8e8e8;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

.attraction-option-btn.active {
  border-color: #ff6b9d;
  background: #fff8fa;
}

.attraction-option-icon {
  font-size: 22px;
}

.attraction-option-text {
  font-size: 13px;
  color: #333;
  font-weight: 500;
}

.attraction-option-btn.active .attraction-option-text {
  color: #ff6b9d;
}
</style>

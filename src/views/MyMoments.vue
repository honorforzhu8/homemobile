<template>
  <div class="my-moments-view">
    <!-- 顶部背景和个人信息 -->
    <div class="header-section">
      <div class="header-bg">
        <v-img
          src="https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=200&fit=crop"
          cover
          height="150"
        />
      </div>
      <div class="user-info-overlay px-4">
        <div class="d-flex align-center">
          <v-avatar size="64" class="user-avatar">
            <v-img :src="userInfo.avatar" />
          </v-avatar>
          <div class="ml-3 flex-grow-1">
            <div class="text-h6 font-weight-bold text-white">{{ userInfo.nickname }}</div>
            <div class="d-flex align-center mt-1">
              <span class="text-caption text-white text-opacity-80">
                动态 {{ userInfo.momentsCount }}
              </span>
              <v-divider vertical class="mx-2" color="white" opacity="0.5" />
              <span class="text-caption text-white text-opacity-80" style="cursor: pointer;" @click="goToFollowingList">
                关注 {{ userInfo.followingCount }}
              </span>
              <v-divider vertical class="mx-2" color="white" opacity="0.5" />
              <span class="text-caption text-white text-opacity-80" style="cursor: pointer;" @click="goToFollowersList">
                粉丝 {{ userInfo.followersCount }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <!-- 返回按钮 -->
      <v-btn
        icon
        variant="text"
        class="back-btn"
        @click="goBack"
      >
        <v-icon color="white">mdi-arrow-left</v-icon>
      </v-btn>
    </div>

    <!-- Tab 切换 -->
    <div class="custom-tabs">
      <div
        v-for="tab in tabs"
        :key="tab.value"
        class="custom-tab"
        :class="{ active: activeTab === tab.value }"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
        <div v-if="activeTab === tab.value" class="tab-slider"></div>
      </div>
    </div>

    <v-window v-model="activeTab" class="content-window">
      <!-- 动态 Tab -->
      <v-window-item value="moments">
        <!-- 草稿箱入口 - 始终显示 -->
        <div class="draft-entry-card" @click="showDraftModal = true">
          <div class="draft-entry-left">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
            <span class="draft-entry-text">草稿箱</span>
            <span class="draft-count">{{ drafts.length }}</span>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>

        <!-- 话题卡片 -->
        <div class="topic-card-custom">
          <div class="topic-content">
            <div class="topic-header">
              <span class="hot-tag">HOT</span>
              <span class="topic-title">#我们会在春天相遇</span>
            </div>
            <div class="topic-actions">
              <svg class="image-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              <button class="publish-btn-small" @click="goToPublish">去发布</button>
            </div>
          </div>
        </div>

        <!-- 动态列表 -->
        <div class="moments-list-custom">
          <!-- MBTI 报告卡片 - 精简版 -->
          <div class="mbti-report-card-compact">
            <!-- 卡片头部：时间和更多按钮 -->
            <div class="mbti-card-header">
              <div class="mbti-date-custom">
                <div class="day">13</div>
                <div class="month">04月</div>
              </div>
              <button class="mbti-more-btn" @click.stop="showMbtiMoreMenu = true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </button>
            </div>
            
            <!-- 小图片缩略图 -->
            <div class="mbti-thumbnail-wrapper" @click="previewMbtiImage">
              <img 
                src="/mbti-report-enfps.png" 
                alt="MBTI报告预览" 
                class="mbti-thumbnail-image"
              />
              <!-- 点击提示 -->
              <div class="thumbnail-overlay">
                <v-icon size="20" color="white">mdi-magnify-plus</v-icon>
                <span>点击查看完整报告</span>
              </div>
            </div>
          </div>

          <!-- MBTI 测试入口卡片 -->
          <div class="mbti-test-card" @click="goToMbtiTest">
            <div class="test-icon-box">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#3f51b5" stroke-width="1.5"/>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="#3f51b5" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="12" cy="17" r="1" fill="#3f51b5"/>
              </svg>
            </div>
            <div class="test-text-box">
              <div class="test-main-title">参与"MBTI"测试</div>
              <div class="test-sub-title">读懂自己</div>
            </div>
            <div class="test-arrow-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
          </div>

          <!-- MBTI 卡片操作按钮 -->
          <div class="mbti-card-actions">
            <div class="action-item" @click="shareMbtiReport">
              <svg class="wechat-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
              </svg>
              <span>分享</span>
            </div>
            <div class="action-item" @click="commentMbtiReport">
              <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
              <span>评论</span>
            </div>
            <div class="action-item" :class="{ liked: mbtiLiked }" @click="likeMbtiReport">
              <div class="circle-icon small">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                </svg>
              </div>
              <span>点赞</span>
            </div>
          </div>

          <div
            v-for="(moment, index) in momentsList"
            :key="'moment-' + index"
            class="moment-item-custom"
          >
            <div class="moment-layout">
              <!-- 日期 -->
              <div class="moment-date-custom">
                <div class="day">{{ moment.day }}</div>
                <div class="month">{{ moment.month }}月</div>
              </div>
              <!-- 内容 -->
              <div class="moment-content-area">
                <p class="moment-text">{{ moment.content }}</p>
                <!-- 图片预览 -->
                <div v-if="moment.images && moment.images.length > 0" class="moment-images-custom">
                  <div
                    v-for="(img, imgIndex) in moment.images"
                    :key="imgIndex"
                    class="moment-image-item"
                    @click="previewImage(moment.images, imgIndex)"
                  >
                    <img :src="img" />
                  </div>
                </div>
                <!-- 操作按钮 -->
                <div class="moment-actions-custom">
                  <div class="action-item" @click="shareMoment(moment)">
                    <svg class="wechat-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
                    </svg>
                    <span>分享</span>
                  </div>
                  <div class="action-item" @click="commentMoment(moment)">
                    <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                    <span>评论</span>
                  </div>
                  <div class="action-item" :class="{ liked: moment.isLiked }" @click="likeMoment(moment)">
                    <div class="circle-icon small">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                      </svg>
                    </div>
                    <span>点赞</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 空状态 -->
          <div v-if="momentsList.length === 0" class="empty-state text-center py-8">
            <v-icon size="48" color="grey-lighten-1">mdi-note-text-outline</v-icon>
            <p class="text-body-2 text-grey mt-2">还没有发布动态</p>
            <v-btn color="success" variant="flat" class="mt-4" @click="goToPublish">
              去发布第一条动态
            </v-btn>
          </div>

          <!-- 没有更多 -->
          <div v-else class="text-center py-4 text-caption text-grey">
            没有更多动态了
          </div>
        </div>
      </v-window-item>

      <!-- 互动 Tab -->
      <v-window-item value="interactions">
        <!-- 互动类型筛选 -->
        <div class="sub-tabs-custom">
          <div
            v-for="filter in interactionFilters"
            :key="filter.value"
            class="sub-tab-item"
            :class="{ active: activeInteractionFilter === filter.value }"
            @click="activeInteractionFilter = filter.value"
          >
            {{ filter.label }}
            <div v-if="activeInteractionFilter === filter.value" class="sub-tab-slider"></div>
          </div>
        </div>

        <!-- 互动内容列表 -->
        <div class="interactions-list-custom">
          <div
            v-for="(item, index) in filteredInteractions"
            :key="index"
            class="interaction-card-custom"
          >
            <!-- 用户头部信息 -->
            <div class="interaction-header">
              <img class="interaction-avatar" :src="item.userAvatar" @click="goToUserProfile(item.userId)" />
              <div class="interaction-user-info">
                <div class="interaction-name-row">
                  <span class="interaction-nickname">{{ item.userName }}</span>
                  <svg v-if="item.isVerified" class="gender-icon-female" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7z"/>
                  </svg>
                </div>
                <div class="interaction-meta">{{ item.metaInfo }}</div>
              </div>
              <button class="follow-btn-custom" @click="followUser(item)">关注</button>
              <button class="more-btn" @click="showMoreOptions(item)">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </button>
            </div>

            <!-- 互动内容 -->
            <div class="interaction-content-text">
              <p>{{ item.content }}</p>
            </div>

            <!-- 图片展示 -->
            <div v-if="item.images && item.images.length > 0" class="interaction-images">
              <div
                v-for="(img, imgIndex) in item.images"
                :key="imgIndex"
                class="interaction-image-item"
                @click="previewImage(item.images, imgIndex)"
              >
                <img :src="img" />
                <div v-if="item.isVideo" class="video-play-btn">
                  <svg viewBox="0 0 24 24" fill="white">
                    <circle cx="12" cy="12" r="12" fill="rgba(0,0,0,0.5)"/>
                    <polygon points="10,8 16,12 10,16" fill="white"/>
                  </svg>
                </div>
              </div>
            </div>

            <!-- 底部操作栏 -->
            <div class="interaction-actions">
              <div class="action-row">
                <!-- 左边：yo头像 + 私信 -->
                <button class="yo-message-btn" @click="sendPrivateMessage(item)">
                  <span class="yo-icon">yo</span>
                  <span class="message-text">私信</span>
                </button>
                <!-- 右边：评论 + 点赞 -->
                <div class="action-right">
                  <button class="action-btn comment-btn">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                    <span class="action-count">{{ item.comments || 0 }}</span>
                  </button>
                  <button class="action-btn like-circle-btn" :class="{ liked: item.isLiked }">
                    <div class="circle-icon small">
                      <svg width="12" height="12" viewBox="0 0 24 24" :fill="item.isLiked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.5">
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                      </svg>
                    </div>
                    <span class="action-count">{{ item.likes || 0 }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="filteredInteractions.length === 0" class="empty-state-custom">
            <v-icon size="48" color="grey-lighten-1">mdi-bell-outline</v-icon>
            <p>暂无互动消息</p>
          </div>
        </div>
      </v-window-item>

      <!-- 浏览记录 Tab -->
      <v-window-item value="history">
        <div class="history-list px-4 py-4">
          <!-- 日期分组标题 -->
          <div class="date-group-title mb-3">今天</div>

          <!-- 浏览记录卡片列表 -->
          <div
            v-for="(item, index) in historyList"
            :key="index"
            class="history-card mb-4"
          >
            <!-- 用户头部信息 -->
            <div class="user-header d-flex align-center mb-3">
              <v-avatar size="44" class="mr-3" @click="goToUserProfile(item.userId)">
                <v-img :src="item.avatar" />
              </v-avatar>
              <div class="flex-grow-1">
                <div class="d-flex align-center">
                  <span class="nickname font-weight-medium mr-2">{{ item.nickname }}</span>
                  <v-icon v-if="item.isVerified" size="16" color="pink" class="verified-icon">mdi-gender-female</v-icon>
                </div>
                <div class="user-meta text-caption text-grey">{{ item.metaInfo }}</div>
              </div>
              <v-btn
                variant="outlined"
                size="small"
                color="success"
                rounded="lg"
                class="follow-btn"
                @click="followUser(item)"
              >
                关注
              </v-btn>
              <v-btn icon size="small" variant="text" class="ml-1" @click="showMoreOptions(item)">
                <v-icon>mdi-dots-vertical</v-icon>
              </v-btn>
            </div>

            <!-- 动态内容 -->
            <div class="moment-content mb-3">
              <p class="content-text">{{ item.content }}</p>
            </div>

            <!-- 图片展示 -->
            <div v-if="item.images && item.images.length > 0" class="moment-images mb-3">
              <v-row dense>
                <v-col
                  v-for="(img, imgIndex) in item.images"
                  :key="imgIndex"
                  :cols="item.images.length === 1 ? 12 : 6"
                >
                  <v-img
                    :src="img"
                    aspect-ratio="1"
                    cover
                    rounded="lg"
                    @click="previewImage(item.images, imgIndex)"
                  />
                </v-col>
              </v-row>
            </div>

            <!-- 底部操作栏 -->
            <div class="moment-actions">
              <!-- 时间单独一行 -->
              <span class="publish-time text-caption text-grey">{{ item.publishTime }}</span>
              <!-- 操作按钮一行 -->
              <div class="action-row">
                <!-- 左边：yo头像 + 私信 -->
                <button class="yo-message-btn" @click="sendPrivateMessage(item)">
                  <span class="yo-icon">yo</span>
                  <span class="message-text">私信</span>
                </button>
                <!-- 右边：评论 + 点赞 -->
                <div class="action-right">
                  <button class="action-btn comment-btn">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                    <span class="action-count">{{ item.views || 450 }}</span>
                  </button>
                  <button class="action-btn like-circle-btn" :class="{ liked: item.isLiked }" @click="likeHistoryItem(item)">
                    <div class="circle-icon small">
                      <svg width="12" height="12" viewBox="0 0 24 24" :fill="item.isLiked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.5">
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                      </svg>
                    </div>
                    <span class="action-count">{{ item.likes || 210 }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="historyList.length === 0" class="empty-state text-center py-8">
            <v-icon size="48" color="grey-lighten-1">mdi-history</v-icon>
            <p class="text-body-2 text-grey mt-2">暂无浏览记录</p>
          </div>
        </div>
      </v-window-item>
    </v-window>

    <!-- 浮动发布按钮 -->
    <v-btn
      color="success"
      icon
      size="large"
      class="fab-btn"
      @click="goToPublish"
    >
      <v-icon size="28">mdi-plus</v-icon>
    </v-btn>

    <!-- 图片预览 -->
    <v-dialog v-model="previewDialog" fullscreen>
      <v-card color="black">
        <v-toolbar color="transparent" dark>
          <v-btn icon dark @click="previewDialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-spacer />
          <span class="text-white">{{ currentImageIndex + 1 }} / {{ previewImages.length }}</span>
        </v-toolbar>
        <v-card-text class="pa-0 d-flex align-center justify-center" style="height: calc(100vh - 64px);">
          <v-carousel v-model="currentImageIndex" hide-delimiters height="100%">
            <v-carousel-item
              v-for="(img, index) in previewImages"
              :key="index"
              :src="img"
              contain
            />
          </v-carousel>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- 草稿箱弹窗 -->
    <v-dialog v-model="showDraftModal" max-width="360" fullscreen transition="dialog-bottom-transition">
      <v-card class="draft-modal-card">
        <v-toolbar color="white" density="compact">
          <v-btn icon @click="showDraftModal = false">
            <v-icon>mdi-arrow-left</v-icon>
          </v-btn>
          <v-toolbar-title class="text-subtitle-1 font-weight-medium">草稿箱 ({{ drafts.length }})</v-toolbar-title>
          <v-spacer></v-spacer>
        </v-toolbar>
        
        <div class="draft-list-container">
          <div v-if="drafts.length === 0" class="draft-empty-state">
            <v-icon size="64" color="grey-lighten-2">mdi-file-outline</v-icon>
            <p class="text-body-2 text-grey mt-4">暂无草稿</p>
          </div>
          <div v-else>
            <div
              v-for="(draft, index) in drafts"
              :key="draft.id"
              class="draft-item-card"
            >
              <div class="draft-item-content" @click="continueDraft(draft)">
                <p class="draft-item-text">{{ draft.content || '无文字内容' }}</p>
                <div class="draft-item-meta">
                  <span class="draft-time">{{ formatDraftTime(draft.time) }}</span>
                  <span v-if="draft.images.length > 0" class="draft-media-tag">
                    <v-icon size="14" color="grey">mdi-image</v-icon> {{ draft.images.length }}
                  </span>
                  <span v-if="draft.videos.length > 0" class="draft-media-tag">
                    <v-icon size="14" color="grey">mdi-video</v-icon> {{ draft.videos.length }}
                  </span>
                </div>
              </div>
              <v-btn
                icon
                variant="text"
                size="small"
                color="grey"
                class="draft-delete-btn"
                @click.stop="deleteDraft(index)"
              >
                <v-icon size="20">mdi-delete-outline</v-icon>
              </v-btn>
            </div>
          </div>
        </div>
      </v-card>
    </v-dialog>

    <!-- MBTI 卡片更多操作弹窗（专用弹窗，不影响其他入口） -->
    <v-dialog v-model="showMbtiMoreMenu" max-width="320" :source="'mbti-card'">
      <v-card class="mbti-more-menu-card">
        <!-- 分享到微信 -->
        <div class="more-menu-item" @click="shareMbtiToWechat">
          <svg class="menu-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
          </svg>
          <span class="menu-text">分享到微信</span>
        </div>
        
        <!-- 置顶 -->
        <div class="more-menu-item" @click="toggleMbtiTop">
          <svg class="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L12 12M12 2L8 6M12 2L16 6"/>
            <path d="M12 22V12"/>
          </svg>
          <span class="menu-text">{{ mbtiIsTop ? '取消置顶' : '置顶' }}</span>
        </div>
        
        <!-- 仅自己可见 -->
        <div class="more-menu-item" @click="toggleMbtiPrivate">
          <svg class="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span class="menu-text">{{ mbtiIsPrivate ? '取消私密' : '仅自己可见' }}</span>
        </div>
        
        <!-- 删除 -->
        <div class="more-menu-item danger" @click="deleteMbtiReport">
          <svg class="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            <line x1="10" y1="11" x2="10" y2="17"/>
            <line x1="14" y1="11" x2="14" y2="17"/>
          </svg>
          <span class="menu-text">删除</span>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

const activeTab = ref('moments')
const mbtiExpanded = ref(false) // MBTI 报告是否展开
const mbtiLiked = ref(false) // MBTI 报告是否点赞
const mbtiIsTop = ref(false) // MBTI 报告是否置顶
const mbtiIsPrivate = ref(false) // MBTI 报告是否私密
const showMbtiMoreMenu = ref(false) // MBTI 更多菜单弹窗
const showDraftModal = ref(false) // 草稿箱弹窗

// 草稿箱数据
const drafts = ref<Array<{
  id: string
  content: string
  images: string[]
  videos: { url: string; thumbnail: string }[]
  topics: { id: number; name: string }[]
  privacy: { label: string; value: string; icon: string }
  time: number
}>>([])

// 从 localStorage 加载草稿
const loadDraftsFromStorage = () => {
  try {
    const saved = localStorage.getItem('publish_drafts')
    if (saved) {
      drafts.value = JSON.parse(saved)
    }
  } catch (e) {
    console.error('加载草稿失败', e)
  }
}

// 删除草稿
const deleteDraft = (index: number) => {
  if (confirm('确定删除这条草稿吗？')) {
    drafts.value.splice(index, 1)
    localStorage.setItem('publish_drafts', JSON.stringify(drafts.value))
  }
}

// 继续编辑草稿 - 跳转到发布页并携带草稿数据
const continueDraft = (draft: typeof drafts.value[0]) => {
  // 将草稿数据临时存储，供发布页读取
  sessionStorage.setItem('temp_draft', JSON.stringify(draft))
  // 从草稿箱中删除该草稿（避免重复）
  const index = drafts.value.findIndex(d => d.id === draft.id)
  if (index > -1) {
    drafts.value.splice(index, 1)
    localStorage.setItem('publish_drafts', JSON.stringify(drafts.value))
  }
  showDraftModal.value = false
  // 跳转到发布页
  router.push('/publish-moment')
}

// 格式化草稿时间
const formatDraftTime = (timestamp: number) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60))
      return minutes === 0 ? '刚刚' : `${minutes}分钟前`
    }
    return `${hours}小时前`
  } else if (days === 1) {
    return '昨天'
  } else if (days < 7) {
    return `${days}天前`
  }
  return `${date.getMonth() + 1}月${date.getDate()}日`
}
const tabs = [
  { label: '动态', value: 'moments' },
  { label: '互动', value: 'interactions' },
  { label: '浏览记录', value: 'history' },
]
const previewDialog = ref(false)
const previewImages = ref<string[]>([])
const currentImageIndex = ref(0)

// 互动筛选
const activeInteractionFilter = ref('commented')
const interactionFilters = [
  { label: '评过', value: 'commented' },
  { label: '赞过', value: 'liked' },
]
const filteredInteractions = computed(() => {
  return interactionsList.value.filter(item => {
    return item.type === activeInteractionFilter.value
  })
})

// 用户信息 - 匹配图片中的数据
const userInfo = ref({
  nickname: '春雪化风',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  momentsCount: 1,
  followingCount: 2,
  followersCount: 2,
})

// 动态列表 - 匹配图片中的数据
const momentsList = ref([
  {
    day: '03',
    month: '02',
    content: '积极营业时间！心理相关工作，互联网，咨询',
    images: [],
    isLiked: false,
  },
])

// 互动列表 - 与截图中一致的动态卡片格式
const interactionsList = ref([
  {
    userId: 1,
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    userName: 'Grace',
    isVerified: true,
    metaInfo: '91年 · 上海 · 年薪30w+',
    content: '哇哇哇哇哇～我见到郭老师了～',
    images: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=300&fit=crop',
    ],
    isVideo: true,
    comments: 5,
    likes: 11,
    type: 'commented',
  },
  {
    userId: 2,
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    userName: '牙齿白又壮',
    isVerified: true,
    metaInfo: '96年 · 上海 · 本科',
    content: '会就会，不会就不会，约会是什么意思。',
    images: [
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=600&fit=crop',
    ],
    isVideo: false,
    comments: 2,
    likes: 8,
    type: 'liked',
  },
])

// 浏览记录 - 与截图中一致的动态卡片格式
const historyList = ref([
  {
    userId: 1,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    nickname: '鳗鱼卷',
    isVerified: true,
    metaInfo: '02年 · 上海 · 本地人',
    content: '老天爷 我这种爱梭哈的射手座真的需要那么多老师来给我上一课吗🥺🥺🥺',
    images: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    ],
    publishTime: '19小时前发布',
    comments: 40,
    likes: 126,
    views: 450,
    isLiked: false,
  },
  {
    userId: 2,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    nickname: '钟爱tatanの医科酱',
    isVerified: true,
    metaInfo: '94年 · 上海 · 985博士 · 年薪20w+',
    content: '永远为生活的小事而雀跃',
    images: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=400&fit=crop',
    ],
    publishTime: '昨天',
    comments: 12,
    likes: 89,
    views: 320,
    isLiked: true,
  },
  {
    userId: 3,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face',
    nickname: '小甜甜',
    isVerified: true,
    metaInfo: '96年 · 北京 · 产品经理',
    content: '周末去爬山，锻炼一下身体。健康生活，从运动开始！',
    images: [
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    ],
    publishTime: '2天前',
    comments: 8,
    likes: 45,
    views: 210,
    isLiked: false,
  },
])

function goBack() {
  router.back()
}

function goToPublish() {
  router.push('/publish-moment')
}

function previewImage(images: string[], index: number) {
  previewImages.value = images
  currentImageIndex.value = index
  previewDialog.value = true
}

// MBTI 报告图片预览
function previewMbtiImage() {
  previewImages.value = ['/mbti-report-enfp.png']
  currentImageIndex.value = 0
  previewDialog.value = true
}

// MBTI 报告分享
function shareMbtiReport() {
  appStore.showToast('分享功能开发中')
}

// MBTI 报告评论
function commentMbtiReport() {
  appStore.showToast('评论功能开发中')
}

// MBTI 报告点赞
function likeMbtiReport() {
  mbtiLiked.value = !mbtiLiked.value
  appStore.showToast(mbtiLiked.value ? '已点赞' : '已取消点赞')
}

// MBTI 分享到微信
function shareMbtiToWechat() {
  showMbtiMoreMenu.value = false
  appStore.showToast('分享到微信功能开发中')
}

// MBTI 置顶切换
function toggleMbtiTop() {
  mbtiIsTop.value = !mbtiIsTop.value
  showMbtiMoreMenu.value = false
  appStore.showToast(mbtiIsTop.value ? '已置顶' : '已取消置顶')
}

// MBTI 私密切换
function toggleMbtiPrivate() {
  mbtiIsPrivate.value = !mbtiIsPrivate.value
  showMbtiMoreMenu.value = false
  appStore.showToast(mbtiIsPrivate.value ? '已设置为仅自己可见' : '已取消私密')
}

// MBTI 删除
function deleteMbtiReport() {
  showMbtiMoreMenu.value = false
  appStore.showToast('MBTI 报告已删除')
}

function shareMoment(moment: any) {
  appStore.showToast('分享功能开发中')
}

function commentMoment(moment: any) {
  appStore.showToast('评论功能开发中')
}

function likeMoment(moment: any) {
  moment.isLiked = !moment.isLiked
  appStore.showToast(moment.isLiked ? '已点赞' : '已取消点赞')
}

function showMoreOptions(moment: any) {
  appStore.showToast('更多选项开发中')
}

function goToUserProfile(userId: number) {
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}`)
}

function goToFollowingList() {
  router.push('/community/following')
}

function goToMbtiReport() {
  router.push('/report/mbti')
}

function goToMbtiTest() {
  router.push('/assessment/jung')
}

function goToFollowersList() {
  router.push('/community/followers')
}

// 浏览记录相关函数
function followUser(item: any) {
  appStore.showToast(`已关注 ${item.nickname}`)
}

function sendPrivateMessage(item: any) {
  router.push(`/chat/${item.userId}`)
}

function likeHistoryItem(item: any) {
  item.isLiked = !item.isLiked
  if (item.isLiked) {
    item.likes = (item.likes || 0) + 1
  } else {
    item.likes = Math.max(0, (item.likes || 0) - 1)
  }
}

onMounted(() => {
  appStore.setPageTitle('我的动态')
  loadDraftsFromStorage()
})
</script>

<script lang="ts">
export default {
  name: 'MyMomentsView',
}
</script>

<style scoped lang="scss">
.my-moments-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 80px;
}

.header-section {
  position: relative;

  .header-bg {
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 80px;
      background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.5));
    }
  }

  .user-info-overlay {
    position: absolute;
    bottom: 16px;
    left: 0;
    right: 0;
    z-index: 2;
  }

  .user-avatar {
    border: 3px solid white;
  }

  .back-btn {
    position: absolute;
    top: 8px;
    left: 8px;
    z-index: 10;
  }
}

/* 草稿箱入口卡片 */
.draft-entry-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 12px 16px;
  padding: 14px 16px;
  background: white;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);

  &:hover {
    background: #fafafa;
  }

  &:active {
    transform: scale(0.99);
  }

  .draft-entry-left {
    display: flex;
    align-items: center;
    gap: 10px;

    svg {
      color: #666;
    }
  }

  .draft-entry-text {
    font-size: 15px;
    color: #333;
    font-weight: 500;
  }

  .draft-count {
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    background: #ff4d4f;
    color: white;
    font-size: 12px;
    font-weight: 500;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

/* 草稿箱弹窗 */
.draft-modal-card {
  min-height: 100vh;
  background: #f5f5f5 !important;
}

.draft-list-container {
  padding: 16px;
}

.draft-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  color: #999;
}

.draft-item-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: white;
  border-radius: 12px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  }

  .draft-item-content {
    flex: 1;
    min-width: 0;
  }

  .draft-item-text {
    font-size: 15px;
    color: #333;
    line-height: 1.5;
    margin: 0 0 8px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .draft-item-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    color: #999;
  }

  .draft-media-tag {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .draft-delete-btn {
    opacity: 0.6;
    transition: opacity 0.2s;

    &:hover {
      opacity: 1;
      color: #ff4d4f !important;
    }
  }
}

/* 自定义标签页 */
.custom-tabs {
  display: flex;
  background-color: white;
  position: relative;
  border-bottom: 1px solid #f0f0f0;
}

.custom-tab {
  flex: 1;
  text-align: center;
  padding: 14px 0;
  font-size: 15px;
  color: #666;
  cursor: pointer;
  position: relative;
  transition: color 0.2s;

  &.active {
    color: #333;
    font-weight: 500;
  }
}

.tab-slider {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background-color: #07c160;
  border-radius: 2px;
}

.content-window {
  background-color: #f5f5f5;
  min-height: calc(100vh - 250px);
}

/* 话题卡片 - 匹配图片样式 */
.topic-card-custom {
  margin: 16px;
  background: #f0f7f0;
  border-radius: 16px;
  padding: 16px;
}

.topic-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.topic-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hot-tag {
  background: linear-gradient(135deg, #ff8a65 0%, #ff7043 100%);
  color: white;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
}

.topic-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.topic-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.image-icon {
  width: 28px;
  height: 28px;
  color: #666;
}

.publish-btn-small {
  background-color: #4caf50;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
}

/* MBTI 报告卡片 - 精简版 */
.mbti-report-card-compact {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: all 0.3s ease;

  &:active {
    transform: scale(0.98);
  }

  .mbti-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px 8px;

    .mbti-date-custom {
      text-align: center;
      min-width: 40px;
      padding-top: 4px;

      .day {
        font-size: 24px;
        font-weight: 700;
        color: #333;
        line-height: 1;
      }

      .month {
        font-size: 12px;
        color: #666;
        margin-top: 4px;
      }
    }

    .mbti-more-btn {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: none;
      cursor: pointer;
      color: #999;
      border-radius: 50%;
      transition: all 0.2s;

      &:hover {
        background: #f5f5f5;
        color: #333;
      }

      svg {
        width: 20px;
        height: 20px;
      }
    }
  }

  .mbti-thumbnail-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 3/4;
    overflow: hidden;

    .mbti-thumbnail-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .thumbnail-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      top: 0;
      background: linear-gradient(
        to bottom,
        rgba(0,0,0,0.1) 0%,
        rgba(0,0,0,0.4) 100%
      );
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      opacity: 0;
      transition: opacity 0.3s ease;

      span {
        font-size: 13px;
        color: white;
        font-weight: 500;
        text-shadow: 0 1px 2px rgba(0,0,0,0.3);
      }
    }

    &:hover .thumbnail-overlay {
      opacity: 1;
    }
  }

  .mbti-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: white;

    .mbti-type-badge {
      display: flex;
      align-items: baseline;
      gap: 8px;

      .mbti-type-text {
        font-size: 18px;
        font-weight: 700;
        color: #E91E63;
        letter-spacing: 1px;
      }

      .mbti-type-label {
        font-size: 12px;
        color: #666;
        font-weight: 500;
      }
    }
  }
}

/* MBTI 报告卡片样式 - 按图片结构 */
.mbti-report-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}

/* MBTI 报告图片样式 - 缩略图模式 */
.mbti-report-image {
  position: relative;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 16px;
  cursor: pointer;
  transition: all 0.3s ease;

  // 默认收起状态 - 固定高度
  &:not(.is-collapsed) {
    img {
      max-height: none;
      object-fit: contain;
    }
  }

  // 收起状态
  &.is-collapsed {
    img {
      max-height: 120px;
      object-fit: cover;
    }
  }

  img {
    width: 100%;
    display: block;
    transition: all 0.3s ease;
  }

  // 展开提示遮罩
  .image-expand-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 40px;
    background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 6px;

    .expand-text {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: white;
    }
  }

  // 收起按钮
  .image-collapse-btn {
    position: absolute;
    top: 8px;
    right: 8px;
    display: flex;
    align-items: center;
    gap: 2px;
    background: rgba(0, 0, 0, 0.5);
    color: white;
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 11px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: rgba(0, 0, 0, 0.7);
    }
  }
}

.mbti-section-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;

  .section-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;

    &.green {
      background: #4CAF50;
    }

    &.orange {
      background: #FF5722;
    }
  }
}

.mbti-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 16px;
}

.mbti-item {
  padding: 12px;
  border-radius: 8px;

  .item-title {
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 4px;
    color: #333;
  }

  .item-desc {
    font-size: 11px;
    line-height: 1.5;
    color: #666;
  }

  &.green {
    background: #E8F5E9;
  }

  &.blue {
    background: #E3F2FD;
  }

  &.purple {
    background: #F3E5F5;
  }

  &.pink {
    background: #FCE4EC;
  }

  &.red {
    background: #FFEBEE;
  }

  &.orange {
    background: #FFF3E0;
  }

  &.gray {
    background: #FAFAFA;
  }

  &.brown {
    background: #EFEBE9;
  }
}

.mbti-love-section {
  padding: 12px;
  background: linear-gradient(135deg, #FFF5F5 0%, #FFF0F5 100%);
  border-radius: 0 0 12px 12px;
  margin-top: -4px;

  .love-advantage,
  .love-disadvantage {
    &:not(:last-child) {
      margin-bottom: 10px;
    }
  }

  .love-section-title {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;

    span {
      font-size: 13px;
      font-weight: 600;
      color: #333;
    }
  }

  .love-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .love-tag {
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 12px;
    font-weight: 500;
  }

  .advantage-tag {
    background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%);
    color: #2E7D32;
    border: 1px solid #A5D6A7;
  }

  .disadvantage-tag {
    background: linear-gradient(135deg, #FFEBEE 0%, #FFCDD2 100%);
    color: #C62828;
    border: 1px solid #EF9A9A;
  }
}

.mbti-trait-label {
  margin-bottom: 10px;

  span {
    font-size: 13px;
    font-weight: 600;
    color: #333;
  }
}

.mbti-topic {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 10px 12px;
  background: #FFF8E1;
  border-radius: 8px;

  .topic-hash {
    font-size: 14px;
    color: #FF5722;
    font-weight: 600;
  }

  .topic-text {
    flex: 1;
    font-size: 13px;
    color: #333;
    font-weight: 500;
  }

  .topic-arrow {
    width: 16px;
    height: 16px;
  }
}

/* MBTI 测试入口卡片 */
.mbti-test-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #FFF8E1;
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 16px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #EEEEEE;
  }
}

.test-icon-box {
  width: 44px;
  height: 44px;
  background: white;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.test-text-box {
  flex: 1;

  .test-main-title {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin-bottom: 2px;
  }

  .test-sub-title {
    font-size: 12px;
    color: #999;
  }
}

.test-arrow-box {
  svg {
    width: 20px;
    height: 20px;
    color: #666;
  }
}

/* MBTI 更多操作菜单卡片 */
.mbti-more-menu-card {
  background: white !important;
  border-radius: 12px !important;
  overflow: hidden;
  padding: 0 !important;

  .more-menu-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #f5f5f5;
    }

    &:active {
      background: #eeeeee;
    }

    &.danger {
      .menu-icon {
        color: #FF5722;
      }
      .menu-text {
        color: #FF5722;
      }
    }

    .menu-icon {
      width: 22px;
      height: 22px;
      color: #333;
      flex-shrink: 0;
    }

    .menu-text {
      font-size: 15px;
      color: #333;
      font-weight: 500;
    }
  }
}

/* MBTI 卡片操作按钮 */
.mbti-card-actions {
  display: flex;
  gap: 32px;
  padding: 12px 16px;
  background: #f5f5f5;
  margin-bottom: 16px;
  border-radius: 0 0 12px 12px;

  .action-item {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    color: #999;
    font-size: 14px;
    transition: color 0.2s;

    &:hover {
      color: #4caf50;
    }

    &.liked {
      color: #4caf50;
    }

    .wechat-icon {
      width: 20px;
      height: 20px;
      color: #4caf50;
    }

    .action-icon {
      width: 20px;
      height: 20px;
    }
  }
}

/* 动态列表 - 匹配图片样式 */
.moments-list-custom {
  padding: 0 16px 20px;
}

.moment-item-custom {
  padding: 16px 0;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.moment-layout {
  display: flex;
  gap: 16px;
}

.moment-date-custom {
  text-align: center;
  min-width: 40px;
  padding-top: 4px;

  .day {
    font-size: 24px;
    font-weight: 700;
    color: #333;
    line-height: 1;
  }

  .month {
    font-size: 12px;
    color: #666;
    margin-top: 4px;
  }
}

.moment-content-area {
  flex: 1;
}

.moment-text {
  font-size: 16px;
  color: #333;
  line-height: 1.7;
  margin: 0 0 16px 0;
}

.moment-images-custom {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.moment-image-item {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.moment-actions-custom {
  display: flex;
  gap: 32px;
  padding-top: 8px;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #999;
  font-size: 14px;
  transition: color 0.2s;

  &:hover {
    color: #4caf50;
  }

  &.liked {
    color: #4caf50;
  }
}

.wechat-icon {
  width: 20px;
  height: 20px;
  color: #4caf50;
}

.action-icon {
  width: 20px;
  height: 20px;
}

/* 二级标签栏 */
.sub-tabs-custom {
  display: flex;
  justify-content: center;
  gap: 32px;
  padding: 12px 16px;
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
}

.sub-tab-item {
  font-size: 14px;
  color: #666;
  cursor: pointer;
  position: relative;
  padding-bottom: 8px;
  transition: color 0.2s;

  &.active {
    color: #333;
    font-weight: 500;
  }
}

.sub-tab-slider {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 16px;
  height: 3px;
  background-color: #07c160;
  border-radius: 2px;
}

/* 互动列表 */
.interactions-list-custom {
  padding: 0 16px;
}

.interaction-card-custom {
  background: white;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.interaction-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.interaction-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 12px;
  cursor: pointer;
}

.interaction-user-info {
  flex: 1;
}

.interaction-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.interaction-nickname {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.gender-icon-female {
  width: 14px;
  height: 14px;
  color: #ff6b9d;
}

.interaction-meta {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.follow-btn-custom {
  background: transparent;
  border: 1px solid #07c160;
  color: #07c160;
  padding: 4px 14px;
  border-radius: 14px;
  font-size: 13px;
  cursor: pointer;
  margin-right: 8px;
  transition: all 0.2s;

  &:hover {
    background: #07c160;
    color: white;
  }
}

.more-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #999;

  svg {
    width: 20px;
    height: 20px;
  }
}

.interaction-content-text {
  margin-bottom: 12px;

  p {
    font-size: 15px;
    color: #333;
    line-height: 1.6;
    margin: 0;
  }
}

.interaction-images {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.interaction-image-item {
  position: relative;
  width: 100%;
  max-width: 280px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;

  img {
    width: 100%;
    height: auto;
    display: block;
  }
}

.video-play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  svg {
    width: 40px;
    height: 40px;
  }
}

.interaction-actions {
  padding-top: 8px;
}

.action-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  .action-left {
    display: flex;
    align-items: center;
  }

  .action-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }
}

.yo-message-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px 4px 4px;
  border: none;
  background: transparent;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(102, 126, 234, 0.1);
  }

  .yo-icon {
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
  }

  .message-text {
    font-size: 12px;
    color: #666;
  }
}

.comment-btn,
.like-circle-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: transparent;
  border: none;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;

  .action-count {
    font-size: 12px;
  }

  &:hover {
    opacity: 0.8;
  }
}

.action-btn-item {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  color: #666;
  font-size: 13px;
  transition: color 0.2s;

  &:hover {
    color: #07c160;
  }

  &.liked {
    color: #07c160;
  }
}

.action-svg-icon {
  width: 18px;
  height: 18px;
}

.empty-state-custom {
  text-align: center;
  padding: 48px 0;
  color: #999;

  p {
    margin-top: 12px;
    font-size: 14px;
  }
}

.interaction-content {
  background-color: #f5f5f5;
}

.fab-btn {
  position: fixed;
  bottom: 24px;
  right: 20px;
  z-index: 100;
  width: 56px !important;
  height: 56px !important;
  border-radius: 50% !important;
  background-color: #4caf50 !important;
  box-shadow: 0 4px 16px rgba(76, 175, 80, 0.4);

  :deep(.v-icon) {
    font-size: 32px;
    color: white;
  }
}

.empty-state {
  color: #999;
}

// 视频播放按钮样式
.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
}

// 互动筛选样式
.interaction-filters {
  background-color: white;
  margin-bottom: 4px;

  .interaction-filter-tabs {
    --v-tabs-slider-color: #4caf50;

    .v-tab {
      font-size: 14px;
      color: #666;
    }

    .v-tab--active {
      color: #000;
      font-weight: 500;
    }
  }
}

// 互动内容样式
.interactions-list {
  .interaction-card {
    background: white;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 16px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

    .user-header {
      margin-bottom: 12px;

      .nickname {
        font-size: 15px;
        font-weight: 600;
        color: #333;
      }

      .verified-icon {
        color: #ff6b9d;
      }

      .user-meta {
        font-size: 12px;
        color: #999;
        margin-top: 2px;
      }

      .follow-btn {
        font-size: 12px;
        height: 28px;
        min-width: 60px;
        border-radius: 14px;
      }
    }

    .moment-content {
      margin-bottom: 12px;

      .content-text {
        font-size: 14px;
        line-height: 1.6;
        color: #333;
        margin: 0;
      }
    }

    .moment-images {
      margin-bottom: 12px;

      .v-img {
        border-radius: 8px;
      }
    }

    .moment-actions {
      padding-top: 8px;
      border-top: 1px solid #f0f0f0;

      .action-btn {
        font-size: 12px;
        color: #666;

        .v-icon {
          font-size: 16px;
        }
      }
    }
  }
}

// 浏览记录样式
.history-list {
  .date-group-title {
    font-size: 14px;
    font-weight: 500;
    color: #666;
    margin-bottom: 12px;
  }

  .history-card {
    background: white;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 16px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

    .user-header {
      margin-bottom: 12px;

      .nickname {
        font-size: 15px;
        font-weight: 600;
        color: #333;
      }

      .verified-icon {
        color: #ff6b9d;
      }

      .user-meta {
        font-size: 12px;
        color: #999;
        margin-top: 2px;
      }

      .follow-btn {
        font-size: 12px;
        height: 28px;
        min-width: 60px;
        border-radius: 14px;
      }
    }

    .moment-content {
      margin-bottom: 12px;

      .content-text {
        font-size: 14px;
        line-height: 1.6;
        color: #333;
        margin: 0;
      }
    }

    .moment-images {
      margin-bottom: 12px;

      .v-img {
        border-radius: 8px;
      }
    }

    .moment-actions {
      padding-top: 8px;
      border-top: 1px solid #f0f0f0;
      display: flex;
      flex-direction: column;
      gap: 8px;

      .publish-time {
        font-size: 12px;
        color: #999;
        margin-right: 0 !important;
      }

      .action-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .action-left {
        display: flex;
        align-items: center;
        gap: 8px;

        .yo-avatar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          width: 24px;
          height: 24px;
          font-size: 10px;
          color: white;
          font-weight: 600;

          .yo-text {
            line-height: 1;
          }
        }
      }

      .action-right {
        display: flex;
        align-items: center;
        gap: 16px;

        .view-count {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #999;

          .view-icon {
            width: 16px;
            height: 16px;
          }
        }

        .like-count {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #999;
          cursor: pointer;
          transition: color 0.2s;

          .like-icon {
            width: 16px;
            height: 16px;
          }

          &.liked {
            color: #4caf50;
          }

          &:hover {
            color: #4caf50;
          }
        }
      }

      .action-btn {
        font-size: 12px;
        color: #666;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 8px;
        background: transparent;
        border: none;

        .v-icon {
          font-size: 16px;
        }
      }

      .circle-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      ::v-deep(.circle-icon.small) {
        width: 20px;
        height: 20px;
        border: 1px solid currentColor;
        border-radius: 50%;

        svg {
          stroke: currentColor;
        }
      }

      .comment-circle-btn,
      .like-circle-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;

        .action-count {
          font-size: 12px;
        }
      }
    }
  }
}
</style>

<template>
  <div class="community-page" @click="handlePageClick">
    <!-- 顶部导航栏 -->
    <div class="top-nav">
      <!-- 成家菜单 -->
      <div 
        class="nav-tab marriage-tab"
        :class="{ active: activeTopTab === 'marriage' || activeMarriageSubTab !== null }"
        @click="onMarriageTabClick"
      >
        成家
      </div>

      <!-- 立业、知音菜单 -->
      <div 
        v-for="tab in otherTopTabs" 
        :key="tab.key"
        class="nav-tab"
        :class="{ active: activeTopTab === tab.key }"
        @click="onTopTabClick(tab.key)"
      >
        {{ tab.label }}
      </div>
    </div>

    <!-- 成家子菜单 - 横向展示在下方 -->
    <div v-if="activeMarriageSubTab !== null" class="marriage-sub-nav">
      <div 
        v-for="subTab in marriageSubTabs" 
        :key="subTab.key"
        class="sub-tab"
        :class="{ active: activeMarriageSubTab === subTab.key }"
        @click="onMarriageSubTabClick(subTab)"
      >
        {{ subTab.label }}
      </div>
    </div>

    <!-- 立业子菜单 - 横向展示在下方 -->
    <div v-if="activeTopTab === 'career'" class="career-sub-nav">
      <div 
        v-for="subTab in careerSubTabs" 
        :key="subTab.key"
        class="sub-tab"
        :class="{ active: activeCareerSubTab === subTab.key }"
        @click="onCareerSubTabClick(subTab)"
      >
        {{ subTab.label }}
      </div>
    </div>

    <!-- 知音子菜单 - 横向展示在下方 -->
    <div v-if="activeTopTab === 'friends'" class="friends-sub-nav">
      <div 
        v-for="subTab in friendsSubTabs" 
        :key="subTab.key"
        class="sub-tab"
        :class="{ active: activeFriendsSubTab === subTab.key }"
        @click="onFriendsSubTabClick(subTab)"
      >
        {{ subTab.label }}
      </div>
    </div>

    <!-- 二级标签栏 - 已完全去掉 -->
    <div v-if="false" class="sub-tabs">
      <div
        v-for="tab in subTabs"
        :key="tab.key"
        class="sub-tab"
        :class="{ 
          active: activeSubTab === tab.key,
          'city-tab': tab.isCity,
          'city-tag': tab.hasPriority,
          'add-tab': tab.label === '+'
        }"
        @click="onSubTabClick(tab)"
      >
        <template v-if="tab.tag">
          {{ tab.label }}
          <span class="tag">{{ tab.tag }}</span>
        </template>
        <template v-else>
          {{ tab.label }}
        </template>
      </div>
    </div>

    <!-- 找搭子邀请横幅 -->
    <div v-if="isPartnerTab" class="partner-banner">
      <div class="banner-content">
        <div class="banner-icon">🎭</div>
        <div class="banner-text">
          <div class="banner-title">不想落单？快快发起你的搭子邀请</div>
          <div class="banner-subtitle"># 在线找搭子</div>
        </div>
      </div>
      <button class="invite-btn" @click="onInvitePartner">立即发起</button>
    </div>

    <!-- 诚意帖横幅 -->
    <div v-if="isSincereTab" class="sincere-banner">
      <div class="banner-content">
        <div class="banner-icon">
          <img src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=100&h=100&fit=crop" alt="couple" />
        </div>
        <div class="banner-text">
          <div class="banner-title">一个真诚的交友邀请，应该是怎样的</div>
          <div class="banner-subtitle"># 我想交知音，不是谈恋爱</div>
        </div>
      </div>
      <button class="invite-btn" @click="onShareSincere">去分享</button>
    </div>

    <!-- 我关注的人（仅在关注-全部子标签显示） -->
    <div v-if="isFollowingAllTab" class="following-users-section">
      <div class="section-header" @click="goToFollowingList">
        <span class="section-title">我关注的人 <span class="count">{{ followingUsers.length }}</span></span>
        <span class="arrow">›</span>
      </div>
      <div class="following-users-list">
        <div 
          v-for="user in followingUsers" 
          :key="user.id" 
          class="following-user-item"
          @click="goToUserProfile(user.id)"
        >
          <div class="user-avatar-wrapper">
            <img :src="user.avatar" :alt="user.nickname" class="user-avatar">
            <div v-if="user.isOnline" class="online-dot"></div>
          </div>
          <div class="user-info">
            <div class="user-name-row">
              <span class="user-name">{{ user.nickname }}</span>
              <span v-if="user.gender" class="gender-icon">
                <svg v-if="user.gender === 'female'" width="12" height="12" viewBox="0 0 24 24" fill="#ff6b9d">
                  <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-2 4v4h4v-4h-4z"/>
                </svg>
                <svg v-else width="12" height="12" viewBox="0 0 24 24" fill="#4a90d9">
                  <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6-4h2v2h-2v-2z"/>
                </svg>
              </span>
            </div>
            <div v-if="user.tag" class="user-tag">{{ user.tag }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 家园话题模块（仅在热门-全部显示） -->
    <VillageTopics 
      v-if="isHotAllTab" 
      :topic-pages="topicPages"
      @view-all="viewAllTopics"
      @topic-click="goToTopic"
    />

    <!-- 立业内容区域 -->
    <div v-if="activeTopTab === 'career'" class="career-content">
      <!-- 择业内容 -->
      <div v-if="activeCareerSubTab === 'choice'" class="choice-content">
        <!-- 菜单栏 -->
        <div class="menu-container">
          <div class="menu-scroll">
            <div
              v-for="item in careerMenuItems"
              :key="item.key"
              class="menu-item"
              :class="{ active: activeCareerCategory === item.key }"
              @click="activeCareerCategory = item.key"
            >
              {{ item.label }}
            </div>
          </div>
        </div>
        
        <!-- 精华帖 - 横向滑动 -->
        <div class="posts-scroll">
          <div v-for="post in careerPosts.filter(post => post.isEssence)" :key="post.id" class="post-card" @click="goToCareerPostDetail(post)">
            <div class="post-header">
              <img :src="post.avatar" class="post-avatar-img" />
              <div class="post-user-info">
                <div class="post-author">{{ post.username }}</div>
                <div class="post-meta">{{ post.userTitle }}</div>
              </div>
              <span v-if="post.isEssence" class="essence-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                精华
              </span>
            </div>
            <div class="post-title">{{ post.title }}</div>
            <div class="post-content">
              <span v-if="!post.isExpanded">{{ post.content.substring(0, 100) }}...</span>
              <span v-else>{{ post.content }}</span>
            </div>
            <div class="post-actions">
              <button class="msg-btn" @click.stop="onSendCareerMessage(post)">
                <span class="yo-icon-small">yo</span>
                私信
              </button>
              <div class="post-stats">
                <span class="stat-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  {{ post.comments || 0 }}
                </span>
                <span class="stat-item">
                  <div class="circle-icon small">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                  </div>
                  {{ post.likes || 0 }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 普通帖 - 上下滑动列表 -->
        <div class="posts-list-normal">
          <div v-for="post in careerPosts.filter(post => !post.isEssence)" :key="post.id" class="post-card-normal" @click="goToCareerPostDetail(post)">
            <div class="post-header">
              <img :src="post.avatar" class="post-avatar-img" />
              <div class="post-user-info">
                <div class="post-author">{{ post.username }}</div>
                <div class="post-meta">{{ post.userTitle }}</div>
              </div>
            </div>
            <div class="post-title">{{ post.title }}</div>
            <div class="post-content">
              <span v-if="!post.isExpanded">{{ post.content.substring(0, 100) }}...</span>
              <span v-else>{{ post.content }}</span>
            </div>
            <div class="post-actions">
              <button class="msg-btn" @click.stop="onSendCareerMessage(post)">
                <span class="yo-icon-small">yo</span>
                私信
              </button>
              <div class="post-stats">
                <span class="stat-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  {{ post.comments || 0 }}
                </span>
                <span class="stat-item">
                  <div class="circle-icon small">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                  </div>
                  {{ post.likes || 0 }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 兼职内容 -->
      <div v-else-if="activeCareerSubTab === 'part-time'" class="part-time-content">
        <div class="assessments-container">
          <div class="cards-list">
            <!-- 事业有成测评按钮 - 绿色卡片样式 -->
            <div class="achievement-btn" @click="startAchievementTest">
              <div class="btn-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <div class="btn-content">
                <div class="btn-title">事业有成测评</div>
                <div class="btn-desc">综合评估你的事业成就指数与发展潜力</div>
              </div>
              <div class="btn-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </div>
            </div>

            <!-- 其他测评卡片 -->
            <div
              v-for="item in otherAssessments"
              :key="item.id"
              class="assessment-card"
              :style="{ borderLeftColor: item.color }"
              @click="viewAssessment(item)"
            >
              <div class="card-content">
                <div class="card-title">{{ item.name }}</div>
                <div class="card-desc">{{ item.description }}</div>
                <div class="card-meta">
                  <span class="card-time">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    {{ item.time }}
                  </span>
                </div>
              </div>
              <div class="card-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 高考志愿内容 -->
      <div v-else-if="activeCareerSubTab === 'college-entrance'" class="college-content choice-content">
        <!-- 精华帖 - 横向滑动 -->
        <div class="posts-scroll">
          <div v-for="post in collegePosts.filter(p => p.isEssence)" :key="post.id" class="post-card" @click="goToCollegePostDetail(post)">
            <div class="post-header">
              <img :src="post.avatar" class="post-avatar-img" />
              <div class="post-user-info">
                <div class="post-author">{{ post.author }}</div>
                <div class="post-meta">{{ post.identity }}</div>
              </div>
              <span class="essence-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                精华
              </span>
            </div>
            <div class="post-title">{{ post.title }}</div>
            <div class="post-content">{{ post.content.substring(0, 100) }}...</div>
            <div class="post-actions">
              <button class="msg-btn" @click.stop="onSendCollegeMessage(post)">
                <span class="yo-icon-small">yo</span>
                私信
              </button>
              <div class="post-stats">
                <span class="stat-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  {{ post.comments || 0 }}
                </span>
                <span class="stat-item">
                  <div class="circle-icon small">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                  </div>
                  {{ post.likes || 0 }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 普通帖 - 上下滑动列表 -->
        <div class="posts-list-normal">
          <div v-for="post in collegePosts.filter(p => !p.isEssence)" :key="post.id" class="post-card-normal" @click="goToCollegePostDetail(post)">
            <div class="post-header">
              <img :src="post.avatar" class="post-avatar-img" />
              <div class="post-user-info">
                <div class="post-author">{{ post.author }}</div>
                <div class="post-meta">{{ post.identity }}</div>
              </div>
            </div>
            <div class="post-title">{{ post.title }}</div>
            <div class="post-content">{{ post.content.substring(0, 100) }}...</div>
            <div class="post-actions">
              <button class="msg-btn" @click.stop="onSendCollegeMessage(post)">
                <span class="yo-icon-small">yo</span>
                私信
              </button>
              <div class="post-stats">
                <span class="stat-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  {{ post.comments || 0 }}
                </span>
                <span class="stat-item">
                  <div class="circle-icon small">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                  </div>
                  {{ post.likes || 0 }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 知音内容区域 -->
    <div v-else-if="activeTopTab === 'friends'" class="friends-content">
      <!-- 觅知音 -->
      <div v-if="activeFriendsSubTab === 'mizhiyin'" class="mizhiyin-section">
        <!-- 高山流水测评按钮 -->
        <div class="gaoshanliushui-banner" @click="router.push('/assessment?from=mizhiyin')">
          <div class="banner-icon">🌊</div>
          <div class="banner-content">
            <div class="banner-title">高山流水测评</div>
            <div class="banner-desc">寻找你的知音好友</div>
          </div>
          <svg class="banner-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </div>
        <div class="mizhiyin-header">
          <div class="mizhiyin-subtitle">发现志同道合的知音，即刻交流</div>
        </div>
        <div class="mizhiyin-grid">
          <div
            v-for="photo in photos"
            :key="photo.id"
            class="mizhiyin-card"
            @click="goToUserProfile(photo.userId)"
          >
            <img :src="photo.url" :alt="photo.title" class="mizhiyin-img" />
            <div class="mizhiyin-overlay"></div>
            <div class="mizhiyin-top-tag">{{ photo.topTag || '感情观相合，超有缘' }}</div>
            <div class="mizhiyin-bottom-info">
              <div class="bottom-line1">{{ photo.bottomLine1 || photo.author }}</div>
              <div class="bottom-line2">{{ photo.bottomLine2 || photo.title }}</div>
            </div>
            <div class="mizhiyin-heart-btn" @click.stop="openCoinRechargeModal">
              <svg width="22" height="22" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="32" y1="50" x2="32" y2="64" stroke="#a259e8" stroke-width="3" stroke-linecap="round"/>
                <path d="M32 48 Q22 44 20 36 Q28 38 32 48Z" fill="#c084fc"/>
                <path d="M32 46 Q42 42 44 34 Q36 36 32 46Z" fill="#c084fc"/>
                <ellipse cx="22" cy="26" rx="7" ry="13" transform="rotate(-18 22 26)" fill="#c084fc"/>
                <ellipse cx="42" cy="26" rx="7" ry="13" transform="rotate(18 42 26)" fill="#c084fc"/>
                <ellipse cx="25" cy="23" rx="6.5" ry="13" transform="rotate(-8 25 23)" fill="#a855f7"/>
                <ellipse cx="39" cy="23" rx="6.5" ry="13" transform="rotate(8 39 23)" fill="#a855f7"/>
                <ellipse cx="32" cy="20" rx="7" ry="15" fill="#9333ea"/>
                <ellipse cx="32" cy="14" rx="3.5" ry="4" fill="#e9d5ff"/>
              </svg>
            </div>
          </div>
        </div>
        <CoinRechargeModal
          v-model="showCoinRechargeModal"
          :consume="100"
          :balance="34"
          tip-text="找到志同道合的兄弟，一起打球、开黑、聊人生"
          :user-avatar="photos[0]?.url"
          :packages="coinPackages"
          @confirm="onRechargeConfirm"
        />
      </div>

      <!-- 悦目 -->
      <div v-else-if="activeFriendsSubTab === 'yueyu'" class="yueyu-section">
        <div class="posts-list">
          <div
            v-for="post in yueyuPosts"
            :key="post.id"
            class="post-item"
          >
            <div class="post-header">
              <img
                :src="post.avatar || `https://ui-avatars.com/api/?name=${post.avatarText}&background=${post.avatarColor.replace('#', '')}&color=fff`"
                class="user-avatar"
                :alt="post.author"
                @click="goToUserProfile(post.userId)"
              />
              <div class="user-info">
                <div class="user-name-row">
                  <span class="user-name">{{ post.author }}</span>
                  <span v-if="post.gender" class="gender-icon">
                    <svg v-if="post.gender === 'female'" width="14" height="14" viewBox="0 0 24 24" fill="#ff6b9d">
                      <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-2 4v4h4v-4h-4z"/>
                    </svg>
                    <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="#4a90d9">
                      <path d="M12 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6-4h2v2h-2v-2z"/>
                    </svg>
                  </span>
                </div>
                <div v-if="post.age || post.city" class="user-meta">
                  <span v-if="post.age">{{ post.age }}岁</span>
                  <span v-if="post.age && post.city"> · </span>
                  <span v-if="post.city">{{ post.city }}</span>
                </div>
                <div class="user-tags">
                  <span v-if="post.occupation" class="tag">{{ post.occupation }}</span>
                  <span v-if="post.school" class="tag">{{ post.school }}</span>
                </div>
              </div>
              <div class="header-actions">
                <button v-if="!post.isFollowing" class="follow-btn" @click="onFollowYueyu(post)">关注</button>
                <button class="more-btn" @click="onMoreYueyu(post)">⋮</button>
              </div>
            </div>
            <div class="post-content-area" @click="goToPostDetail(post)">
              <div class="post-title">{{ post.title }}</div>
              <p class="content-text line-clamp-2">{{ post.content }}</p>
            </div>
            <div class="post-actions">
              <div class="action-left">
                <button class="yo-message-btn" @click="openWhisperModalYueyu(post)">
                  <span class="yo-icon">yo</span>
                  <span class="message-text">私信</span>
                </button>
              </div>
              <div class="action-right">
                <button class="action-btn comment-circle-btn" @click="goToPostDetail(post)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  <span class="action-count">{{ post.comments }}</span>
                </button>
                <button class="action-btn like-circle-btn" :class="{ liked: post.liked }" @click="onToggleLikeYueyu(post)">
                  <div class="circle-icon small">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                  </div>
                  <span class="action-count">{{ post.likes }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <button class="publish-btn-fixed" @click="goToPublishYueyu">
          <span class="plus-icon">+</span>
        </button>
        <WhisperModal
          v-model:visible="showYueyuWhisperModal"
          :user="yueyuSelectedUser"
          :remaining-count="1"
        />
      </div>

      <!-- 诚意贴 -->
      <div v-else-if="activeFriendsSubTab === 'chengyi'" class="chengyi-section">
        <div class="moments-list-friends">
          <MomentCard
            v-for="(moment, index) in chengyiMoments"
            :key="index"
            :moment="moment"
            @user-click="goToUserProfile"
            @follow="toggleChengyiFollowFn"
            @more="onChengyiMore"
            @like="onChengyiLike"
            @comment="onChengyiComment"
            @yo="onChengyiYo"
            @message="onChengyiMessage"
            @preview-image="previewChengyiImage"
            @topic-click="onChengyiTopicClick"
            @activity="onChengyiActivity"
            @post-same="onChengyiPostSame"
          />
        </div>
        <button class="publish-btn-friends" @click="onChengyiPublish">
          <span class="plus-icon">+</span>
        </button>
        <MoreModal
          :visible="showChengyiMoreModal"
          :moment="selectedChengyiMoment"
          @close="closeChengyiMoreModal"
          @share="onChengyiShare"
          @follow="onChengyiFollowFromModal"
          @hide="onChengyiHideMoment"
          @report="onChengyiReport"
        />
        <WhisperModal
          v-model:visible="showChengyiYoModal"
          :user="currentChengyiYoUser"
          :remaining-count="remainingChengyiYoCount"
          @send="submitChengyiYo"
        />
        <PublishModal
          :visible="showChengyiPublishModal"
          @close="closeChengyiPublishModal"
          @submit="submitChengyiPublish"
          @remove-image="removeChengyiPublishImage"
          @select-topic="toggleChengyiPublishTopic"
        />
      </div>
    </div>

    <!-- 动态列表 - 成家等标签 -->
    <div v-else class="moments-list">
      <MomentCard
        v-for="(moment, index) in moments"
        :key="index"
        :moment="moment"
        :show-expand="activeSubTab !== 'marriageTheory'"
        @user-click="onUserAvatarClick"
        @follow="onToggleFollow"
        @more="onMore"
        @like="onToggleLike"
        @comment="onComment"
        @yo="onYo"
        @message="onMessageUser"
        @preview-image="previewImage"
        @topic-click="onTopicClick"
        @activity="onActivity"
        @post-same="onPostSame"
      />
    </div>

    <!-- 发布按钮 -->
    <button v-if="activeTopTab !== 'friends'" class="publish-btn" @click="onPublish">
      <span class="plus-icon">+</span>
    </button>

    <!-- 发布弹窗 -->
    <PublishModal
      :visible="showPublishModal"
      @close="showPublishModal = false"
      @publish-success="onPublishSuccess"
    />

    <!-- 私信弹窗（WhisperModal） -->
    <WhisperModal
      v-model:visible="showWhisperModal"
      :user="selectedUser"
      :remaining-count="remainingWhisperCount"
      placeholder="发条消息给TA吧～"
      @send="onWhisperSend"
    />

    <!-- 解锁匿名身份弹窗 -->
    <div v-if="showUnlockModal" class="unlock-modal-overlay" @click="showUnlockModal = false">
      <div class="unlock-modal" @click.stop>
        <div class="unlock-header">
          <img :src="unlockAvatar" class="unlock-avatar" alt="avatar" />
        </div>
        <div class="unlock-title">解锁匿名身份</div>
        <div class="unlock-input-wrapper">
          <textarea 
            v-model="unlockReason"
            class="unlock-textarea" 
            placeholder="申请理由..."
            rows="3"
          ></textarea>
        </div>
        <div class="unlock-btn" @click="onUnlockConfirm">申请解锁身份30成家币</div>
        <div class="unlock-refund">如果对方未同意，成家币会全额返还</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MomentCard from '@/components/MomentCard.vue'
import VillageTopics from '@/components/VillageTopics.vue'
import PublishModal from '@/components/PublishModal.vue'

import WhisperModal from '@/components/WhisperModal.vue'
import { topicPages } from '@/data/community'
import { useUserProfile } from '@/composables/useUserProfile'
import {
  globalData,
  initData,
  fetchMoments,
  toggleMomentLike,
  toggleFollow,
  publishMoment,
  togglePostLike,
  fetchChengyiPosts,
  toggleChengyiLike,
  toggleChengyiFollow,
  type Moment,
  type Post,
  type ChengyiPost,
} from '@/services/dataService'
import { useUserDetail } from '@/services/userService'
import { collegePosts as initialCollegePosts, type CollegePost } from '@/data/college-entrance'
import { menuCardsData } from '@/data/career-choice'
import { photosData } from '@/data/recommend'
import type { Photo } from '@/types'
import CoinRechargeModal from '@/components/CoinRechargeModal.vue'
import MoreModal from '@/components/MoreModal.vue'

const router = useRouter()
const route = useRoute()

// ==================== 状态管理 ====================

// 成家子菜单（只读，防止被意外修改）
const marriageSubTabs = Object.freeze([
  { key: 'following', label: '关注' },
  { key: 'local', label: '同城' },
  { key: 'hot', label: '热门' },
]) as ReadonlyArray<{ key: string; label: string }>

// 其他顶级菜单
const otherTopTabs = [
  { key: 'career', label: '立业' },
  { key: 'friends', label: '知音' },
]

// 成家菜单状态
const activeMarriageSubTab = ref<string | null>(null)

// 立业菜单状态
const activeCareerSubTab = ref<string>('choice')
const activeCareerCategory = ref<string>('freshman')

// 其他菜单状态
const activeTopTab = ref<string | null>(null)

// 立业子菜单（只读，防止被意外修改）
const careerSubTabs = Object.freeze([
  { key: 'choice', label: '择业' },
  { key: 'part-time', label: '职业推荐' },
  { key: 'college-entrance', label: '高考志愿' },
]) as ReadonlyArray<{ key: string; label: string }>

// 择业分类菜单
const careerMenuItems = [
  { key: 'freshman', label: '应届生' },
  { key: 'career', label: '出路' },
  { key: 'state', label: '国企' },
]

// 择业帖子数据
const careerPosts = computed(() => {
  return menuCardsData[activeCareerCategory.value] || []
})

// 高考志愿帖子数据
const collegePosts = ref<CollegePost[]>([])

// 加载高考志愿数据
const loadCollegePosts = () => {
  collegePosts.value = initialCollegePosts.map(post => ({
    ...post,
    isEssence: post.isEssence !== undefined ? post.isEssence : [1, 2].includes(post.id)
  }))
}

// 择业帖子展开/收起
const toggleCareerPostExpand = (post: any) => {
  post.isExpanded = !post.isExpanded
}

// 择业帖子详情跳转
const goToCareerPostDetail = (post: any) => {
  router.push(`/post/${post.id}?from=career&careerSubTab=${activeCareerSubTab.value}`)
}

// 择业帖子点赞
const toggleCareerLike = (post: any) => {
  post.isLiked = !post.isLiked
  post.likes += post.isLiked ? 1 : -1
}

// 格式化点赞数
const formatLikeCount = (count: number): string => {
  return count >= 1000 ? (count / 1000).toFixed(1) + 'k' : count.toString()
}

// 高考志愿帖子详情跳转
const goToCollegePostDetail = (post: CollegePost) => {
  router.push(`/post/${post.id}?from=career&careerSubTab=${activeCareerSubTab.value}`)
}

// 发送高考志愿帖子私信
const onSendCollegeMessage = (post: CollegePost) => {
  selectedUser.value = {
    avatar: post.avatar || '',
    nickname: post.author || '',
    meta: post.identity
  }
  showWhisperModal.value = true
}

// 择业帖子私信
const onSendCareerMessage = (post: any) => {
  selectedUser.value = {
    avatar: post.avatar || '',
    nickname: post.username || '',
    meta: post.userTitle
  }
  showWhisperModal.value = true
}

// ==================== 兼职（测评）相关 ====================
interface Assessment {
  id: string
  name: string
  description: string
  time: string
  color: string
}

// 其他测评列表
const otherAssessments = ref<Assessment[]>([
  {
    id: '2',
    name: '职业推荐',
    description: '探索你的认知功能偏好，发掘潜在职业优势',
    time: '2026-03-26 10:15',
    color: '#8B7AD8'
  },
  {
    id: '3',
    name: '工作价值观测评',
    description: '发现你在工作中最看重的价值因素',
    time: '2026-03-25 16:45',
    color: '#FF9500'
  },
  {
    id: '4',
    name: '职业性格分析报告',
    description: '深入了解你的职业性格特征和行为模式',
    time: '2026-03-24 09:20',
    color: '#5856D6'
  }
])

// 事业有成测评点击
const startAchievementTest = () => {
  router.push('/assessment?from=career')
}

// 查看测评详情
const viewAssessment = (item: Assessment) => {
  if (item.name === '职业推荐') {
    router.push('/jung-report/1')
  }
}

// 成家标签点击处理
const onMarriageTabClick = () => {
  if (activeMarriageSubTab.value === null) {
    activeMarriageSubTab.value = 'following' // 默认选中关注
    activeTopTab.value = 'marriage'
  } else {
    // 如果已经有子菜单激活，点击成家标签再次显示子菜单
    activeTopTab.value = 'marriage'
  }
}

// 成家子菜单点击处理
const onMarriageSubTabClick = (subTab: { key: string; label: string }) => {
  activeMarriageSubTab.value = subTab.key
  activeTopTab.value = 'marriage'
}

// 立业子菜单点击处理
const onCareerSubTabClick = (subTab: { key: string; label: string }) => {
  activeCareerSubTab.value = subTab.key
  activeTopTab.value = 'career'
}

// 知音子菜单（只读）
const friendsSubTabs = Object.freeze([
  { key: 'mizhiyin', label: '觅知音' },
  { key: 'yueyu', label: '悦目' },
  { key: 'chengyi', label: '诚意贴' },
]) as ReadonlyArray<{ key: string; label: string }>

// 知音菜单状态
const activeFriendsSubTab = ref<string>('mizhiyin')

// 知音子菜单点击处理
const onFriendsSubTabClick = (subTab: { key: string; label: string }) => {
  activeFriendsSubTab.value = subTab.key
  activeTopTab.value = 'friends'
}

// 其他顶级标签点击处理
const onTopTabClick = (tabKey: string) => {
  activeTopTab.value = tabKey
  activeMarriageSubTab.value = null
}

// 二级标签点击处理
const onSubTabClick = (tab: { key: string; label: string; isCity?: boolean }) => {
  activeSubTab.value = tab.key
}

// 二级标签（根据顶部标签切换）- 已完全去掉所有子菜单
const subTabsConfig: Record<string, Array<{ key: string; label: string; isCity?: boolean; hasPriority?: boolean }>> = {
  marriage: [],
  career: [],
  friends: [],
  following: [],
  local: [],
  hot: [],
}
const subTabs = computed(() => subTabsConfig[activeTopTab.value || activeMarriageSubTab || ''] || [])
const activeSubTab = ref('all')

// 初始化数据
onMounted(() => {
  initData()
  loadCollegePosts() // 加载高考志愿数据
  
  // 检查路由参数，设置选中的标签
  const query = route.query
  if (query.topTab && typeof query.topTab === 'string') {
    activeTopTab.value = query.topTab
  }
  if (query.subTab && typeof query.subTab === 'string') {
    activeSubTab.value = query.subTab
  }
  if (query.careerSubTab && typeof query.careerSubTab === 'string') {
    activeCareerSubTab.value = query.careerSubTab
  }
  if (query.activeFriendsSubTab && typeof query.activeFriendsSubTab === 'string') {
    activeFriendsSubTab.value = query.activeFriendsSubTab
  }
})

// 根据当前选中的标签返回对应的动态列表（从全局数据获取）- 已简化，无二级标签
const moments = computed(() => {
  // 如果是成家子菜单
  if (activeMarriageSubTab.value) {
    if (activeMarriageSubTab.value === 'local') {
      return globalData.allMoments
    }

    if (activeMarriageSubTab.value === 'hot') {
      return [...globalData.alumniMoments, ...globalData.peerMoments, ...globalData.marriageTheoryMoments]
    }

    if (activeMarriageSubTab.value === 'following') {
      return [...globalData.followingListMoments, ...globalData.likeMoments]
    }
  }

  // 如果是其他顶级菜单
  if (activeTopTab.value) {
    if (activeTopTab.value === 'marriage') {
      // 成家菜单：显示与婚姻相关的内容
      return globalData.allMoments.filter(moment => 
        moment.topic?.name?.includes('婚姻') || 
        moment.content?.includes('婚姻') || 
        moment.tag?.includes('婚姻') ||
        moment.topic?.name?.includes('恋爱') || 
        moment.content?.includes('恋爱') || 
        moment.tag?.includes('恋爱')
      )
    }

    if (activeTopTab.value === 'career') {
      // 立业菜单：显示与职业相关的内容
      return globalData.allMoments.filter(moment => 
        moment.topic?.name?.includes('职业') || 
        moment.content?.includes('职业') || 
        moment.tag?.includes('职业') ||
        moment.topic?.name?.includes('工作') || 
        moment.content?.includes('工作') || 
        moment.tag?.includes('工作')
      )
    }

    if (activeTopTab.value === 'friends') {
      // 知音菜单：显示与社交相关的内容
      return globalData.allMoments.filter(moment => 
        moment.topic?.name?.includes('朋友') || 
        moment.topic?.name?.includes('知音') || 
        moment.content?.includes('朋友') || 
        moment.content?.includes('知音') || 
        moment.tag?.includes('朋友') ||
        moment.tag?.includes('知音') ||
        moment.topic?.name?.includes('社交') || 
        moment.content?.includes('社交') || 
        moment.tag?.includes('社交')
      )
    }
  }

  return globalData.allMoments
})

// 计算属性
const isPartnerTab = computed(() => activeTopTab.value === 'local' && activeSubTab.value === 'partner')
const isSincereTab = computed(() => activeTopTab.value === 'local' && activeSubTab.value === 'sincere')
const isHotAllTab = computed(() => activeMarriageSubTab.value === 'hot')
const isFollowingTab = computed(() => activeMarriageSubTab.value === 'following')
const isFollowingSubTab = computed(() => activeMarriageSubTab.value === 'following' && activeSubTab.value === 'following')
const isFollowingAllTab = computed(() => activeMarriageSubTab.value === 'following')
const isFollowingOrAllTab = computed(() => activeMarriageSubTab.value === 'following')

// 我关注的人数据（使用 Vue Query 获取真实用户信息）
const followingUserIds = [1, 2] // 关注的用户ID

// 使用 Vue Query 获取关注用户的资料
const followingUser1 = useUserProfile(1)
const followingUser2 = useUserProfile(2)

// 转换为列表格式
const followingUsers = computed(() => {
  const users: Array<{
    id: number
    avatar: string
    nickname: string
    gender?: 'male' | 'female'
    tag: string
    isOnline: boolean
  }> = []

  if (followingUser1.user.value) {
    const user = followingUser1.user.value
    users.push({
      id: user.id,
      avatar: user.avatar,
      nickname: user.nickname,
      gender: user.gender,
      tag: user.school,
      isOnline: true,
    })
  }

  if (followingUser2.user.value) {
    const user = followingUser2.user.value
    users.push({
      id: user.id,
      avatar: user.avatar,
      nickname: user.nickname,
      gender: user.gender,
      tag: user.school,
      isOnline: false,
    })
  }

  return users
})

const goToFollowingList = () => {
  router.push('/community/following')
}

// 弹窗状态
const showMoreModal = ref(false)
// ==================== 事件处理 ====================

const showToast = (msg: string) => {
  console.log('Toast:', msg)
}

const onMessage = () => router.push('/notifications')

const goToUserProfile = (userId: number) => {
  // 社区页面进入的用户主页显示"悄悄话"按钮
  // 清除可能冲突的 sessionStorage 数据，确保从 API 加载正确的用户数据
  sessionStorage.removeItem(`match_user_${userId}`)
  router.push(`/user/${userId}?source=community`)
}

// 处理头像点击
const onUserAvatarClick = (userId: number) => {
  goToUserProfile(userId)
}

const onToggleFollow = async (moment: Moment) => {
  const wasFollowing = moment.isFollowing
  await toggleFollow(moment.userId)
  showToast(!wasFollowing ? '关注成功' : '已取消关注')
}

const onMore = (moment: Moment) => {
  router.push(`/community/more?momentId=${moment.userId}`)
}

const onYo = (moment: Moment) => {
  router.push(`/community/yo?userId=${moment.userId}`)
}

const onMessageUser = (moment: Moment) => {
  // 打开私信弹窗而不是跳转路由
  openWhisperModal(moment)
}

const onComment = (moment: Moment) => {
  router.push(`/post/${moment.id}`)
}

const onToggleLike = async (moment: Moment) => {
  const wasLiked = moment.isLiked
  await toggleMomentLike(moment.userId, activeSubTab.value)
  showToast(!wasLiked ? '点赞成功' : '取消点赞')
}

const previewImage = (images: string[], index: number) => {
  showToast(`预览图片 ${index + 1}/${images.length}`)
}

const onTopicClick = (topic: { name: string } | number) => {
  if (typeof topic === 'number') {
    router.push(`/topic/${topic}`)
  } else {
    // 根据话题名称跳转到对应的话题详情页
    const topicRouteMap: Record<string, string> = {
      '分享三观': '/share-values',
      'share-values': '/share-values',
    }
    if (topicRouteMap[topic.name]) {
      router.push(topicRouteMap[topic.name])
    } else {
      showToast(`查看话题: ${topic.name}`)
    }
  }
}

const onActivity = (activity: { name: string }) => {
  showToast(`查看活动: ${activity.name}`)
}

const onPostSame = () => {
  showToast('发布同款')
}

const onInvitePartner = () => {
  showToast('发起搭子邀请')
}

const onShareSincere = () => {
  // 跳转到微信分享页面
  router.push('/wechat-share')
}

const viewAllTopics = () => {
  router.push('/topics')
}

const goToTopic = (topicId: number) => {
  router.push(`/topic/${topicId}`)
}

// ==================== 发布相关 ====================

const showPublishModal = ref(false)

// ==================== 私信弹窗相关 ====================
const showWhisperModal = ref(false)
const remainingWhisperCount = ref(1)
const selectedUser = ref<{ avatar: string; nickname: string; age?: number; height?: string; meta?: string } | null>(null)

// ==================== 解锁匿名身份弹窗 ====================
const showUnlockModal = ref(false)
const unlockAvatar = ref('')
const unlockNickname = ref('')
const unlockReason = ref('')

// 打开解锁弹窗
const openUnlockModal = (avatar: string, nickname: string) => {
  unlockAvatar.value = avatar
  unlockNickname.value = nickname
  unlockReason.value = ''
  showUnlockModal.value = true
}

// 确认解锁
const onUnlockConfirm = () => {
  if (!unlockReason.value.trim()) {
    showToast('请填写申请理由')
    return
  }
  showUnlockModal.value = false
  showToast('申请已发送，等待对方同意')
}

// 打开私信弹窗
const openWhisperModal = (moment: Moment) => {
  selectedUser.value = {
    avatar: moment.userAvatar || '',
    nickname: moment.userName || '',
    meta: moment.userMeta
  }
  showWhisperModal.value = true
}

// 发送私信
const onWhisperSend = (content: string) => {
  showToast(`私信已发送: ${content}`)
  showWhisperModal.value = false
  remainingWhisperCount.value--
}

const onPublish = () => {
  router.push('/publish')
}

const onPublishSuccess = () => {
  showPublishModal.value = false
}

// ==================== 知音 - 觅知音 ====================
const photos = ref<Photo[]>([...photosData])

const showCoinRechargeModal = ref(false)
const coinPackages = [
  { id: 1, coin: 500, price: 52, tag: '低价特惠' },
  { id: 2, coin: 1000, price: 99, tag: '脱单首选', gift: 10 },
  { id: 3, coin: 3000, price: 268, tag: '最多人选', discount: '8.9折', hot: true },
]
const openCoinRechargeModal = () => { showCoinRechargeModal.value = true }
const onRechargeConfirm = (packageId: number) => {
  const pkg = coinPackages.find(p => p.id === packageId)
  if (pkg) { showToast(`成功充值 ${pkg.coin} 成家币`) }
}

// ==================== 知音 - 悦目 ====================
const yueyuUserDetailMap = ref<Map<number, any>>(new Map())

const yueyuPosts = computed(() => {
  const postList = globalData.posts
  return postList.map(post => {
    const userDetail = yueyuUserDetailMap.value.get(post.userId)
    if (userDetail) {
      return { ...post, gender: userDetail.gender, age: userDetail.age, city: userDetail.city, occupation: userDetail.occupation, school: userDetail.school }
    }
    return post
  })
})

const showYueyuWhisperModal = ref(false)
const yueyuSelectedUser = ref({ avatar: '', nickname: '', meta: '' })

const onToggleLikeYueyu = async (post: Post) => { await togglePostLike(post.id) }
const onFollowYueyu = (post: Post) => { post.isFollowing = true }
const onMoreYueyu = (post: Post) => { console.log('More options for post:', post.id) }
const goToPostDetail = (post: Post) => { router.push(`/post/${post.id}`) }
const openWhisperModalYueyu = (post: Post) => {
  const meta = []
  if (post.age) meta.push(`${post.age}岁`)
  if (post.city) meta.push(post.city)
  if (post.occupation) meta.push(post.occupation)
  if (post.school) meta.push(post.school)
  yueyuSelectedUser.value = {
    avatar: post.avatar || `https://ui-avatars.com/api/?name=${post.avatarText}&background=${post.avatarColor.replace('#', '')}&color=fff`,
    nickname: post.author,
    meta: meta.join(' · '),
  }
  showYueyuWhisperModal.value = true
}
const goToPublishYueyu = () => { router.push('/publish') }

// ==================== 知音 - 诚意贴 ====================
const chengyiMoments = computed(() => globalData.chengyiPosts)

const showChengyiMoreModal = ref(false)
const selectedChengyiMoment = ref<ChengyiPost | null>(null)
const showChengyiYoModal = ref(false)
const currentChengyiYoUser = ref<{ avatar: string; nickname: string; meta?: string } | null>(null)
const remainingChengyiYoCount = ref(1)
const showChengyiPublishModal = ref(false)

const toggleChengyiFollowFn = async (moment: ChengyiPost) => {
  const wasFollowing = moment.isFollowing
  await toggleChengyiFollow(moment.userId)
  showToast(!wasFollowing ? '关注成功' : '已取消关注')
}
const onChengyiMore = (moment: ChengyiPost) => { selectedChengyiMoment.value = moment; showChengyiMoreModal.value = true }
const closeChengyiMoreModal = () => { showChengyiMoreModal.value = false; selectedChengyiMoment.value = null }
const onChengyiShare = () => { showToast('分享动态'); closeChengyiMoreModal() }
const onChengyiFollowFromModal = async () => {
  if (selectedChengyiMoment.value) {
    const wasFollowing = selectedChengyiMoment.value.isFollowing
    await toggleChengyiFollow(selectedChengyiMoment.value.userId)
    showToast(!wasFollowing ? '关注成功' : '已取消关注')
  }
  closeChengyiMoreModal()
}
const onChengyiHideMoment = () => { showToast('已屏蔽该用户动态'); closeChengyiMoreModal() }
const onChengyiReport = () => { showToast('举报已提交'); closeChengyiMoreModal() }
const onChengyiYo = (moment: ChengyiPost) => {
  currentChengyiYoUser.value = { avatar: moment.avatar, nickname: moment.nickname, meta: moment.meta }
  showChengyiYoModal.value = true
}
const submitChengyiYo = (text: string) => {
  showToast(`已向 ${currentChengyiYoUser.value?.nickname} 发送: ${text}`)
  showChengyiYoModal.value = false
  currentChengyiYoUser.value = null
  remainingChengyiYoCount.value--
}
const onChengyiMessage = (moment: any) => {
  currentChengyiYoUser.value = { avatar: moment.avatar, nickname: moment.nickname, meta: moment.meta }
  showChengyiYoModal.value = true
}
const onChengyiComment = (moment: any) => { router.push(`/post/${moment.id}`) }
const onChengyiLike = async (moment: ChengyiPost) => {
  const wasLiked = moment.isLiked
  await toggleChengyiLike(moment.id)
  showToast(!wasLiked ? '点赞成功' : '取消点赞')
}
const previewChengyiImage = (images: string[], index: number) => { showToast(`预览图片 ${index + 1}/${images.length}`) }
const onChengyiTopicClick = (topic: { name: string } | number) => {
  if (typeof topic === 'number') { router.push(`/topic/${topic}`) } else { showToast(`查看话题: ${topic.name}`) }
}
const onChengyiActivity = (activity: { name: string }) => { showToast(`查看活动: ${activity.name}`) }
const onChengyiPostSame = () => { showToast('发布同款') }
const onChengyiPublish = () => { router.push('/publish') }
const closeChengyiPublishModal = () => { showChengyiPublishModal.value = false }
const toggleChengyiPublishTopic = (topic: string) => { console.log('Selected topic:', topic) }
const removeChengyiPublishImage = (index: number) => { console.log('Remove image:', index) }
const submitChengyiPublish = (data: { content: string; images: string[]; topic: string }) => {
  const newPost: ChengyiPost = {
    id: Date.now(), userId: Date.now(), name: globalData.currentUser.nickname,
    avatar: globalData.currentUser.avatar, gender: 'male', isFollowing: false,
    meta: '刚刚发布', content: data.content, images: data.images,
    comments: 0, likes: 0, isLiked: false, isExpanded: false,
    activeStatus: '刚刚发布', topic: data.topic ? { name: data.topic } : undefined,
  }
  globalData.chengyiPosts.unshift(newPost)
  showChengyiPublishModal.value = false
  showToast('发布成功')
}

// ==================== 点击页面其他地方关闭下拉菜单 ====================
const handlePageClick = () => {
  // 由于已经去掉了下拉菜单，这个函数现在为空
}
</script>

<style scoped>
.community-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

/* 顶部导航 */
.top-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 12px 16px;
  position: relative;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.nav-tab {
  font-size: 16px;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s;
  position: relative;
  padding: 8px 0;
}

.nav-tab.active {
  color: #333;
  font-weight: 700;
  font-size: 18px;
}



.marriage-tab {
  position: relative;
}

/* 成家子菜单样式 - 横向展示在下方 */
.marriage-sub-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.marriage-sub-nav .sub-tab {
  font-size: 16px;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s;
  position: relative;
  padding: 8px 0;
  background: white !important;
  border: none !important;
  border-radius: 0 !important;
  flex-shrink: 0 !important;
  white-space: nowrap !important;
}

.marriage-sub-nav .sub-tab.active {
  color: #333;
  font-weight: 700;
  font-size: 18px;
}

/* 立业子菜单样式 - 横向展示在下方 */
.career-sub-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.career-sub-nav .sub-tab {
  font-size: 16px;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s;
  position: relative;
  padding: 8px 0;
  background: white !important;
  border: none !important;
  border-radius: 0 !important;
  flex-shrink: 0 !important;
  white-space: nowrap !important;
}

.career-sub-nav .sub-tab.active {
  color: #333;
  font-weight: 700;
  font-size: 18px;
}

/* 立业内容区域 */
.career-content {
  min-height: 50vh;
}

/* 择业内容样式 */
.choice-content {
  padding: 16px;
}

/* 择业菜单栏 */
.choice-content .menu-container {
  padding: 12px 0;
  background: white;
  border-radius: 12px;
  margin-bottom: 16px;
  overflow-x: auto;
  scrollbar-width: none;
}

.choice-content .menu-container::-webkit-scrollbar {
  display: none;
}

.choice-content .menu-scroll {
  display: flex;
  gap: 8px;
  padding: 0 4px;
}

.choice-content .menu-item {
  padding: 8px 16px;
  background: #f5f5f5;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  flex-shrink: 0;
}

.choice-content .menu-item.active {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  font-weight: 500;
}

/* 择业帖子列表 - 横向滑动 */
.choice-content .posts-scroll {
  display: flex;
  flex-direction: row;
  gap: 12px;
  overflow-x: auto;
  padding: 4px 16px 16px;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.choice-content .posts-scroll::-webkit-scrollbar {
  display: none;
}

.choice-content .post-card {
  flex: 0 0 82%;
  min-width: 280px;
  max-width: 340px;
  background: white;
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s;
  scroll-snap-align: start;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.choice-content .post-card:active {
  transform: scale(0.98);
}

/* 普通帖 - 上下滑动列表 */
.choice-content .posts-list-normal {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 16px 16px;
}

.choice-content .post-card-normal {
  background: white;
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.choice-content .post-card-normal:active {
  transform: scale(0.98);
}

.choice-content .post-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.choice-content .post-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.choice-content .post-user-info {
  flex: 1;
}

.choice-content .post-author {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 2px;
}

.choice-content .post-meta {
  font-size: 12px;
  color: #999;
}

.choice-content .post-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.choice-content .post-subtitle {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
}

.choice-content .post-avatar-img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.choice-content .essence-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #ff6b6b;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.choice-content .post-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.choice-content .msg-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #576b95;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
}

.choice-content .yo-icon-small {
  font-size: 12px;
  font-weight: 600;
}

.choice-content .post-stats {
  display: flex;
  align-items: center;
  gap: 16px;
}

.choice-content .post-stats .stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #999;
  font-size: 13px;
}

.choice-content .circle-icon.small {
  width: 20px;
  height: 20px;
  border: 1px solid currentColor;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.choice-content .post-content {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 8px;
}

.choice-content .expand-toggle {
  font-size: 13px;
  color: #07c160;
  cursor: pointer;
  margin-bottom: 12px;
}

.choice-content .post-actions {
  display: flex;
  gap: 16px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.choice-content .like-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s;
}

.choice-content .like-btn:hover {
  background: #f5f5f5;
}

.choice-content .like-btn.liked {
  color: #ff4757;
}

.choice-content .like-icon {
  font-size: 16px;
}

/* 兼职内容样式 */
.part-time-content {
  padding: 12px;
}

.part-time-content .assessments-container {
  max-width: 400px;
  margin: 0 auto;
}

.part-time-content .cards-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 事业有成测评按钮 - 绿色卡片样式 */
.part-time-content .achievement-btn {
  display: flex;
  align-items: center;
  background: #10b981;
  border-radius: 12px;
  padding: 16px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.part-time-content .achievement-btn:active {
  opacity: 0.9;
  transform: scale(0.98);
}

.part-time-content .btn-icon {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 14px;
  flex-shrink: 0;
}

.part-time-content .btn-icon svg {
  color: #ffffff;
}

.part-time-content .btn-content {
  flex: 1;
}

.part-time-content .btn-title {
  font-size: 17px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 2px;
}

.part-time-content .btn-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
}

.part-time-content .btn-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.part-time-content .btn-arrow svg {
  color: #ffffff;
}

.part-time-content .assessment-card {
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  border-left: 4px solid;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: all 0.2s ease;
}

.part-time-content .assessment-card:active {
  opacity: 0.9;
  transform: scale(0.98);
}

.part-time-content .card-content {
  flex: 1;
  margin-right: 8px;
}

.part-time-content .card-title {
  font-size: 16px;
  font-weight: 600;
  color: #1d1d1f;
  margin-bottom: 6px;
}

.part-time-content .card-desc {
  font-size: 13px;
  color: #8e8e93;
  line-height: 1.4;
  margin-bottom: 10px;
}

.part-time-content .card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.part-time-content .card-time {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #999;
}

.part-time-content .new-badge {
  padding: 2px 8px;
  background: #FF6B8A;
  color: white;
  font-size: 10px;
  font-weight: 600;
  border-radius: 10px;
}

.part-time-content .card-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 高考志愿内容样式 */
.college-content {
  padding: 0;
}

.college-entrance-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
}

.content-area {
  width: 100%;
}

.featured-post-container {
  margin-bottom: 24px;
}

.featured-post-scroll {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 8px;
}

.featured-post-scroll::-webkit-scrollbar {
  display: none;
}

.featured-post-card {
  flex: 0 0 85%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 20px;
  color: white;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.featured-post-card:hover {
  transform: translateY(-4px);
}

.featured-post-card.card-1 {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.featured-post-card.card-2 {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.featured-post-card.card-3 {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.featured-post-card.card-4 {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.featured-post-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.featured-post-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.featured-post-user {
  flex: 1;
}

.featured-post-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 2px;
}

.featured-post-meta {
  font-size: 13px;
  opacity: 0.9;
}

.featured-post-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 12px;
  line-height: 1.4;
}

.featured-post-content {
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.95;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.featured-post-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.featured-post-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.featured-post-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.yo-icon-small {
  font-size: 12px;
  font-weight: 700;
}

.featured-post-stats {
  display: flex;
  gap: 16px;
}

.stat-item {
  font-size: 13px;
  opacity: 0.9;
}


/* 二级标签 */
.sub-tabs {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 12px;
  padding: 12px 16px;
  position: relative;
  background: white;
  border-bottom: 1px solid #f0f0f0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.sub-tabs::-webkit-scrollbar {
  display: none;
}

.sub-tab {
  flex-shrink: 0;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 14px;
  color: #666;
  background: white;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  position: relative;
}

.sub-tab.active {
  color: #fff;
  background: linear-gradient(135deg, #07c160, #10b981);
  border: 1px solid #07c160;
  font-weight: 600;
}

/* 城市标签样式 - 带优先角标 */
.sub-tab.city-tab {
  padding: 10px 24px;
  font-size: 15px;
  font-weight: 500;
  color: #333;
  background: white;
  border: 1px solid #e8e8e8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.sub-tab.city-tag::before {
  content: '优先';
  position: absolute;
  top: -1px;
  right: -1px;
  padding: 2px 8px;
  background: #07c160;
  color: white;
  font-size: 10px;
  border-radius: 0 16px 0 8px;
}

/* 添加标签样式 */
.sub-tab.add-tab {
  padding: 8px 16px;
  font-size: 18px;
  font-weight: 300;
  color: #999;
  background: white;
  border: 1px dashed #d0d0d0;
}

/* 我关注的人区域 */
.following-users-section {
  margin: 12px;
  padding: 16px;
  background: white;
  border-radius: 12px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.section-title .count {
  color: #07c160;
  margin-left: 4px;
}

.section-header .arrow {
  font-size: 18px;
  color: #999;
}

.following-users-list {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.following-user-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  min-width: 64px;
}

.user-avatar-wrapper {
  position: relative;
  width: 56px;
  height: 56px;
}

.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #f0f0f0;
}

.online-dot {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #07c160;
  border-radius: 50%;
  border: 2px solid white;
}

.user-info {
  text-align: center;
}

.user-name-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.user-name {
  font-size: 12px;
  color: #666;
  max-width: 64px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-tag {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.gender-icon {
  display: flex;
  align-items: center;
}

/* 找搭子邀请横幅 */
.partner-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px;
  padding: 16px;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 12px;
}

/* 诚意帖横幅 */
.sincere-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px;
  padding: 16px;
  background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
  border-radius: 12px;
}

.banner-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.banner-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  background: white;
  overflow: hidden;
}

.banner-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.banner-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.banner-subtitle {
  font-size: 13px;
  color: #07c160;
}

.invite-btn {
  padding: 8px 16px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.invite-btn:hover {
  background: #06ad56;
}

/* 动态列表 */
.moments-list {
  padding: 8px;
}

/* 发布按钮 */
.publish-btn {
  position: fixed;
  right: 20px;
  bottom: 90px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #07c160;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(7, 193, 96, 0.4);
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.publish-btn:hover {
  transform: scale(1.05);
}

.plus-icon {
  font-weight: 300;
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease-out;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}

/* 解锁匿名身份弹窗 */
.unlock-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.unlock-modal {
  width: 280px;
  background: #fff;
  border-radius: 16px;
  padding: 32px 24px 24px;
  text-align: center;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.unlock-header {
  margin-bottom: 16px;
}

.unlock-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #f0f0f0;
}

.unlock-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.unlock-input-wrapper {
  margin-bottom: 16px;
}

.unlock-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  color: #333;
  resize: none;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.unlock-textarea::placeholder {
  color: #999;
}

.unlock-textarea:focus {
  border-color: #07c160;
}

.unlock-btn {
  width: 100%;
  padding: 12px 0;
  background: linear-gradient(135deg, #07c160, #10b981);
  color: #fff;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 12px;
  transition: all 0.2s;
}

.unlock-btn:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 12px rgba(7, 193, 96, 0.3);
}

.unlock-refund {
  font-size: 12px;
  color: #999;
  text-align: center;
  line-height: 1.4;
}

/* 知音子菜单样式 - 横向展示在下方 */
.friends-sub-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 12px 16px;
  background: white;
  border-bottom: 1px solid #f0f0f0;
}

.friends-sub-nav .sub-tab {
  font-size: 16px;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.2s;
  position: relative;
  padding: 8px 0;
  background: white !important;
  border: none !important;
  border-radius: 0 !important;
  flex-shrink: 0 !important;
  white-space: nowrap !important;
}

.friends-sub-nav .sub-tab.active {
  color: #333;
  font-weight: 700;
  font-size: 18px;
}

/* 知音内容区域 */
.friends-content {
  min-height: 50vh;
}

/* 觅知音样式 */
.mizhiyin-section { padding: 12px 0; }

.gaoshanliushui-banner {
  display: flex;
  align-items: center;
  margin: 0 16px 16px;
  padding: 14px 16px;
  background: linear-gradient(135deg, #16a34a, #059669);
  border-radius: 14px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}
.gaoshanliushui-banner:active {
  transform: scale(0.98);
}
.gaoshanliushui-banner .banner-icon {
  font-size: 28px;
  margin-right: 12px;
}
.gaoshanliushui-banner .banner-content { flex: 1; }
.gaoshanliushui-banner .banner-title { font-size: 16px; font-weight: 600; color: white; }
.gaoshanliushui-banner .banner-desc { font-size: 12px; color: rgba(255,255,255,0.8); margin-top: 2px; }
.gaoshanliushui-banner .banner-arrow { opacity: 0.8; }

.mizhiyin-header { padding: 0 16px 16px; }
.mizhiyin-subtitle { font-size: 13px; color: #999; margin-top: 4px; }

.mizhiyin-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding: 0 16px;
}

.mizhiyin-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}

.mizhiyin-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.mizhiyin-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6));
}

.mizhiyin-top-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  background: rgba(255,255,255,0.9);
  color: #e8a020;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 10px;
  font-weight: 500;
}

.mizhiyin-bottom-info {
  position: absolute;
  bottom: 40px;
  left: 10px;
  right: 10px;
}
.mizhiyin-bottom-info .bottom-line1 { font-size: 13px; color: white; font-weight: 600; margin-bottom: 2px; }
.mizhiyin-bottom-info .bottom-line2 { font-size: 11px; color: rgba(255,255,255,0.8); }

.mizhiyin-heart-btn {
  position: absolute;
  bottom: 10px;
  right: 10px;
  width: 38px;
  height: 38px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(147, 51, 234, 0.3);
}

/* 悦目样式 */
.yueyu-section {
  padding: 12px 16px;
}

.yueyu-section .posts-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.yueyu-section .post-item {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #f0f0f0;
}

.yueyu-section .post-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.yueyu-section .user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
}

.yueyu-section .user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.yueyu-section .user-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.yueyu-section .user-name {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
}

.yueyu-section .gender-icon {
  display: flex;
  align-items: center;
}

.yueyu-section .user-meta {
  font-size: 13px;
  color: #666;
}

.yueyu-section .user-tags {
  display: flex;
  align-items: center;
  gap: 6px;
}

.yueyu-section .user-tags .tag {
  font-size: 12px;
  color: #999;
  background: #f5f5f5;
  padding: 2px 8px;
  border-radius: 4px;
}

.yueyu-section .header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.yueyu-section .follow-btn {
  padding: 6px 16px;
  border-radius: 16px;
  border: 1px solid #07c160;
  background: white;
  color: #07c160;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.yueyu-section .follow-btn:hover {
  background: #f0fff0;
}

.yueyu-section .more-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  color: #999;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.yueyu-section .post-content-area {
  cursor: pointer;
}

.yueyu-section .post-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
  line-height: 1.4;
}

.yueyu-section .content-text {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
  word-break: break-word;
  margin-bottom: 12px;
}

.yueyu-section .content-text.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
}

.yueyu-section .post-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid #f5f5f5;
}

.yueyu-section .action-left {
  display: flex;
  align-items: center;
}

.yueyu-section .yo-message-btn {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 4px 10px 4px 4px;
  border: none;
  background: transparent;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.yueyu-section .yo-message-btn:hover {
  background: rgba(102, 126, 234, 0.1);
}

.yueyu-section .yo-icon {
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

.yueyu-section .message-text {
  color: #667eea;
  font-size: 12px;
  font-weight: 500;
  padding: 2px 4px;
}

.yueyu-section .action-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.yueyu-section .action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: none;
  background: transparent;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.yueyu-section .comment-circle-btn,
.yueyu-section .like-circle-btn {
  color: #999;
}

.yueyu-section .comment-circle-btn:hover,
.yueyu-section .like-circle-btn:hover {
  background: rgba(153, 153, 153, 0.1);
}

.yueyu-section .action-btn.liked {
  color: #ff6b9d;
}

.yueyu-section .circle-icon {
  width: 24px;
  height: 24px;
  border: 1px solid currentColor;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.yueyu-section .circle-icon svg {
  stroke: currentColor;
}

.yueyu-section .action-count {
  font-size: 12px;
  font-weight: 500;
}

.yueyu-section .action-btn.liked .circle-icon {
  border-color: #ff6b9d;
  background: rgba(255, 107, 157, 0.1);
}

.yueyu-section .action-btn:active .circle-icon {
  transform: scale(0.95);
}

/* 悦目发布按钮 */
.publish-btn-fixed {
  position: fixed;
  right: 20px;
  bottom: 80px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #07c160 0%, #05a050 100%);
  border: none;
  box-shadow: 0 4px 16px rgba(7, 193, 96, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 100;
  transition: all 0.3s ease;
}

.publish-btn-fixed:active {
  transform: scale(0.95);
  box-shadow: 0 2px 8px rgba(7, 193, 96, 0.3);
}

.publish-btn-fixed .plus-icon {
  font-size: 32px;
  color: white;
  font-weight: 300;
  line-height: 1;
}

/* 诚意贴样式 */
.chengyi-section {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

.chengyi-section .moments-list-friends {
  padding: 8px;
}

.chengyi-section .publish-btn-friends {
  position: fixed;
  right: 20px;
  bottom: 90px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #07c160;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(7, 193, 96, 0.4);
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chengyi-section .publish-btn-friends:hover {
  transform: scale(1.05);
}
</style>

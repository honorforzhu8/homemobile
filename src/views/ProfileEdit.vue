<template>
  <div class="profile-edit-view">
    <!-- 顶部导航栏 -->
    <v-app-bar elevation="0" color="white" height="56" class="app-bar">
      <template #prepend>
        <v-btn icon="mdi-chevron-left" variant="text" @click="goBack" />
      </template>

      <template #title>
        <div class="d-flex align-center ga-2">
          <span
            :class="['tab-text', { active: currentTab === 'edit' }]"
            @click="switchTab('edit')"
          >
            编辑
          </span>
          <span class="divider">|</span>
          <span
            :class="['tab-text', { active: currentTab === 'preview' }]"
            @click="switchTab('preview')"
          >
            预览
          </span>
        </div>
      </template>

      <template #append>
        <v-btn
          variant="outlined"
          color="grey"
          size="small"
          rounded
          class="save-btn"
          @click="saveProfile"
        >
          保存
        </v-btn>
      </template>
    </v-app-bar>

    <!-- 编辑内容 -->
    <div v-show="currentTab === 'edit'">
    <!-- 评分区域 -->
    <v-card class="score-card mx-4 mt-4" flat>
      <v-card-item class="pb-2">
        <v-card-title class="text-subtitle-1 font-weight-bold">评分</v-card-title>
      </v-card-item>
      <v-card-text>
        <div class="score-container">
          <div class="score-label">评分</div>
          <div class="score-bar">
            <div class="score-progress" :style="{ width: scoreProgress + '%' }">
              <span class="score-number">{{ scoreProgress }}</span>
            </div>
            <div class="score-remaining"></div>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <!-- 认证提示卡片 -->
    <v-card class="verify-notice-card mx-4 mt-3" flat @click="handleVerifyNoticeClick">
      <div class="verify-notice-content">
        <v-icon color="error" size="28" class="shield-icon">mdi-shield-alert</v-icon>
        <div class="verify-text">
          <div class="verify-title">为了保障你的交友安全，请完成</div>
          <div class="verify-subtitle">多重认证</div>
        </div>
        <v-btn
          color="success"
          rounded="pill"
          size="small"
          class="verify-btn"
          variant="flat"
        >
          立即认证
        </v-btn>
      </div>
    </v-card>

    <!-- 更换背景卡片 -->
    <v-card class="mx-4 mt-4 bg-card" flat>
      <div
        class="bg-card-content"
        :style="backgroundImage
          ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
          : { backgroundImage: 'linear-gradient(135deg, rgba(76, 175, 80, 0.1), rgba(255, 152, 0, 0.1))' }"
      >
        <div class="bg-card-inner">
          <div class="d-flex align-center ga-3">
            <!-- 头像 -->
            <v-avatar size="64" class="avatar-container" @click="changeAvatar">
              <img
                :src="userAvatar"
                alt="用户头像"
              />
              <div class="avatar-overlay">
                <v-icon size="20" color="white">mdi-camera</v-icon>
              </div>
            </v-avatar>

            <!-- 昵称和信息 -->
            <div class="user-info">
              <div class="user-name mb-1">暮雪化风</div>
              <div class="verify-status">
                <span class="text-caption text-error">未认证</span>
              </div>
            </div>
          </div>

          <!-- 更换背景按钮 -->
          <v-btn
            variant="outlined"
            size="small"
            color="grey"
            class="change-bg-btn"
            prepend-icon="mdi-image-outline"
            @click="triggerBgUpload"
          >
            更换背景
          </v-btn>
          <input
            ref="bgFileInput"
            type="file"
            accept="image/*"
            hidden
            @change="handleBgUpload"
          />
        </div>
      </div>
    </v-card>

    <!-- 照片上传 -->
    <v-card class="mx-4 mt-4" flat>
      <v-card-item class="pb-2">
        <v-card-title class="text-subtitle-1 font-weight-bold">照片上传</v-card-title>
      </v-card-item>
      <v-card-text>
        <div class="upload-area">
          <!-- 已上传的照片 -->
          <v-card class="upload-item uploaded" flat @click="handleUploadedPhotoClick">
            <img :src="uploadedPhoto.image!" :alt="uploadedPhoto.label">
            <div class="upload-item-label">{{ uploadedPhoto.label }}</div>
          </v-card>

          <!-- 上传项 -->
          <v-card
            v-for="(item, index) in uploadItems"
            :key="index"
            :class="['upload-item', { uploaded: item.image }]"
            flat
            @click="handleUpload(item)"
          >
            <div v-if="item.image" class="upload-item-content">
              <img :src="item.image" :alt="item.label">
              <div class="upload-item-label">{{ item.label }}</div>
            </div>
            <div v-else class="upload-item-content">
              <v-icon size="32" color="grey-darken-1">mdi-plus</v-icon>
              <span class="upload-item-label">{{ item.label }}</span>
            </div>
          </v-card>
        </div>
      </v-card-text>
    </v-card>

    <!-- 我的标签 -->
    <v-card class="mx-4 mt-4" flat>
      <v-card-item class="pb-2">
        <v-card-title class="text-subtitle-1 font-weight-bold">我的标签</v-card-title>
        <template #append>
          <v-btn
            variant="text"
            size="small"
            color="primary"
            to="/tag-select"
          >
            添加
            <v-icon end size="small">mdi-plus</v-icon>
          </v-btn>
        </template>
      </v-card-item>
      <v-card-text>
        <div class="d-flex flex-wrap gap-2">
          <v-chip
            v-for="tag in myTags"
            :key="tag.name"
            :color="tag.color"
            variant="tonal"
            size="small"
          >
            <v-icon start size="14">{{ tag.icon }}</v-icon>
            {{ tag.name }}
          </v-chip>
        </div>
      </v-card-text>
    </v-card>

    <!-- 四重认证 -->
    <v-card class="mx-4 mt-4" flat>
      <v-card-item class="pb-2">
        <v-card-title class="text-subtitle-1 font-weight-bold">四重认证</v-card-title>
        <template #append>
          <v-btn
            v-if="!verifyStatus.realName.completed || !verifyStatus.education.completed || !verifyStatus.face.completed || !verifyStatus.marriage.completed"
            variant="text"
            size="small"
            color="success"
            @click="handleVerifyNoticeClick"
          >
            立即认证 +10
          </v-btn>
          <v-icon v-else color="success" size="small">mdi-check-circle</v-icon>
        </template>
      </v-card-item>
      <v-list>
        <!-- 实名认证 -->
        <v-list-item @click="router.push(verifyStatus.realName.path)">
          <template #prepend>
            <v-icon :color="verifyStatus.realName.completed ? 'success' : 'warning'">
              {{ verifyStatus.realName.completed ? 'mdi-check-circle' : 'mdi-alert-circle' }}
            </v-icon>
          </template>
          <v-list-item-title>实名认证</v-list-item-title>
          <template #append>
            <span :class="['text-caption', verifyStatus.realName.completed ? 'text-success' : 'text-warning']">
              {{ verifyStatus.realName.completed ? '已认证' : '未认证' }}
            </span>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>
        <v-divider inset />
        <!-- 学历认证 -->
        <v-list-item @click="router.push(verifyStatus.education.path)">
          <template #prepend>
            <v-icon :color="verifyStatus.education.completed ? 'success' : 'warning'">
              {{ verifyStatus.education.completed ? 'mdi-check-circle' : 'mdi-alert-circle' }}
            </v-icon>
          </template>
          <v-list-item-title>学历认证</v-list-item-title>
          <template #append>
            <span :class="['text-caption', verifyStatus.education.completed ? 'text-success' : 'text-warning']">
              {{ verifyStatus.education.completed ? '已认证' : '未认证' }}
            </span>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>
        <v-divider inset />
        <!-- 头像认证 -->
        <v-list-item @click="router.push(verifyStatus.face.path)">
          <template #prepend>
            <v-icon :color="verifyStatus.face.completed ? 'success' : 'warning'">
              {{ verifyStatus.face.completed ? 'mdi-check-circle' : 'mdi-alert-circle' }}
            </v-icon>
          </template>
          <v-list-item-title>头像认证</v-list-item-title>
          <template #append>
            <span :class="['text-caption', verifyStatus.face.completed ? 'text-success' : 'text-warning']">
              {{ verifyStatus.face.completed ? '已认证' : '未认证' }}
            </span>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>
        <v-divider inset />
        <!-- 婚姻认证 -->
        <v-list-item @click="router.push(verifyStatus.marriage.path)">
          <template #prepend>
            <v-icon :color="verifyStatus.marriage.completed ? 'success' : 'warning'">
              {{ verifyStatus.marriage.completed ? 'mdi-check-circle' : 'mdi-alert-circle' }}
            </v-icon>
          </template>
          <v-list-item-title>婚姻认证</v-list-item-title>
          <template #append>
            <span :class="['text-caption', verifyStatus.marriage.completed ? 'text-success' : 'text-warning']">
              {{ verifyStatus.marriage.completed ? '已认证' : '未认证' }}
            </span>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- 基础资料卡片 -->
    <v-card class="mx-4 mt-4" flat>
      <!-- 标题栏 -->
      <div class="header-section d-flex justify-space-between align-center pa-4">
        <span class="header-title">基础资料</span>
        <v-btn
          variant="text"
          size="small"
          color="grey-darken-1"
          class="edit-btn"
          to="/profile-info-edit"
        >
          编辑
        </v-btn>
      </div>

      <!-- 用户基本信息区 -->
      <div class="user-basic-info px-4 pb-4">
        <!-- 昵称和性别 -->
        <div class="d-flex align-center ga-2 mb-3">
          <span class="nickname">{{ userProfile.nickname || '未填写' }}</span>
          <span class="gender-icon">{{ userProfile.gender === 'male' ? '♂' : '♀' }}</span>
        </div>

        <!-- 基本信息 -->
        <div class="basic-details mb-2">
          <span class="detail-item">{{ userProfile.age }}岁</span>
          <span class="separator">·</span>
          <span class="detail-item">{{ userProfile.height }}cm</span>
          <span class="separator">·</span>
          <span class="detail-item">{{ userProfile.zodiac }}</span>
        </div>

        <!-- 居住地 -->
        <div class="location-item mb-2">
          <span class="location-icon">📍</span>
          <span class="location-text">现居{{ userProfile.location || '未填写' }}</span>
        </div>

        <!-- 职业 -->
        <div class="occupation-item mb-2">
          <span class="occupation-icon">💼</span>
          <span class="occupation-text">{{ userProfile.occupation || '未填写' }}</span>
        </div>

        <!-- 状态 -->
        <div class="status-item">
          <span class="status-icon">💚</span>
          <span class="status-text">{{ userProfile.status || '未填写' }}</span>
        </div>

        <!-- 家乡 -->
        <div class="hometown-item mt-2">
          <v-icon size="18" color="grey-darken-1" class="mr-1">mdi-home-outline</v-icon>
          <span class="hometown-text">{{ userProfile.hometown || '未填写' }}人</span>
        </div>

        <!-- 脱单目标 -->
        <div class="goal-item mt-2">
          <v-icon size="18" color="grey-darken-1" class="mr-1">mdi-target</v-icon>
          <span class="goal-text">脱单目标：{{ userProfile.goal || '未填写' }}（目标相同的人可见）</span>
        </div>
      </div>

    </v-card>

    <!-- 关于我 -->
    <v-card class="mx-4 mt-4" flat>
      <v-list-item link>
        <template #prepend>
          <v-avatar color="blue-lighten-4" size="40">
            <v-icon color="blue-darken-2">mdi-account-edit</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-medium">关于我</v-list-item-title>
        <v-list-item-subtitle class="text-caption">
          {{ userProfile.about || '未填写' }}
        </v-list-item-subtitle>
        <template #append>
          <span class="text-caption text-grey">编辑</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>
    </v-card>



    <!-- 希望ta了解 -->
    <v-card class="mx-4 mt-4" flat>
      <v-list-item link>
        <template #prepend>
          <v-avatar color="teal-lighten-4" size="40">
            <v-icon color="teal-darken-2">mdi-heart-search</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-medium">希望ta了解这样的我...</v-list-item-title>
        <v-list-item-subtitle class="text-caption">
          {{ extendedProfile.hopeTheyKnow || '让TA更了解你的独特之处，比如兴趣爱好、生活态度...' }}
        </v-list-item-subtitle>
        <template #append>
          <div class="d-flex align-center">
            <span class="text-caption text-success mr-2">+5</span>
            <span class="text-caption text-grey mr-2">补充</span>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </div>
        </template>
      </v-list-item>
    </v-card>

    <!-- 语音介绍 -->
    <v-card class="mx-4 mt-4" flat>
      <v-list-item link>
        <template #prepend>
          <v-avatar color="purple-lighten-4" size="40">
            <v-icon color="purple-darken-2">mdi-microphone</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-medium">我有话说(语音)</v-list-item-title>
        <v-list-item-subtitle class="text-caption">
          {{ extendedProfile.voiceIntro.hasRecorded ? `已录制 ${extendedProfile.voiceIntro.duration}秒语音` : '使用语音介绍特别的你，更容易获得异性青睐哦，例如：唱歌，一段深情告白等等' }}
        </v-list-item-subtitle>
        <template #append>
          <div class="d-flex align-center">
            <span class="text-caption text-success mr-2">+5</span>
            <span class="text-caption text-grey mr-2">{{ extendedProfile.voiceIntro.hasRecorded ? '重新录制' : '录制' }}</span>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </div>
        </template>
      </v-list-item>
    </v-card>

    <!-- 见面偏好 -->
    <v-card class="mx-4 mt-4" flat>
      <v-list-item link @click="router.push('/meeting-preference')">
        <template #prepend>
          <v-avatar color="orange-lighten-4" size="40">
            <v-icon color="orange-darken-2">mdi-coffee</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-medium">我的见面偏好</v-list-item-title>
        <v-list-item-subtitle class="text-caption">
          {{ extendedProfile.meetingPreference.hasSet 
            ? `喜欢的活动：${extendedProfile.meetingPreference.activities.join('、')}` 
            : '设置你的见面偏好和喜欢的活动类型。积极见面可以明显提升脱单概率哦~' }}
        </v-list-item-subtitle>
        <template #append>
          <div class="d-flex align-center">
            <v-badge v-if="!extendedProfile.meetingPreference.hasSet" dot color="error" class="mr-2" />
            <span class="text-caption text-grey">{{ extendedProfile.meetingPreference.hasSet ? '编辑' : '点击添加' }}</span>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </div>
        </template>
      </v-list-item>
    </v-card>

    <!-- 魂韵测试 -->
    <v-card class="mx-4 mt-4" flat>
      <v-list-item link to="/assessment">
        <template #prepend>
          <v-avatar color="indigo-lighten-4" size="40">
            <v-icon color="indigo-darken-2">mdi-brain</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-medium">魂韵测试</v-list-item-title>
        <v-list-item-subtitle class="text-caption">
          {{ extendedProfile.soulTest.completed 
            ? `你的魂韵类型：${extendedProfile.soulTest.type} - ${extendedProfile.soulTest.result}` 
            : '完成测试，遇见魂韵深处的自己' }}
        </v-list-item-subtitle>
        <template #append>
          <span class="text-caption text-grey mr-2">{{ extendedProfile.soulTest.completed ? '查看结果' : '点击参与' }}</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </template>
      </v-list-item>
    </v-card>

    <!-- 微信号 -->
    <v-card class="mx-4 mt-4" flat>
      <v-list-item link @click="router.push('/profile-info-edit')">
        <template #prepend>
          <v-avatar color="green-lighten-4" size="40">
            <v-icon color="green-darken-2">mdi-wechat</v-icon>
          </v-avatar>
        </template>
        <v-list-item-title class="font-weight-medium">微信号</v-list-item-title>
        <v-list-item-subtitle class="text-caption">
          {{ extendedProfile.wechatId || '仅作为紧急联系方式，不会暴露给用户' }}
        </v-list-item-subtitle>
        <template #append>
          <div class="d-flex align-center">
            <span class="text-caption text-success mr-2">+5</span>
            <span class="text-caption text-grey mr-2">{{ extendedProfile.wechatId ? '编辑' : '添加' }}</span>
            <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
          </div>
        </template>
      </v-list-item>
    </v-card>

    <!-- 爱听的歌曲 -->
    <v-card class="mx-4 mt-4 song-card" flat>
      <!-- 标题栏 -->
      <div class="song-header">
        <span class="song-title">爱听的歌曲</span>
        <v-btn
          variant="flat"
          color="green-lighten-5"
          size="small"
          rounded="lg"
          class="change-btn"
          @click="openSongDialog"
        >
          点击更换
        </v-btn>
      </div>

      <!-- 歌曲卡片 -->
      <div class="song-content" @click="openSongDialog">
        <div class="vinyl-icon">
          <v-icon size="48" color="black">mdi-record-circle</v-icon>
        </div>
        <div class="song-info">
          <div class="song-name">{{ selectedSong.name }} | {{ selectedSong.artist }}</div>
          <div class="song-desc">展示你的音乐品味，让ta更了解你</div>
        </div>
      </div>

    </v-card>

    <!-- 歌曲选择弹窗 -->
    <v-dialog v-model="songDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6 pa-4">添加爱听的歌曲</v-card-title>
        <!-- 搜索框 -->
        <div class="px-4 pb-4">
          <v-text-field
            v-model="songSearchQuery"
            placeholder="搜索歌曲或歌手"
            variant="outlined"
            density="compact"
            hide-details
            class="song-search-field"
          >
            <template #append-inner>
              <v-btn
                icon="mdi-magnify"
                variant="text"
                size="small"
                color="primary"
                @click="searchSongs"
              />
            </template>
          </v-text-field>
        </div>
        <v-divider />
        <v-list>
          <v-list-item
            v-for="(song, index) in songList"
            :key="index"
            link
            @click="selectSong(song)"
          >
            <template #prepend>
              <v-icon color="pink-darken-2" class="mr-3">mdi-music-note</v-icon>
            </template>
            <v-list-item-title class="font-weight-medium">{{ song.name }}</v-list-item-title>
            <v-list-item-subtitle>{{ song.artist }}</v-list-item-subtitle>
            <template #append v-if="selectedSong.name === song.name">
              <v-icon color="success">mdi-check-circle</v-icon>
            </template>
          </v-list-item>
        </v-list>
      </v-card>
    </v-dialog>

    <!-- 底部提示 -->
    <div class="text-center pb-8 px-4">
      <span class="text-caption text-grey">
        填写的资料将会展示在你的主页，请如实填写
      </span>
    </div>
    </div><!-- 编辑内容结束 -->

    <!-- 预览内容 - 模拟用户资料查看页 -->
    <div v-show="currentTab === 'preview'" class="preview-profile-page">
      <!-- 用户信息头部 -->
      <div class="preview-user-header">
        <div class="preview-user-main">
          <img :src="userAvatar" class="preview-user-avatar" alt="用户头像" />
          <div class="preview-user-right">
            <div class="preview-user-top">
              <span class="preview-user-nickname">{{ userProfile.nickname || '春雪化风' }}</span>
              <div class="preview-user-cert" v-if="verifyStatus.realName.completed">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                <span>实名认证</span>
              </div>
            </div>
            <div class="preview-user-meta">
              <span class="meta-tag">{{ userProfile.age }}岁</span>
              <span class="meta-dot">·</span>
              <span class="meta-tag">{{ userProfile.height }}cm</span>
              <span class="meta-dot">·</span>
              <span class="meta-tag">{{ extendedProfile.details.school || userProfile.occupation }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 个性标签 -->
      <div class="preview-tags-wrap" v-if="myTags.length">
        <div class="preview-tags-list">
          <div v-for="(tag, index) in myTags.slice(0, 5)" :key="index" class="preview-personal-tag">
            <span v-if="tag.icon" class="tag-icon">{{ tag.icon === 'mdi-hiking' ? '🏔️' : tag.icon === 'mdi-earth' ? '🌍' : tag.icon === 'mdi-home-heart' ? '🏠' : tag.icon === 'mdi-bike' ? '🚲' : '🔮' }}</span>
            <span>{{ tag.name }}</span>
          </div>
        </div>
      </div>

      <!-- 个人简介 -->
      <div class="preview-bio-wrap" v-if="userProfile.about">
        <p class="preview-bio-text">{{ userProfile.about }}</p>
        <p class="preview-bio-text" v-if="extendedProfile.hopeTheyKnow">{{ extendedProfile.hopeTheyKnow }}</p>
      </div>

      <!-- 详细信息卡片 -->
      <div class="preview-info-card">
        <div class="preview-info-title">详细信息</div>
        <div class="preview-info-grid">
          <div class="preview-info-item">
            <span class="info-label">学历</span>
            <span class="info-value">{{ extendedProfile.details.education || '本科' }}</span>
          </div>
          <div class="preview-info-item">
            <span class="info-label">年收入</span>
            <span class="info-value">{{ extendedProfile.details.income || '20-30万' }}</span>
          </div>
          <div class="preview-info-item">
            <span class="info-label">住房</span>
            <span class="info-value">{{ extendedProfile.details.housing || '已购房' }}</span>
          </div>
          <div class="preview-info-item">
            <span class="info-label">星座</span>
            <span class="info-value">{{ userProfile.zodiac || '天蝎座' }}</span>
          </div>
          <div class="preview-info-item">
            <span class="info-label">现居</span>
            <span class="info-value">{{ userProfile.location || '上海' }}</span>
          </div>
          <div class="preview-info-item">
            <span class="info-label">家乡</span>
            <span class="info-value">{{ userProfile.hometown || '湖北武汉' }}</span>
          </div>
        </div>
      </div>

      <!-- 我的照片 -->
      <div class="preview-photos-card">
        <div class="preview-photos-title">我的照片</div>
        <div class="preview-photos-grid">
          <div v-for="(photo, index) in uploadItems.filter(p => p.image).slice(0, 6)" :key="index" class="preview-photo-box">
            <img :src="photo.image" alt="照片" />
          </div>
        </div>
      </div>

      <!-- 兴趣爱好 -->
      <div class="preview-hobbies-card">
        <div class="preview-hobbies-title">兴趣爱好</div>
        <div class="preview-hobbies-list">
          <div v-for="(tag, index) in myTags" :key="index" class="preview-hobby-tag">
            {{ tag.name }}
          </div>
          <div class="preview-hobby-tag music-tag">
            <v-icon size="16" color="white">mdi-music</v-icon>
            {{ selectedSong.name }}
          </div>
        </div>
      </div>

      <!-- 魂韵测试 -->
      <div class="preview-mbti-card" v-if="extendedProfile.soulTest.completed">
        <div class="preview-mbti-title">魂韵测试</div>
        <div class="preview-mbti-content">
          <div class="mbti-type">{{ extendedProfile.soulTest.type }}</div>
          <div class="mbti-result">{{ extendedProfile.soulTest.result }}</div>
        </div>
      </div>

      <!-- 预览提示 -->
      <div class="preview-footer">
        <span>以上为资料预览效果，实际展示可能略有不同</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()
const scoreProgress = ref(45)
const currentTab = ref<'edit' | 'preview'>('edit')

// 基础资料
const userProfile = ref({
  nickname: '春雪化风',
  gender: 'male', // male/female
  age: 35,
  height: 172,
  zodiac: '天蝎座',
  location: '上海',
  occupation: 'IT/互联网',
  status: '未婚·正在寻觅',
  hometown: '湖北武汉',
  goal: '时机成熟就结婚',
  about: '心理相关工作，互联网，咨询'
})

// 扩展资料
const extendedProfile = ref({
  // 希望ta了解
  hopeTheyKnow: '我最喜欢的音乐人是谁？加州旅馆。平时喜欢探索小众音乐，也爱弹吉他。',
  // 语音介绍
  voiceIntro: {
    hasRecorded: true,
    duration: 15,
    url: 'https://example.com/voice/intro.mp3'
  },
  // 见面偏好
  meetingPreference: {
    hasSet: true,
    activities: ['喝咖啡', '看电影', '户外运动'],
    preferredTime: '周末下午',
    preferredLocation: '市中心'
  },
  // 魂韵测试
  soulTest: {
    completed: true,
    result: '温润如玉的守护者',
    type: 'INFJ'
  },
  // 微信号
  wechatId: 'chunxue2024',
  // 更多详细信息
  details: {
    education: '本科',
    school: '武汉大学',
    income: '20-30万',
    housing: '已购房',
    car: '已购车',
    marriagePlan: '1-2年内结婚',
    childrenPlan: '想要孩子',
    religion: '无宗教信仰',
    smoking: '不吸烟',
    drinking: '偶尔喝酒',
    pets: '喜欢宠物'
  }
})

// 认证状态
const verifyStatus = ref({
  realName: { completed: true, path: '/verify', name: '实名认证' },      // 实名认证已完成
  face: { completed: true, path: '/face-verify', name: '头像认证' },      // 人脸认证已完成
  education: { completed: false, path: '/education-verify', name: '学历认证' }, // 学历未认证
  marriage: { completed: false, path: '/marriage-verify', name: '婚姻认证' }, // 婚姻未认证
})

// 获取第一个未完成的认证
const getFirstUncompletedVerify = () => {
  for (const key in verifyStatus.value) {
    if (!verifyStatus.value[key as keyof typeof verifyStatus.value].completed) {
      return verifyStatus.value[key as keyof typeof verifyStatus.value]
    }
  }
  return null
}

// 点击立即认证
const handleVerifyNoticeClick = () => {
  router.push('/my-certifications')
}

// 用户头像
const userAvatar = ref('https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face')

const myTags = ref([
  { name: '户外运动', icon: 'mdi-hiking', color: 'green' },
  { name: '喜欢旅行', icon: 'mdi-earth', color: 'blue' },
  { name: '重视家庭', icon: 'mdi-home-heart', color: 'orange' },
  { name: '骑行', icon: 'mdi-bike', color: 'purple' },
  { name: '追求魂韵共鸣', icon: 'mdi-crystal-ball', color: 'indigo' },
])

interface UploadItem {
  label: string
  image: string | null
}

// 已上传的照片（笑起来的样子）
const uploadedPhoto = ref<UploadItem>({
  label: '笑起来的样子',
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face'
})

const uploadItems = ref<UploadItem[]>([
  { label: '生活中的样子', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop' },
  { label: '得意的旅行照', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop' },
  { label: '好看的全身照', image: null },
  { label: '展示才艺的照片', image: null },
  { label: '宠物小伙伴', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300&h=300&fit=crop' },
])

// 背景图片
const backgroundImage = ref<string | null>('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop')
const bgFileInput = ref<HTMLInputElement | null>(null)
const currentUploadIndex = ref<number | null>(null)

// 歌曲相关
const songDialog = ref(false)
const selectedSong = ref({ name: '告白气球', artist: '周杰伦' })
const songSearchQuery = ref('')
const songList = ref([
  { name: '告白气球', artist: '周杰伦' },
  { name: '七里香', artist: '周杰伦' },
  { name: '晴天', artist: '周杰伦' },
  { name: '简单爱', artist: '周杰伦' },
  { name: '稻香', artist: '周杰伦' },
  { name: '青花瓷', artist: '周杰伦' },
  { name: '夜曲', artist: '周杰伦' },
  { name: '发如雪', artist: '周杰伦' },
  { name: '听妈妈的话', artist: '周杰伦' },
  { name: '菊花台', artist: '周杰伦' },
])

const openSongDialog = () => {
  songDialog.value = true
}

const selectSong = (song: { name: string; artist: string }) => {
  selectedSong.value = song
  songDialog.value = false
}

const searchSongs = () => {
  // TODO: 实现歌曲搜索逻辑
  console.log('搜索歌曲:', songSearchQuery.value)
}

const goBack = () => {
  router.back()
}

const switchTab = (tab: 'edit' | 'preview') => {
  currentTab.value = tab
}

const handleUpload = (item: UploadItem) => {
  const index = uploadItems.value.findIndex(i => i.label === item.label)
  if (index !== -1) {
    currentUploadIndex.value = index
    // 创建隐藏的 file input 并触发点击
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e: Event) => {
      const target = e.target as HTMLInputElement
      const file = target.files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (event) => {
          uploadItems.value[index].image = event.target?.result as string
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }
}

// 已上传照片点击更换
const handleUploadedPhotoClick = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = (e: Event) => {
    const target = e.target as HTMLInputElement
    const file = target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        uploadedPhoto.value.image = event.target?.result as string
      }
      reader.readAsDataURL(file)
    }
  }
  input.click()
}

// 更换背景
const triggerBgUpload = () => {
  bgFileInput.value?.click()
}

const handleBgUpload = (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (event) => {
      backgroundImage.value = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

// 更换头像
const changeAvatar = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = (e: Event) => {
    const target = e.target as HTMLInputElement
    const file = target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        userAvatar.value = event.target?.result as string
      }
      reader.readAsDataURL(file)
    }
  }
  input.click()
}

const saveProfile = () => {
  // TODO: 实现保存逻辑
  console.log('保存资料')
}

onMounted(() => {
  appStore.setPageTitle('编辑资料')
})
</script>

<script lang="ts">
export default {
  name: 'ProfileEditView',
}
</script>

<style scoped lang="scss">
.profile-edit-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 80px;
}

.app-bar {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);

  .tab-text {
    cursor: pointer;
    font-size: 16px;
    font-weight: 500;
    color: rgba(0, 0, 0, 0.6);
    transition: color 0.2s ease;

    &.active {
      color: #4caf50;
      font-weight: 600;
    }
  }

  .divider {
    color: rgba(0, 0, 0, 0.3);
    font-size: 14px;
  }

  .save-btn {
    font-size: 14px;
    border-width: 1px;
  }
}

.score-card {
  border-radius: 12px;
}

/* 评分可视化样式 */
.score-container {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 0;
}

.score-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  white-space: nowrap;
  width: 50px;
}

.score-bar {
  flex: 1;
  height: 24px;
  background: #f0f0f0;
  border-radius: 12px;
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.score-progress {
  height: 100%;
  background: #4caf50;
  border-radius: 12px;
  transition: width 0.3s ease;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 12px;
  min-width: 40px;
}

.score-number {
  font-size: 14px;
  font-weight: 600;
  color: white;
  white-space: nowrap;
}

.score-remaining {
  flex: 1;
  height: 100%;
  background: #f0f0f0;
  border-radius: 0 4px 4px 0;
}

.verify-notice-card {
  border-radius: 12px;
  background: linear-gradient(135deg, #fff8e1 0%, #fff3e0 100%);
  border: 1px solid rgba(255, 152, 0, 0.2);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  .verify-notice-content {
    display: flex;
    align-items: center;
    padding: 16px;
    gap: 12px;
  }

  .shield-icon {
    flex-shrink: 0;
  }

  .verify-text {
    flex: 1;
    min-width: 0;

    .verify-title {
      font-size: 14px;
      color: rgba(0, 0, 0, 0.87);
      line-height: 1.4;
    }

    .verify-subtitle {
      font-size: 14px;
      color: rgba(0, 0, 0, 0.87);
      font-weight: 500;
    }
  }

  .verify-btn {
    font-size: 13px;
    font-weight: 500;
    text-transform: none;
    flex-shrink: 0;
  }
}

.bg-card {
  border-radius: 12px;
  overflow: hidden;
  position: relative;

  .bg-card-content {
    padding: 20px 16px;
    border-radius: 12px;
    position: relative;
    transition: all 0.3s ease;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop');
      background-size: cover;
      background-position: center;
      opacity: 0.15;
      border-radius: 12px;
      z-index: 0;
    }
  }

  .bg-card-inner {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;

    .avatar-container {
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      cursor: pointer;
      position: relative;
      overflow: hidden;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .avatar-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.2s;
      }

      &:hover .avatar-overlay {
        opacity: 1;
      }
    }

    .user-info {
      flex: 1;
      min-width: 0;

      .user-name {
        font-size: 18px;
        font-weight: 600;
        color: #1a1a1a;
      }

      .user-details {
        margin-top: 4px;
      }

      .user-location {
        margin-top: 6px;
        display: flex;
        align-items: center;
      }
    }

    .change-bg-btn {
      border-width: 1px;
      font-size: 13px;
    }
  }
}

.upload-area {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;

  .upload-item {
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    position: relative;
    background-color: #f5f5f5;
    border: 2px dashed rgba(0, 0, 0, 0.12);
    transition: all 0.3s ease;

    &:hover {
      border-color: #4caf50;
      background-color: rgba(76, 175, 80, 0.05);
    }

    &.uploaded {
      border: none;
      background-color: #e8f5e9;

      .upload-item-content {
        padding: 0;
      }

      img {
        width: 100%;
        aspect-ratio: 1;
        object-fit: cover;
        display: block;
      }
    }

    .upload-item-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }

    .upload-item-label {
      font-size: 12px;
      color: rgba(0, 0, 0, 0.87);
      text-align: center;
      line-height: 1.3;
      word-break: break-word;
      padding: 4px 8px;
    }
  }
}

.gap-2 {
  gap: 8px;
}

.cursor-pointer {
  cursor: pointer;
}

// 预览区域样式
.preview-section {
  .preview-card {
    border-radius: 16px;
    overflow: hidden;

    .preview-bg {
      position: relative;
      padding: 24px;
      min-height: 180px;
      display: flex;
      align-items: flex-end;

      .preview-user-info {
        display: flex;
        align-items: center;
        gap: 16px;
        width: 100%;

        .preview-avatar {
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        .preview-details {
          flex: 1;

          .preview-name {
            font-size: 22px;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 8px;
          }

          .preview-tags {
            display: flex;
            gap: 8px;
            margin-bottom: 6px;

            .preview-tag {
              font-size: 13px;
              color: rgba(0, 0, 0, 0.7);
              background: rgba(255, 255, 255, 0.8);
              padding: 2px 8px;
              border-radius: 12px;
            }
          }

          .preview-location {
            font-size: 13px;
            color: rgba(0, 0, 0, 0.6);
          }
        }
      }
    }

    .preview-section-content {
      padding: 16px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);

      &:last-child {
        border-bottom: none;
      }

      .preview-section-title {
        font-size: 15px;
        font-weight: 600;
        color: #333;
        margin-bottom: 12px;
      }

      .preview-about {
        font-size: 14px;
        color: rgba(0, 0, 0, 0.7);
        line-height: 1.6;
      }

      .preview-details-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;

        .preview-detail-item {
          display: flex;
          flex-direction: column;
          gap: 4px;

          .label {
            font-size: 12px;
            color: rgba(0, 0, 0, 0.5);
          }

          .value {
            font-size: 14px;
            color: rgba(0, 0, 0, 0.85);
            font-weight: 500;
          }
        }
      }

      .preview-hobbies {
        display: flex;
        gap: 16px;

        .preview-hobby-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          color: rgba(0, 0, 0, 0.7);
        }
      }

      .preview-photos {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;

        .preview-photo-item {
          aspect-ratio: 1;
          border-radius: 8px;
          overflow: hidden;
          background: #f5f5f5;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .preview-photo-placeholder {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f0f0f0;
          }
        }
      }
    }
  }
}

// 歌曲卡片样式
.song-card {
  padding: 16px;
  border-radius: 12px;

  .song-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;

    .song-title {
      font-size: 16px;
      font-weight: 500;
      color: #333;
    }

    .change-btn {
      color: #4caf50;
      font-size: 14px;
      font-weight: 500;
      text-transform: none;
    }
  }

  .song-content {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px;
    background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
    border-radius: 12px;
    cursor: pointer;

    .vinyl-icon {
      flex-shrink: 0;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .song-info {
      flex: 1;
      min-width: 0;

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
    }
  }

  .song-footer {
    margin-top: 16px;
    text-align: center;
    font-size: 13px;
    color: #bbb;
  }
}

.header-section {
  .header-title {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a1a;
  }

  .edit-btn {
    font-size: 14px;
  }
}


.user-basic-info {
  .nickname {
    font-size: 20px;
    font-weight: 600;
    color: #1a1a1a;
  }

  .gender-icon {
    font-size: 18px;
    color: #2196f3;
  }

  .basic-details {
    display: flex;
    align-items: center;
    gap: 8px;

    .detail-item {
      font-size: 14px;
      color: rgba(0, 0, 0, 0.87);
    }

    .separator {
      color: rgba(0, 0, 0, 0.3);
    }
  }

  .location-item,
  .occupation-item,
  .status-item {
    display: flex;
    align-items: center;
    gap: 6px;

    .location-icon,
    .occupation-icon,
    .status-icon {
      font-size: 14px;
    }

    .location-text,
    .occupation-text,
    .status-text {
      font-size: 14px;
      color: rgba(0, 0, 0, 0.87);
    }
  }
}

// ==================== 预览页面 - 用户资料样式 ====================
.preview-profile-page {
  min-height: 100%;
  background: #f5f7fa;
  padding: 16px;
  padding-bottom: 32px;
}

// 用户头部信息
.preview-user-header {
  margin-bottom: 16px;

  .preview-user-main {
    display: flex;
    align-items: flex-start;
    gap: 16px;
  }

  .preview-user-avatar {
    width: 88px;
    height: 88px;
    border-radius: 50%;
    border: 4px solid #fff;
    object-fit: cover;
    flex-shrink: 0;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  }

  .preview-user-right {
    flex: 1;
    padding-top: 8px;
  }

  .preview-user-top {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
    flex-wrap: wrap;
  }

  .preview-user-nickname {
    font-size: 24px;
    font-weight: 600;
    color: #1a1a1a;
  }

  .preview-user-cert {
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

  .preview-user-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;

    .meta-tag {
      font-size: 14px;
      color: #666;
    }

    .meta-dot {
      font-size: 14px;
      color: #999;
    }
  }
}

// 标签区域
.preview-tags-wrap {
  margin-bottom: 16px;

  .preview-tags-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .preview-personal-tag {
    display: flex;
    align-items: center;
    gap: 6px;
    background: #fff;
    padding: 8px 14px;
    border-radius: 20px;
    font-size: 14px;
    color: #333;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

    .tag-icon {
      font-size: 16px;
    }
  }
}

// 个人简介
.preview-bio-wrap {
  background: #fff;
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  .preview-bio-text {
    font-size: 15px;
    color: #333;
    line-height: 1.8;
    margin: 0 0 12px;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

// 详细信息卡片
.preview-info-card {
  background: #fff;
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  .preview-info-title {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 16px;
  }

  .preview-info-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .preview-info-item {
    display: flex;
    flex-direction: column;
    gap: 4px;

    .info-label {
      font-size: 13px;
      color: #999;
    }

    .info-value {
      font-size: 15px;
      color: #333;
      font-weight: 500;
    }
  }
}

// 照片卡片
.preview-photos-card {
  background: #fff;
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  .preview-photos-title {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 16px;
  }

  .preview-photos-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;

    .preview-photo-box {
      aspect-ratio: 1;
      border-radius: 12px;
      overflow: hidden;
      background: #f5f5f5;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }
}

// 兴趣爱好卡片
.preview-hobbies-card {
  background: #fff;
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  .preview-hobbies-title {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 16px;
  }

  .preview-hobbies-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .preview-hobby-tag {
    background: #f0f7ff;
    color: #4a90d9;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 6px;

    &.music-tag {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff;
    }
  }
}

// 魂韵测试卡片
.preview-mbti-card {
  background: linear-gradient(135deg, #e0f7fa 0%, #f3e5f5 100%);
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 16px;

  .preview-mbti-title {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 12px;
  }

  .preview-mbti-content {
    text-align: center;
    padding: 12px;

    .mbti-type {
      font-size: 28px;
      font-weight: 700;
      color: #4a148c;
      margin-bottom: 8px;
    }

    .mbti-result {
      font-size: 15px;
      color: #666;
    }
  }
}

// 预览页脚
.preview-footer {
  text-align: center;
  padding: 16px;
  font-size: 13px;
  color: #999;
}

</style>

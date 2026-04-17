<template>
  <div class="course-video-view">
    <!-- 返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-body-1 font-weight-medium ml-2 text-truncate">{{ course.title }}</span>
      <v-btn icon variant="text" size="small" class="ml-auto">
        <v-icon>mdi-share-variant</v-icon>
      </v-btn>
    </div>

    <!-- 视频播放区域 -->
    <div class="video-player">
      <video
        ref="videoRef"
        :src="currentEpisode.videoUrl"
        :poster="course.image"
        class="video-element"
        controls
        @timeupdate="onTimeUpdate"
        @ended="onVideoEnded"
      ></video>
    </div>

    <!-- 课程信息 -->
    <div class="course-detail pa-4">
      <div class="d-flex align-start justify-space-between">
        <div class="flex-grow-1">
          <h1 class="text-h6 font-weight-bold">{{ currentEpisode.title }}</h1>
          <div class="text-caption text-grey mt-1">{{ course.teacher }}</div>
        </div>
        <div class="d-flex align-center ml-2">
          <v-icon size="small" color="orange">mdi-thumb-up</v-icon>
          <span class="text-caption text-orange ml-1">{{ course.likes }}</span>
        </div>
      </div>

      <div class="d-flex align-center mt-3">
        <v-chip size="x-small" color="orange" variant="flat" class="mr-2">免费</v-chip>
        <span class="text-caption text-grey">{{ course.students }}人正在学</span>
      </div>
    </div>

    <v-divider />

    <!-- 课程简介 -->
    <div class="course-intro pa-4">
      <div class="text-subtitle-2 font-weight-bold mb-2">课程简介</div>
      <div class="text-body-2 text-grey-darken-1" :class="{ 'line-clamp-3': !showFullIntro }">
        {{ course.description }}
      </div>
      <v-btn
        v-if="course.description.length > 100"
        variant="text"
        color="primary"
        size="small"
        class="mt-2 px-0"
        @click="showFullIntro = !showFullIntro"
      >
        {{ showFullIntro ? '收起' : '展开' }}
      </v-btn>
    </div>

    <v-divider />

    <!-- 课程目录 -->
    <div class="course-catalog pa-4">
      <div class="text-subtitle-2 font-weight-bold mb-3">课程目录</div>
      <v-list lines="one" class="pa-0">
        <v-list-item
          v-for="(episode, index) in episodes"
          :key="index"
          link
          :class="{ 'active-episode': currentEpisodeIndex === index }"
          @click="switchEpisode(index)"
        >
          <template #prepend>
            <v-icon
              :color="currentEpisodeIndex === index ? 'primary' : 'grey'"
              size="small"
            >
              {{ currentEpisodeIndex === index ? 'mdi-play-circle' : 'mdi-play-circle-outline' }}
            </v-icon>
          </template>
          <v-list-item-title
            :class="currentEpisodeIndex === index ? 'text-primary font-weight-medium' : ''"
          >
            {{ index + 1 }}. {{ episode.title }}
          </v-list-item-title>
          <template #append>
            <span class="text-caption text-grey">{{ episode.duration }}</span>
          </template>
        </v-list-item>
      </v-list>
    </div>

    <!-- 底部操作栏 -->
    <div class="bottom-actions pa-3 d-flex align-center">
      <v-btn
        block
        color="primary"
        size="large"
        rounded="lg"
        @click="toggleLike"
      >
        <v-icon start>{{ isLiked ? 'mdi-thumb-up' : 'mdi-thumb-up-outline' }}</v-icon>
        {{ isLiked ? '已点赞' : '点赞' }}
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()
const route = useRoute()
const videoRef = ref<HTMLVideoElement>()

const showFullIntro = ref(false)
const isLiked = ref(false)
const currentEpisodeIndex = ref(0)

// 课程数据
const course = ref({
  id: 1,
  title: '律师老韩的恋爱避坑法则',
  teacher: '律师老韩 · 刑事诉讼律师 · 300万粉',
  description: '掌握法律边界，4招识人避坑安心去爱。本课程由资深律师老韩主讲，结合真实案例，教你识别恋爱中的法律风险，保护自己的合法权益。',
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
  likes: 448,
  students: 12580,
})

// 课程目录
const episodes = ref([
  {
    title: '掌握恋爱法律边界，拒绝人财两空',
    duration: '15:32',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
])

const currentEpisode = computed(() => episodes.value[currentEpisodeIndex.value])

function goBack() {
  router.back()
}

function switchEpisode(index: number) {
  currentEpisodeIndex.value = index
  // 重置视频播放
  if (videoRef.value) {
    videoRef.value.currentTime = 0
    videoRef.value.play()
  }
}

function onTimeUpdate() {
  // 可以在这里记录播放进度
}

function onVideoEnded() {
  // 视频播放结束
}

function toggleLike() {
  isLiked.value = !isLiked.value
  if (isLiked.value) {
    course.value.likes++
  } else {
    course.value.likes--
  }
}

onMounted(() => {
  const courseId = route.params.id
  appStore.setPageTitle('课程播放')
})
</script>

<script lang="ts">
export default {
  name: 'CourseVideoView',
}
</script>

<style scoped lang="scss">
.course-video-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 80px;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.video-player {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000;
}

.video-element {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.course-detail {
  background: white;
}

.course-intro {
  background: white;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.course-catalog {
  background: white;
}

.active-episode {
  background-color: #e3f2fd;
}

.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #f0f0f0;
  z-index: 100;
}
</style>

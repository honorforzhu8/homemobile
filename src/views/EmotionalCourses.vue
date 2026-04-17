<template>
  <div class="emotional-courses-view">
    <!-- 返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">情感课程</span>
    </div>

    <div class="content">
      <!-- 推荐课程 -->
      <v-card class="mx-4 mt-4 featured-course" flat @click="goToCourseDetail(featuredCourse.id)">
        <div class="d-flex">
          <div class="course-image-wrapper">
            <v-img
              :src="featuredCourse.image"
              width="120"
              height="160"
              cover
              class="course-image"
            />
            <v-chip
              size="x-small"
              color="orange"
              variant="flat"
              class="free-tag"
            >
              免费
            </v-chip>
          </div>
          <div class="course-info pa-3 flex-grow-1">
            <div class="text-subtitle-1 font-weight-bold">{{ featuredCourse.title }}</div>
            <div class="text-caption text-grey mt-1">{{ featuredCourse.teacher }}</div>
            <div class="text-body-2 text-grey-darken-1 mt-2 line-clamp-2">{{ featuredCourse.description }}</div>
            <div class="d-flex align-center justify-space-between mt-2">
              <span class="text-caption text-grey">共{{ featuredCourse.lessons }}讲</span>
              <div class="d-flex align-center">
                <v-icon size="small" color="orange">mdi-thumb-up</v-icon>
                <span class="text-caption text-orange ml-1">{{ featuredCourse.likes }}人点赞</span>
              </div>
            </div>
          </div>
        </div>
      </v-card>

      <!-- 选集 -->
      <div class="section-title px-4 mt-4 mb-2 d-flex align-center justify-space-between">
        <span class="text-subtitle-2 font-weight-medium">选集</span>
        <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
      </div>

      <v-card class="mx-4" flat>
        <v-list lines="one">
          <v-list-item v-for="(episode, index) in episodes" :key="index" link>
            <v-list-item-title class="text-body-2">{{ index + 1 }} {{ episode.title }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-card>

      <!-- 更多课程 -->
      <div class="section-title px-4 mt-4 mb-2">
        <span class="text-subtitle-2 font-weight-medium">更多课程</span>
      </div>

      <v-card class="mx-4 mb-4" flat>
        <v-list lines="three">
          <v-list-item
            v-for="(course, index) in moreCourses"
            :key="index"
            link
            @click="goToCourseDetail(course.id)"
          >
            <template #prepend>
              <div class="course-thumb-wrapper">
                <v-img
                  :src="course.image"
                  width="100"
                  height="75"
                  cover
                  rounded="lg"
                />
                <v-chip
                  size="x-small"
                  color="orange"
                  variant="flat"
                  class="free-tag-small"
                >
                  免费
                </v-chip>
              </div>
            </template>
            <v-list-item-title class="text-body-1 font-weight-medium line-clamp-2">{{ course.title }}</v-list-item-title>
            <v-list-item-subtitle class="text-caption text-grey mt-1">{{ course.teacher }}</v-list-item-subtitle>
            <v-list-item-subtitle class="text-caption text-grey mt-1 line-clamp-1">{{ course.description }}</v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </v-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

// 推荐课程
const featuredCourse = ref({
  id: 1,
  title: '律师老韩的恋爱避坑法则',
  teacher: '律师老韩 · 刑事诉讼律师 · 300万粉...',
  description: '掌握法律边界，4招识人避坑安心去爱',
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
  lessons: 1,
  likes: 448,
})

// 选集
const episodes = ref([
  { title: '掌握恋爱法律边界，拒绝人...' },
])

// 更多课程
const moreCourses = ref([
  {
    id: 2,
    title: '为什么你脱不了单？——6年资深红娘教你从心动到确定关系',
    teacher: '成家之恋 · 资深红娘',
    description: '10000+情感案例整合，50+恋爱知识...',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=225&fit=crop',
  },
  {
    id: 3,
    title: '给失眠者的声音疗愈课',
    teacher: '王晨曦 & 晓辰 · 助眠播客主理人 & 全...',
    description: '重塑睡眠质量，深睡整夜',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=225&fit=crop',
  },
  {
    id: 4,
    title: '"恋商"升级：从聊天开始，修炼高阶恋爱能力',
    teacher: 'NOV姐姐 · 中科院心理咨询师 · 交大...',
    description: '交大博士亲授3个让ta心痒的提问公式',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=225&fit=crop',
  },
])

function goBack() {
  router.back()
}

function goToCourseDetail(courseId: number) {
  router.push(`/course/${courseId}`)
}

onMounted(() => {
  appStore.setPageTitle('情感课程')
})
</script>

<script lang="ts">
export default {
  name: 'EmotionalCoursesView',
}
</script>

<style scoped lang="scss">
.emotional-courses-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.featured-course {
  border-radius: 12px;
  overflow: hidden;
}

.course-image-wrapper {
  position: relative;
  flex-shrink: 0;
}

.course-image {
  border-radius: 12px 0 0 12px;
}

.free-tag {
  position: absolute;
  bottom: 8px;
  left: 8px;
}

.free-tag-small {
  position: absolute;
  bottom: 4px;
  left: 4px;
}

.course-thumb-wrapper {
  position: relative;
  flex-shrink: 0;
}

.section-title {
  color: #333;
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

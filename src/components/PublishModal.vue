<template>
  <div v-if="visible" class="publish-modal-overlay" @click.self="close">
    <div class="publish-modal">
      <div class="header">
        <button class="back-btn" @click="close">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 class="title">发布动态</h1>
        <button class="publish-btn" :disabled="!canPublish" @click="submitPublish">
          发布
        </button>
      </div>

      <div class="content">
        <textarea
          v-model="content"
          class="content-textarea"
          placeholder="分享你的心情..."
          rows="6"
        ></textarea>

        <div class="image-section">
          <div class="image-list">
            <div v-for="(img, index) in images" :key="index" class="image-item">
              <img :src="img" alt="uploaded">
              <button class="remove-btn" @click="removeImage(index)">×</button>
            </div>
            <button v-if="images.length < 9" class="add-image-btn" @click="addImage">
              <span class="plus-icon">+</span>
              <span class="image-count">{{ images.length }}/9</span>
            </button>
          </div>
        </div>

        <div class="topic-section">
          <div class="topic-label">添加话题</div>
          <div class="topic-list">
            <span
              v-for="topic in suggestedTopics"
              :key="topic"
              class="topic-tag"
              :class="{ active: selectedTopic === topic }"
              @click="toggleTopic(topic)"
            >
              #{{ topic }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { publishMoment } from '@/services/dataService'

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  close: []
  publish: []
}>()

const content = ref('')
const images = ref<string[]>([])
const selectedTopic = ref('')

const suggestedTopics = ['今日心情', '找搭子', '诚意交友', '生活分享', '美食探店']

const canPublish = computed(() => content.value.trim().length > 0 || images.value.length > 0)

const close = () => {
  emit('close')
}

const showToast = (msg: string) => {
  console.log('Toast:', msg)
}

const addImage = () => {
  // 模拟添加图片
  const mockImages = [
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=300&h=300&fit=crop',
  ]
  const randomImg = mockImages[Math.floor(Math.random() * mockImages.length)]
  images.value.push(randomImg)
}

const removeImage = (index: number) => {
  images.value.splice(index, 1)
}

const toggleTopic = (topic: string) => {
  selectedTopic.value = selectedTopic.value === topic ? '' : topic
}

const submitPublish = async () => {
  if (!canPublish.value) return
  
  await publishMoment(content.value, images.value, selectedTopic.value)
  showToast('发布成功')
  emit('publish')
  close()
}
</script>

<style scoped>
.publish-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}

.publish-modal {
  width: 100%;
  max-height: 90vh;
  background: white;
  border-radius: 20px 20px 0 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: #333;
}

.title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.publish-btn {
  padding: 6px 16px;
  background: #07c160;
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.publish-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.content-textarea {
  width: 100%;
  min-height: 120px;
  padding: 0;
  border: none;
  font-size: 15px;
  line-height: 1.6;
  color: #333;
  resize: none;
  outline: none;
}

.content-textarea::placeholder {
  color: #999;
}

.image-section {
  margin-top: 20px;
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.image-item {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
}

.image-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-image-btn {
  width: 80px;
  height: 80px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.plus-icon {
  font-size: 24px;
  color: #999;
}

.image-count {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.topic-section {
  margin-top: 24px;
}

.topic-label {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
}

.topic-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.topic-tag {
  padding: 6px 14px;
  background: #f5f5f5;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
}

.topic-tag.active {
  background: #e8f5e9;
  color: #07c160;
}
</style>

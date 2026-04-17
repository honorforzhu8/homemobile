<template>
  <div class="image-grid-wrapper">
    <!-- 单张图片 -->
    <div v-if="images.length === 1" class="single-image">
      <img :src="images[0]" class="moment-image" @click="$emit('preview', images, 0)" />
    </div>
    <!-- 多张图片网格 -->
    <div v-else class="image-grid" :class="`grid-${Math.min(images.length, 9)}`">
      <img
        v-for="(img, idx) in images.slice(0, 9)"
        :key="idx"
        :src="img"
        class="moment-image"
        @click="$emit('preview', images, idx)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  images: string[]
}>()

defineEmits<{
  preview: [images: string[], index: number]
}>()
</script>

<style scoped>
.single-image .moment-image {
  width: 100%;
  max-width: 280px;
  border-radius: 8px;
  object-fit: cover;
}

.image-grid {
  display: grid;
  gap: 4px;
  border-radius: 8px;
  overflow: hidden;
}

.image-grid.grid-2 {
  grid-template-columns: 1fr 1fr;
}

.image-grid.grid-3 {
  grid-template-columns: 1fr 1fr 1fr;
}

.image-grid.grid-4 {
  grid-template-columns: 1fr 1fr;
}

.image-grid.grid-5,
.image-grid.grid-6,
.image-grid.grid-7,
.image-grid.grid-8,
.image-grid.grid-9 {
  grid-template-columns: 1fr 1fr 1fr;
}

.moment-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  cursor: pointer;
  border-radius: 4px;
}
</style>

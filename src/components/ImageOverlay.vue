<template>
  <div class="image-overlay" :style="overlayStyle">
    <v-icon v-if="icon" :size="iconSize" color="white">{{ icon }}</v-icon>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  opacity?: number
  blur?: number
  icon?: string | null
  iconSize?: number
}

const props = withDefaults(defineProps<Props>(), {
  opacity: 0.3,
  blur: 4,
  icon: 'mdi-lock-outline',
  iconSize: 32
})

const overlayStyle = computed(() => ({
  background: `rgba(0, 0, 0, ${props.opacity})`,
  backdropFilter: `blur(${props.blur}px)`
}))
</script>

<style scoped>
.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>

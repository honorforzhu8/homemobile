<template>
  <div class="btn-group-container">
    <button class="yo-message-combo-btn" @click="handleClick">
      <span class="yo-icon">yo</span>
      <span class="message-text">私信</span>
    </button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  message: []
}>()

const handleClick = () => {
  emit('message')
}
</script>

<style scoped>
.btn-group-container {
  display: flex;
  align-items: center;
}

.yo-message-combo-btn {
  display: flex;
  align-items: center;
  gap: 1px;
  padding: 2px 6px 2px 2px;
  border: none;
  background: transparent;
  border-radius: 16px;
  transition: all 0.2s;
  cursor: pointer;
}

.yo-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  font-size: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.message-text {
  color: #667eea;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  padding: 1px 2px;
  border-radius: 4px;
  transition: all 0.2s;
}

.message-text:hover {
  background: rgba(102, 126, 234, 0.1);
}
</style>

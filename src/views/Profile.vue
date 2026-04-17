<template>
  <div class="profile-view">
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

onMounted(() => {
  appStore.setPageTitle('我的')
})
</script>

<script lang="ts">
export default {
  name: 'ProfileView',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import NavSite from './components/NavSite.vue'
import Shop from './components/Shop.vue'
import Library from './components/Library.vue'
import Community from './components/Community.vue'
import Friends from './components/Friends.vue'
import Profile from './components/Profile.vue'

type Tab = 'shop' | 'library' | 'community' | 'friends' | 'profile'

const activeTab = ref<Tab>('library')
</script>

<template>
  <div class="app-shell">
    <NavSite v-model:activeTab="activeTab" />

    <main class="app-main">
      <Shop v-if="activeTab === 'shop'" />
      <Library v-else-if="activeTab === 'library'" />
      <Community v-else-if="activeTab === 'community'" />
      <Friends v-else-if="activeTab === 'friends'" />
      <Profile v-else />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  width: 100%;
  max-width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #0b0714;
}

.app-main {
  flex: 1;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
</style>
<script setup lang="ts">
import { ref } from 'vue'
import NavSite, { type TabId } from './components/NavSite.vue'
import Library from './components/Library.vue'
import Shop from './components/Shop.vue';
import Community from './components/Community.vue';
import Friends from './components/Friends.vue';
import Profile from './components/Profile.vue';
const activeTab = ref<TabId>('library')
</script>

<template>
  <div class="app-shell">
    <NavSite v-model:activeTab="activeTab" balance="00,00 ₸" />

    <main class="page-view">
      <Shop v-if="activeTab === 'shop'" />
      <Library v-else-if="activeTab === 'library'" />
      <Community v-else-if="activeTab === 'community'" />
      <Friends v-else-if="activeTab === 'friends'" />
      <Profile v-else-if="activeTab === 'profile'" />
    </main>
  </div>
</template>



<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body,
#app {
  margin: 0;
  padding: 0;
  max-width: 100%;
  overflow-x: hidden;
  background-color: #0b0714;
  color: #ffffff;
}

img,
video,
canvas,
svg {
  max-width: 100%;
}

/* Загальні адаптивні правила для всіх сторінок усередині App */
#app header,
#app nav,
#app .top-nav,
#app .nav-links {
  flex-wrap: wrap;
  max-width: 100%;
}

#app .cards-grid,
#app .grid,
#app [class*='grid'] {
  max-width: 100%;
}

@media (max-width: 1024px) {
  #app section,
  #app main,
  #app .page,
  #app [class*='-page'] {
    max-width: 100%;
  }
}

@media (max-width: 720px) {
  #app .top-nav,
  #app header {
    height: auto;
    min-height: 64px;
    padding: 10px 12px;
    gap: 8px;
  }

  #app .nav-btn,
  #app button {
    max-width: 100%;
  }

  #app .shop-page,
  #app .layout,
  #app .content-layout {
    flex-direction: column;
  }

  #app aside,
  #app .sidebar {
    width: 100%;
    max-width: 100%;
  }
}
</style>
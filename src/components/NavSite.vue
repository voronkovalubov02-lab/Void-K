<script setup lang="ts">
import { ref, watch } from 'vue'
import logoUrl from '../assets/logo.png'
import { userProfile } from '../useProfile'

export type TabId = 'shop' | 'library' | 'community' | 'friends' | 'profile'

defineProps<{ activeTab: TabId; balance?: string }>()
const emit = defineEmits<{ 'update:activeTab': [tab: TabId] }>()

const brokenAvatar = ref(false)

watch(
  () => userProfile.value.avatarUrl,
  () => {
    brokenAvatar.value = false
  }
)

const tabs: { id: TabId; label: string }[] = [
  { id: 'shop', label: 'Магазин' },
  { id: 'library', label: 'Бібліотека' },
  { id: 'community', label: 'Спільнота' },
  { id: 'friends', label: 'Друзі' },
  { id: 'profile', label: 'Профіль' },
]
</script>

<template>
  <header class="top-nav">
    <img :src="logoUrl" alt="Logo" class="logo-img" />
    <nav class="nav-links">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="nav-btn"
        :class="{ active: activeTab === tab.id }"
        @click="emit('update:activeTab', tab.id)"
      >
        {{ tab.label }}
      </button>
    </nav>
    <div class="user-panel">
      <div class="wallet">{{ balance ?? '00,00 ₸' }}</div>
      <button
        type="button"
        class="avatar-box"
        title="Перейти до профілю"
        @click="emit('update:activeTab', 'profile')"
      >
        <img
          v-if="userProfile.avatarUrl && !brokenAvatar"
          :src="userProfile.avatarUrl"
          :alt="userProfile.nickname"
          class="avatar-img"
          loading="lazy"
          @error="brokenAvatar = true"
        />
        <span v-else class="avatar-fallback">{{
          userProfile.nickname.charAt(0).toUpperCase()
        }}</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.top-nav { display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 10px; width: 100%; background: #151026; padding: 10px 20px; border-bottom: 1px solid #23193d; min-height: 64px; }
.logo-img { width: 42px; height: 42px; flex-shrink: 0; object-fit: contain; border-radius: 8px; }
.nav-links { display: flex; flex-wrap: nowrap; gap: 8px; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.nav-links::-webkit-scrollbar { display: none; }
.nav-btn { flex-shrink: 0; white-space: nowrap; background: #4a2392; color: #bfa6ff; border: none; padding: 10px 16px; border-radius: 4px; font-size: 14px; font-weight: 600; cursor: pointer; }
.nav-btn.active { background: #7e3af2; color: #fff; }
.user-panel { display: flex; flex-shrink: 0; align-items: center; gap: 10px; }
.wallet { background: #4a2392; padding: 10px 14px; border-radius: 4px; font-weight: 600; font-size: 14px; color: #e0d0ff; white-space: nowrap; }
.avatar-box { background: #d1d5db; color: #1f2937; border: none; padding: 0; width: 44px; height: 44px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 6px; overflow: hidden; cursor: pointer; }
.avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.avatar-fallback { font-size: 15px; font-weight: 700; }
@media (max-width: 720px) {
  .top-nav { flex-wrap: wrap; padding: 10px 12px; }
  .nav-links { order: 3; width: 100%; flex-wrap: wrap; overflow-x: visible; }
  .nav-btn { flex: 1 1 calc(33.333% - 8px); padding: 8px 10px; font-size: 13px; }
}
</style>
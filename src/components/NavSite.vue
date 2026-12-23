<script setup lang="ts">
import { ref, watch } from 'vue'
import { userProfile } from '../useProfile'

type Tab = 'shop' | 'library' | 'community' | 'friends' | 'profile'

defineProps<{
  activeTab: Tab
}>()

const emit = defineEmits<{
  (e: 'update:activeTab', value: Tab): void
}>()

const brokenAvatar = ref(false)

watch(
  () => userProfile.value.avatarUrl,
  () => {
    brokenAvatar.value = false
  }
)

const tabs: { id: Tab; label: string }[] = [
  { id: 'shop', label: 'Магазин' },
  { id: 'library', label: 'Бібліотека' },
  { id: 'community', label: 'Спільнота' },
  { id: 'friends', label: 'Друзі' },
  { id: 'profile', label: 'Профіль' },
]
</script>

<template>
  <header class="top-nav">
    <button
      type="button"
      class="brand-btn"
      aria-label="Void-K"
      @click="emit('update:activeTab', 'shop')"
    >
      <img
        :src="`${import.meta.env.BASE_URL}assets/logo-k6UXNwfh.png`"
        alt="Void-K"
        class="brand-logo"
        @error="($event.target as HTMLImageElement).style.display = 'none'"
      />
      <span class="brand-text">K</span>
    </button>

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
     

      <button
        type="button"
        class="avatar-btn"
        :title="userProfile.nickname"
        @click="emit('update:activeTab', 'profile')"
      >
        <img
          v-if="userProfile.avatarUrl && !brokenAvatar"
          :src="userProfile.avatarUrl"
          :alt="userProfile.nickname"
          class="avatar-img"
          @error="brokenAvatar = true"
        />
        <span v-else class="avatar-fallback">VK</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.top-nav {
  width: 100%;
  min-height: 64px;
  padding: 10px 18px;
  background: #140c26;
  border-bottom: 1px solid #28194a;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.brand-btn {
  flex-shrink: 0;
  background: transparent;
  border: none;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.brand-logo {
  height: 36px;
  width: auto;
  display: block;
}

.brand-text {
  color: #d946ef;
  font-size: 28px;
  font-weight: 800;
  line-height: 1;
}

.nav-links {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 10px;
  overflow-x: auto;
}

.nav-btn {
  flex-shrink: 0;
  white-space: nowrap;
  background: #6828d8;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.nav-btn.active {
  background: #9b4dff;
  outline: 1px solid #e0ccff;
}

.user-panel {
  flex-shrink: 0;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 10px;
}

.balance-box {
  white-space: nowrap;
  background: #6828d8;
  color: #ffffff;
  border-radius: 6px;
  padding: 10px 14px;
  font-size: 14px;
  font-weight: 700;
}

.avatar-btn {
  width: 44px;
  height: 44px;
  padding: 0;
  border: 2px solid #9b4dff;
  border-radius: 8px;
  overflow: hidden;
  background: #1f1338;
  cursor: pointer;
  flex-shrink: 0;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.avatar-fallback {
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
}
</style>
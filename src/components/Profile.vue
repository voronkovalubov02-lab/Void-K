<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { userProfile as profile } from '../useProfile'

type ProfileTab = 'overview' | 'stats' | 'achievements' | 'media' | 'settings'

interface RecentGame {
  id: number
  title: string
  unlocked: number
  total: number
  hours: number
  coverUrl?: string
}

interface RareAchievement {
  id: number
  title: string
  game: string
  rarity: string
  iconUrl?: string
}

interface ProfileMediaPost {
  id: number
  type: 'screenshot' | 'post'
  title: string
  imageUrl?: string
}

const activeTab = ref<ProfileTab>('overview')
const isEditing = ref(false)
const brokenAvatar = ref(false)
const brokenCovers = ref<Record<number, boolean>>({})
const brokenBadges = ref<Record<number, boolean>>({})
const signedOut = ref(false)

watch(
  () => profile.value.avatarUrl,
  () => {
    brokenAvatar.value = false
  }
)

const sidebarTabs: { id: ProfileTab; label: string }[] = [
  { id: 'overview', label: 'Огляд' },
  { id: 'stats', label: 'Ігри та статистика' },
  { id: 'achievements', label: 'Досягнення' },
  { id: 'media', label: 'Скріншоти та пости' },
  { id: 'settings', label: 'Налаштування' },
]

const recentGames = ref<RecentGame[]>([
  {
    id: 1,
    title: 'Helldivers 2',
    unlocked: 23,
    total: 40,
    hours: 68,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Nd_Dh4kSJ8pa0VPhnDm4JT1tWW9nCn1vdKsmkIjH1A&s=10',
  },
  {
    id: 2,
    title: 'Valheim',
    unlocked: 30,
    total: 80,
    hours: 112,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Qy6eB99FgO8fDwwCPmkPGACDOneSRvcEnIb9fxnhzw&s=10',
  },
  {
    id: 3,
    title: "Baldur's Gate 3",
    unlocked: 19,
    total: 54,
    hours: 84,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3tn3SdIqH1CGbkd4vbyzudIfEOPkoXHvq-z73JSlCUQ&s=10',
  },
])

const rareAchievements = ref<RareAchievement[]>([
  { id: 1, title: 'Недоторканний', game: 'Helldivers 2', rarity: '1.8%' },
  { id: 2, title: 'Володар боліт', game: 'Valheim', rarity: '3.4%' },
  { id: 3, title: 'Честь авантюриста', game: "Baldur's Gate 3", rarity: '4.1%' },
  { id: 4, title: 'Нічний рейд', game: 'Darkest Dungeon', rarity: '5.2%' },
  { id: 5, title: 'Колекціонер', game: 'Resident Evil 2', rarity: '6.0%' },
])

const userPosts = ref<ProfileMediaPost[]>([
  {
    id: 1,
    type: 'screenshot',
    title: 'Екстракшн на останній секунді',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU_KiksrFsnGbyyt3W3WiEeLChTLARC41_qQFDRp0EQg&s=10',
  },
  {
    id: 2,
    type: 'post',
    title: 'Зібрали паті на 4 гравці — найчистіший забіг за тиждень.',
  },
])

const totalHours = computed(() =>
  recentGames.value.reduce((sum, g) => sum + g.hours, 0)
)

const totalUnlocked = computed(() =>
  recentGames.value.reduce((sum, g) => sum + g.unlocked, 0)
)

function progressPercent(game: RecentGame) {
  if (!game.total) return 0
  return Math.min(100, Math.round((game.unlocked / game.total) * 100))
}

function toggleEdit() {
  isEditing.value = !isEditing.value
}

function signOut() {
  signedOut.value = true
}

function signBackIn() {
  signedOut.value = false
}
</script>

<template>
  <section class="profile-page">
    <aside class="sidebar">
      <button
        v-for="tab in sidebarTabs"
        :key="tab.id"
        type="button"
        class="tab-btn"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>

      <button type="button" class="tab-btn logout-btn" @click="signOut">
        Вийти з акаунту
      </button>
    </aside>

    <div v-if="signedOut" class="signed-out-box">
      <div class="signed-out-title">Ви вийшли з акаунту</div>
      <button type="button" class="edit-btn" @click="signBackIn">Увійти знову</button>
    </div>

    <div v-else class="profile-content">
      <header class="profile-banner">
        <div class="avatar-box">
          <img
            v-if="profile.avatarUrl && !brokenAvatar"
            :src="profile.avatarUrl"
            :alt="profile.nickname"
            class="avatar-img"
            loading="lazy"
            @error="brokenAvatar = true"
          />
          <span v-else class="avatar-fallback">АВА</span>
        </div>

        <div class="profile-info">
          <template v-if="!isEditing">
            <h1 class="nickname">{{ profile.nickname }}</h1>
            <p class="bio">{{ profile.bio }}</p>
          </template>

          <div v-else class="edit-fields">
            <input
              v-model="profile.nickname"
              type="text"
              class="edit-input"
              placeholder="Нікнейм"
            />
            <input
              v-model="profile.bio"
              type="text"
              class="edit-input"
              placeholder="Опис профілю"
            />
            <input
              v-model="profile.avatarUrl"
              type="text"
              class="edit-input"
              placeholder="URL аватарки"
            />
          </div>
        </div>

        <button type="button" class="edit-btn" @click="toggleEdit">
          {{ isEditing ? 'Зберегти' : 'Редагувати профіль' }}
        </button>
      </header>

      <template v-if="activeTab === 'overview'">
        <div class="overview-grid">
          <section class="panel activity-panel">
            <h2 class="section-title">Остання активність</h2>

            <div class="activity-list">
              <article v-for="game in recentGames" :key="game.id" class="activity-card">
                <div class="game-thumb">
                  <img
                    v-if="game.coverUrl && !brokenCovers[game.id]"
                    :src="game.coverUrl"
                    :alt="game.title"
                    class="thumb-img"
                    loading="lazy"
                    @error="brokenCovers[game.id] = true"
                  />
                  <span v-else class="thumb-fallback">{{ game.title.slice(0, 2) }}</span>
                </div>

                <div class="activity-meta">
                  <div class="game-title">{{ game.title }}</div>
                  <div class="achievement-count">{{ game.unlocked }}/{{ game.total }}</div>
                  <div class="progress-track">
                    <div
                      class="progress-fill"
                      :style="{ width: `${progressPercent(game)}%` }"
                    ></div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section class="panel rare-panel">
            <h2 class="section-title">
              Самі рідкі<br />
              <strong>Досягнення</strong>
            </h2>

            <div class="rare-list">
              <div v-for="item in rareAchievements" :key="item.id" class="rare-item">
                <img
                  v-if="item.iconUrl && !brokenBadges[item.id]"
                  :src="item.iconUrl"
                  :alt="item.title"
                  class="rare-icon"
                  @error="brokenBadges[item.id] = true"
                />
                <div class="rare-texts">
                  <span class="rare-name">{{ item.title }}</span>
                  <span class="rare-sub">{{ item.game }} · {{ item.rarity }}</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </template>

      <section v-else-if="activeTab === 'stats'" class="panel">
        <h2 class="section-title">Ігри та статистика</h2>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">{{ recentGames.length }}</div>
            <div class="stat-label">Активних ігор</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ totalHours }} год</div>
            <div class="stat-label">Усього в грі</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ totalUnlocked }}</div>
            <div class="stat-label">Відкрито досягнень</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">Рівень {{ profile.level }}</div>
            <div class="stat-label">Рівень акаунту</div>
          </div>
        </div>
      </section>

      <section v-else-if="activeTab === 'achievements'" class="panel">
        <h2 class="section-title">Усі досягнення</h2>
        <div class="rare-list">
          <div v-for="item in rareAchievements" :key="item.id" class="rare-item">
            <div class="rare-texts">
              <span class="rare-name">{{ item.title }}</span>
              <span class="rare-sub">{{ item.game }} · Рідкість {{ item.rarity }}</span>
            </div>
          </div>
        </div>
      </section>

      <section v-else-if="activeTab === 'media'" class="panel">
        <h2 class="section-title">Скріншоти та пости</h2>
        <div class="media-grid">
          <article v-for="entry in userPosts" :key="entry.id" class="media-card">
            <img
              v-if="entry.imageUrl"
              :src="entry.imageUrl"
              :alt="entry.title"
              class="media-img"
              loading="lazy"
            />
            <div class="media-title">{{ entry.title }}</div>
          </article>
        </div>
      </section>

      <section v-else class="panel">
        <h2 class="section-title">Налаштування профілю</h2>
        <div class="settings-list">
          <label class="setting-row">
            <input v-model="profile.publicProfile" type="checkbox" />
            <span>Публічний профіль</span>
          </label>
          <label class="setting-row">
            <input v-model="profile.showActivity" type="checkbox" />
            <span>Показувати останню активність</span>
          </label>
          <div class="setting-row">
            <span>Регіон: {{ profile.region }}</span>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.profile-page { display: flex; flex: 1; width: 100%; min-height: calc(100dvh - 64px); background: #0b0714; color: #fff; }
.sidebar { width: 230px; flex-shrink: 0; background: #120c22; border-right: 1px solid #23193d; padding: 18px 14px; display: flex; flex-direction: column; gap: 14px; }
.tab-btn { background: #6828d8; color: #fff; border: none; border-radius: 4px; padding: 18px 12px; font-size: 15px; font-weight: 700; cursor: pointer; text-align: center; }
.tab-btn.active { background: #9b4dff; outline: 1px solid #e0ccff; }
.logout-btn { margin-top: auto; }
.profile-content { flex: 1; min-width: 0; width: 100%; padding: 18px 22px; display: flex; flex-direction: column; gap: 18px; }
.profile-banner { background: #7c43c9; border-radius: 4px; padding: 18px 22px; display: flex; align-items: center; gap: 22px; }
.avatar-box { width: 112px; height: 112px; flex-shrink: 0; background: #d9d9d9; border-radius: 4px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.avatar-img, .thumb-img, .media-img, .rare-icon { width: 100%; height: 100%; object-fit: cover; display: block; }
.rare-icon { width: 34px; height: 34px; border-radius: 4px; }
.avatar-fallback, .thumb-fallback { color: #120c22; font-weight: 700; }
.avatar-fallback { font-size: 26px; }
.thumb-fallback { font-size: 20px; }
.profile-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.nickname { margin: 0; font-size: 28px; font-weight: 600; }
.bio { margin: 0; font-size: 16px; color: #f3ecff; }
.edit-fields { display: flex; flex-direction: column; gap: 8px; max-width: 460px; }
.edit-input { background: #1c1236; color: #fff; border: 1px solid #d5c2ff; border-radius: 4px; padding: 8px 10px; font-size: 14px; outline: none; }
.edit-btn { margin-left: auto; background: #9b4dff; color: #fff; border: none; border-radius: 4px; padding: 12px 18px; font-size: 15px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.overview-grid { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(240px, 1fr); gap: 18px; }
.panel { background: #181028; border: 1px solid #2b1d4d; border-radius: 4px; padding: 18px; display: flex; flex-direction: column; gap: 14px; }
.section-title { margin: 0; text-align: center; font-size: 22px; font-weight: 500; line-height: 1.25; }
.activity-list { display: flex; flex-direction: column; gap: 16px; }
.activity-card { background: #7742c4; border-radius: 4px; padding: 16px 18px; display: flex; align-items: center; gap: 18px; }
.game-thumb { width: 78px; height: 78px; flex-shrink: 0; background: #d9d9d9; border-radius: 4px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.activity-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.game-title { font-size: 20px; font-weight: 500; }
.achievement-count { font-size: 24px; font-weight: 700; }
.progress-track { width: 100%; height: 24px; background: #211436; border-radius: 2px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg, #7e3af2 0%, #9b4dff 100%); }
.rare-list { display: flex; flex-direction: column; gap: 12px; }
.rare-item { background: #7742c4; border-radius: 4px; padding: 12px 14px; min-height: 54px; display: flex; align-items: center; gap: 12px; }
.rare-texts { display: flex; flex-direction: column; gap: 2px; }
.rare-name { font-size: 15px; font-weight: 700; }
.rare-sub { font-size: 12px; color: #efe7ff; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
.stat-card { background: #7742c4; border-radius: 4px; padding: 18px; text-align: center; }
.stat-value { font-size: 24px; font-weight: 700; }
.stat-label { margin-top: 6px; font-size: 13px; color: #efe7ff; }
.media-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.media-card { background: #241742; border-radius: 4px; overflow: hidden; display: flex; flex-direction: column; }
.media-img { height: 180px; }
.media-title { padding: 12px; font-size: 14px; }
.settings-list { display: flex; flex-direction: column; gap: 12px; }
.setting-row { display: flex; align-items: center; gap: 10px; font-size: 15px; }
.signed-out-box { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 32px; }
.signed-out-title { font-size: 22px; font-weight: 700; }
@media (max-width: 1024px) { .overview-grid { grid-template-columns: 1fr; } .profile-banner { flex-wrap: wrap; } .edit-btn { margin-left: 0; } }
@media (max-width: 720px) { .profile-page { flex-direction: column; } .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; border-right: none; border-bottom: 1px solid #23193d; gap: 8px; } .tab-btn { flex: 1 1 140px; padding: 12px 10px; font-size: 13px; } .logout-btn { margin-top: 0; } .profile-content { padding: 12px; } .activity-card { flex-direction: column; text-align: center; } }
</style>
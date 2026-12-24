<script setup lang="ts">
import { computed, ref } from 'vue'

type FriendsTab = 'all' | 'requests' | 'chats' | 'search' | 'blocked'
interface FriendItem { id: number; name: string; status: 'online' | 'ingame' | 'offline'; game?: string; avatarUrl?: string; tab: Exclude<FriendsTab, 'search'> }
interface GroupServer { id: number; name: string; iconUrl?: string; unread?: number; members: string[] }
interface ChatMessage { id: number; sender: 'me' | 'them'; text: string; time: string }

const AVATARS = {
  vortex: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8GI45QS3DnQU-ylHJxOwH1rRbBL3-6ccw_IR_aOlSIg&s',
  grimnir: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvJx-bzrRVHhsmZqXtfpbwKnslc18e77dyvgPiRIzhAQ&s',
  kira: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYyq2L_Sm5EqdlYDC1PaEWUqzJgJE19Pac0f1VXqDCwA&s=10',
  modMaker: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCCh733kD581LKiHDFiITn8gKRgSIUHS4a_J8qFpEITA&s=10',
  democratizer: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH6cJNStInOxEdXMNUFFNco7FNnxiQbF6f0ZQIA8exiA&s=10',
  orbital: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqW2QYL4xCavvpiJN43NFJ6tzZKELRbJeFJSRC1r36mA&s=10',
  pingCarry: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHuNDYI374REtCiQU_BbACvNDvPM0UxLfTPQzyhUjxMg&s=10',
  notch: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZJIDAcrtjNRWoC7qwTvn8BHhslVnmjJ25wPTUVZlf3w&s=10',
}

const activeTab = ref<FriendsTab>('all')
const searchQuery = ref('')
const draftMessage = ref('')
const newGroupName = ref('')
const selectedFriendId = ref<number>(1)
const selectedGroupId = ref<number>(101)
const brokenAvatars = ref<Record<number, boolean>>({})
const brokenGroupIcons = ref<Record<number, boolean>>({})

const sidebarTabs: { id: FriendsTab; label: string }[] = [
  { id: 'all', label: 'Усі друзі' }, { id: 'requests', label: 'Заявки' },
  { id: 'chats', label: 'Чати' }, { id: 'search', label: 'Пошук гравців' },
  { id: 'blocked', label: 'Чорний список' },
]

const friends = ref<FriendItem[]>([
  { id: 1, name: 'vortex', status: 'ingame', game: 'Valheim', avatarUrl: AVATARS.vortex, tab: 'all' },
  { id: 2, name: 'Kira', status: 'online', avatarUrl: AVATARS.kira, tab: 'all' },
  { id: 3, name: 'Grimnir', status: 'ingame', game: 'Valheim', avatarUrl: AVATARS.grimnir, tab: 'all' },
  { id: 4, name: 'Notch', status: 'offline', avatarUrl: AVATARS.notch, tab: 'all' },
  { id: 5, name: 'ModMaker', status: 'online', avatarUrl: AVATARS.modMaker, tab: 'requests' },
  { id: 6, name: 'ping_carry', status: 'offline', avatarUrl: AVATARS.pingCarry, tab: 'requests' },
  { id: 7, name: 'Orbital500', status: 'online', avatarUrl: AVATARS.orbital, tab: 'chats' },
  { id: 8, name: 'Демократизатор', status: 'offline', avatarUrl: AVATARS.democratizer, tab: 'blocked' },
])

const groups = ref<GroupServer[]>([
  { id: 101, name: 'Helldivers Squad', iconUrl: AVATARS.democratizer, unread: 4, members: ['Демократизатор', 'Kira', 'Orbital500'] },
  { id: 102, name: 'Valheim Base', iconUrl: AVATARS.vortex, unread: 0, members: ['vortex', 'Grimnir'] },
  { id: 103, name: 'Void Mods', iconUrl: AVATARS.modMaker, unread: 12, members: ['ModMaker', 'Notch'] },
])

const chats = ref<Record<number, ChatMessage[]>>({
  1: [
    { id: 1, sender: 'them', text: 'Го ввечері дропнути пару місій?', time: '21:10' },
    { id: 2, sender: 'me', text: 'Да, заходжу через 10 хвилин', time: '21:12' },
  ],
  2: [{ id: 1, sender: 'them', text: 'Бачила твій скрін у спільноті — топ.', time: '19:40' }],
})

const groupChats = ref<Record<number, ChatMessage[]>>({
  101: [{ id: 1, sender: 'them', text: 'Хто сьогодні на 8-му складність?', time: '20:50' }],
  102: [{ id: 1, sender: 'them', text: 'Побудував новий порт біля болота.', time: '18:15' }],
  103: [{ id: 1, sender: 'them', text: 'Залив новий фікс UI у воркшоп.', time: '17:05' }],
})

const visibleFriends = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return friends.value.filter((f) => (!q || f.name.toLowerCase().includes(q)) && (activeTab.value === 'search' || f.tab === activeTab.value))
})
const activeFriend = computed(() => friends.value.find((f) => f.id === selectedFriendId.value) ?? visibleFriends.value[0] ?? friends.value[0])
const activeGroup = computed(() => groups.value.find((g) => g.id === selectedGroupId.value) ?? groups.value[0])
const activeMessages = computed(() => (activeTab.value === 'chats' ? (activeGroup.value ? groupChats.value[activeGroup.value.id] ?? [] : []) : (activeFriend.value ? chats.value[activeFriend.value.id] ?? [] : [])))

const nowTime = () => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

function selectGroup(id: number) {
  selectedGroupId.value = id
  const g = groups.value.find((x) => x.id === id)
  if (g) g.unread = 0
}

function createGroup() {
  const name = newGroupName.value.trim()
  if (!name) return
  const id = Date.now()
  groups.value.push({ id, name, unread: 0, members: ['Ти'] })
  groupChats.value[id] = []
  selectedGroupId.value = id
  newGroupName.value = ''
}

function pushMsg(text: string, time = nowTime()) {
  if (activeTab.value === 'chats' && activeGroup.value) {
    const id = activeGroup.value.id
    ;(groupChats.value[id] ??= []).push({ id: Date.now(), sender: 'me', text, time })
    return
  }
  if (!activeFriend.value) return
  const id = activeFriend.value.id
  ;(chats.value[id] ??= []).push({ id: Date.now(), sender: 'me', text, time })
}

function sendMessage() {
  const text = draftMessage.value.trim()
  if (!text) return
  pushMsg(text)
  draftMessage.value = ''
}
</script>

<template>
  <section class="friends-page">
    <aside class="sidebar">
      <button v-for="t in sidebarTabs" :key="t.id" type="button" class="tab-btn" :class="{ active: activeTab === t.id }" @click="activeTab = t.id">{{ t.label }}</button>
    </aside>

    <div v-if="activeTab === 'chats'" class="servers-rail">
      <button v-for="g in groups" :key="g.id" type="button" class="server-btn" :class="{ active: activeGroup?.id === g.id }" :title="g.name" @click="selectGroup(g.id)">
        <img v-if="g.iconUrl && !brokenGroupIcons[g.id]" :src="g.iconUrl" :alt="g.name" class="server-img" @error="brokenGroupIcons[g.id] = true" />
        <span v-else class="server-initial">{{ g.name.slice(0, 2).toUpperCase() }}</span>
        <span v-if="g.unread" class="unread-badge">{{ g.unread }}</span>
      </button>
      <form class="create-group-box" @submit.prevent="createGroup">
        <input v-model="newGroupName" type="text" class="group-name-input" placeholder="Назва групи" />
        <button type="submit" class="server-add-btn" title="Створити групу">+</button>
      </form>
    </div>

    <div v-else class="friends-panel">
      <input v-model="searchQuery" type="text" class="search-input" placeholder="Пошук" />
      <div class="friends-list">
        <button v-for="f in visibleFriends" :key="f.id" type="button" class="friend-item" :class="{ active: activeFriend?.id === f.id }" @click="selectedFriendId = f.id">
          <div class="friend-avatar">
            <img v-if="f.avatarUrl && !brokenAvatars[f.id]" :src="f.avatarUrl" :alt="f.name" class="avatar-img" @error="brokenAvatars[f.id] = true" />
            <span v-else class="avatar-fallback">{{ f.name.charAt(0).toUpperCase() }}</span>
          </div>
          <div class="friend-info">
            <span class="friend-name">{{ f.name }}</span>
            <span class="friend-status">{{ f.game || (f.status === 'online' ? 'В мережі' : 'Не в мережі') }}</span>
          </div>
        </button>
        <div v-if="visibleFriends.length === 0" class="empty-list">Нікого не знайдено</div>
      </div>
    </div>

    <div class="chat-area">
      <header class="chat-header">
        <div class="chat-title">
          {{ activeTab === 'chats' && activeGroup ? `${activeGroup.name} (${activeGroup.members.length})` : activeFriend ? `${activeFriend.name} — діалог` : 'Оберіть гравця' }}
        </div>
        <div class="chat-actions">
          <button type="button" class="action-btn" @click="pushMsg('Виклик розпочато...', 'зараз')">Дзвінок</button>
          <button type="button" class="action-btn">Налаштування</button>
        </div>
      </header>
      <div class="messages-list">
        <div v-for="m in activeMessages" :key="m.id" class="message-bubble" :class="m.sender">
          <div class="message-text">{{ m.text }}</div>
          <div class="message-time">{{ m.time }}</div>
        </div>
        <div v-if="activeMessages.length === 0" class="chat-empty">Повідомлень поки немає — напиши першим.</div>
      </div>
      <form class="chat-input-bar" @submit.prevent="sendMessage">
        <input v-model="draftMessage" type="text" class="message-input" placeholder="Написати повідомлення..." />
        <button type="submit" class="send-btn">Надіслати</button>
      </form>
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
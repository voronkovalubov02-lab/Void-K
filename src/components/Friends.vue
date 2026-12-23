<script setup lang="ts">
import { computed, ref } from 'vue'

interface Friend {
  id: number
  name: string
  status: 'online' | 'in-game' | 'offline'
  activity: string
  avatarUrl?: string
}

const filter = ref<'all' | 'online'>('all')
const query = ref('')
const inviteNick = ref('')
const brokenAvatars = ref<Record<number, boolean>>({})

const friends = ref<Friend[]>([
  {
    id: 1,
    name: 'Nyx',
    status: 'in-game',
    activity: 'У грі: Dont Starve Together',
  },
  {
    id: 2,
    name: 'Kira',
    status: 'online',
    activity: 'В мережі',
  },
  {
    id: 3,
    name: 'Riven',
    status: 'offline',
    activity: 'Був у мережі 2 год тому',
  },
])

const visibleFriends = computed(() =>
  friends.value.filter((f) => {
    const matchStatus = filter.value === 'all' || f.status !== 'offline'
    const matchQuery = f.name.toLowerCase().includes(query.value.trim().toLowerCase())
    return matchStatus && matchQuery
  })
)

function addFriend() {
  const nick = inviteNick.value.trim()
  if (!nick) return

  friends.value.unshift({
    id: Date.now(),
    name: nick,
    status: 'online',
    activity: 'Запрошення надіслано',
  })
  inviteNick.value = ''
}
</script>

<template>
  <section class="friends-page">
    <header class="friends-bar">
      <div class="filter-group">
        <button
          type="button"
          class="filter-btn"
          :class="{ active: filter === 'all' }"
          @click="filter = 'all'"
        >
          Усі ({{ friends.length }})
        </button>
        <button
          type="button"
          class="filter-btn"
          :class="{ active: filter === 'online' }"
          @click="filter = 'online'"
        >
          Онлайн
        </button>
      </div>

      <div class="right-controls">
        <input
          v-model="query"
          type="text"
          class="ctrl-input"
          placeholder="Пошук друга..."
        />
        <form class="invite-form" @submit.prevent="addFriend">
          <input
            v-model="inviteNick"
            type="text"
            class="ctrl-input"
            placeholder="Нікнейм для додавання"
          />
          <button type="submit" class="add-btn">Додати</button>
        </form>
      </div>
    </header>

    <div class="friends-grid">
      <article v-for="friend in visibleFriends" :key="friend.id" class="friend-card">
        <div class="avatar">
          <img
            v-if="friend.avatarUrl && !brokenAvatars[friend.id]"
            :src="friend.avatarUrl"
            :alt="friend.name"
            class="avatar-img"
            @error="brokenAvatars[friend.id] = true"
          />
          <span v-else>{{ friend.name.slice(0, 2).toUpperCase() }}</span>
        </div>

        <div class="friend-info">
          <div class="friend-name">{{ friend.name }}</div>
          <div class="friend-activity" :class="friend.status">{{ friend.activity }}</div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.friends-page {
  width: 100%;
  flex: 1;
  min-width: 0;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: #0b0714;
  color: #ffffff;
}

.friends-bar {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.filter-group,
.right-controls,
.invite-form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.filter-btn {
  background: #1a1130;
  color: #ffffff;
  border: 1px solid #352360;
  border-radius: 6px;
  padding: 9px 14px;
  font-weight: 600;
  cursor: pointer;
}

.filter-btn.active {
  background: #7c3aed;
  border-color: #c4b5fd;
}

.ctrl-input {
  background: #1a1130;
  color: #ffffff;
  border: 1px solid #352360;
  border-radius: 6px;
  padding: 9px 12px;
  font-size: 14px;
  outline: none;
}

.add-btn {
  background: #7c3aed;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 9px 16px;
  font-weight: 700;
  cursor: pointer;
}

.friends-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

.friend-card {
  min-width: 0;
  background: #181028;
  border: 1px solid #2d1e50;
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.avatar {
  width: 52px;
  height: 52px;
  border-radius: 8px;
  background: #6828d8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
  overflow: hidden;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.friend-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.friend-name {
  font-size: 16px;
  font-weight: 700;
}

.friend-activity {
  font-size: 13px;
  color: #cbd5e1;
}

.friend-activity.online {
  color: #4ade80;
}

.friend-activity.in-game {
  color: #c084fc;
}
</style>
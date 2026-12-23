<script setup lang="ts">
import { computed, ref } from 'vue'
import logoUrl from '../assets/logo.png'

interface GameItem {
  id: number
  title: string
  genre: string
  price: string
  tag: 'new' | 'popular' | 'beta' | 'wishlist' | 'gift'
  badge?: string
  cover: string
}

const searchQuery = ref('')
const selectedGenre = ref<string | null>(null)
const activeFilter = ref<'all' | 'new' | 'popular' | 'beta' | 'wishlist' | 'gift'>('all')
const brokenCovers = ref<Record<number, boolean>>({})

const genres = [
  'РПГ', 'Виживалки', 'Пісочниці', 'Хардкор', 'Інді', 'Романтика', 'Шутери',
  'Стратегії', 'Хоррор', 'Кооператив', 'Гонки', 'Симулятори', 'Екшен', 'Сюжетні',
]

const filterButtons: { id: typeof activeFilter.value; label: string }[] = [
  { id: 'all', label: 'Усе' },
  { id: 'new', label: 'Новинки' },
  { id: 'popular', label: 'Найпопулярніше' },
  { id: 'beta', label: 'Ще не вийшли, але мають бета-тест' },
  { id: 'wishlist', label: 'Вішліст' },
  { id: 'gift', label: 'Подарунок другу' },
]

const games: GameItem[] = [
  { id: 1, title: 'Grand Theft Auto V', genre: 'Екшен', price: '1 299 ₸', tag: 'popular', badge: 'ТОП', cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxUUiyZ2-V_ahd4U4xjzEPnZROuacweIeVanqDosrQNQ&s=10' },
  { id: 2, title: 'Valheim', genre: 'Виживалки', price: '990 ₸', tag: 'popular', badge: 'ХІТ', cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Qy6eB99FgO8fDwwCPmkPGACDOneSRvcEnIb9fxnhzw&s=10' },
  { id: 3, title: "Baldur's Gate 3", genre: 'РПГ', price: '1 850 ₸', tag: 'new', badge: 'NEW', cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3tn3SdIqH1CGbkd4vbyzudIfEOPkoXHvq-z73JSlCUQ&s=10' },
  { id: 4, title: 'Counter-Strike 2', genre: 'Шутери', price: '1 490 ₸', tag: 'popular', badge: 'СПОНСОР', cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYydQaKze7GVUB7pMeWK3y3MoaSoGJ4QIDAs8Qw9P01w&s=10' },
  { id: 5, title: 'Darkest Dungeon', genre: 'Хардкор', price: '750 ₸', tag: 'beta', badge: 'BETA', cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYdZgDbPo349cTbf0iYxyGHIuhsPBbO9QAqd2Yw27Xow&s=10' },
  { id: 6, title: 'Minecraft', genre: 'Пісочниці', price: '620 ₸', tag: 'wishlist', cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREPZlTnbiICEOVa7qm_djlgy_9HqJy57FfInvVKg_P9A&s=10' },
  { id: 7, title: 'Resident Evil 2', genre: 'Хоррор', price: '540 ₸', tag: 'new', cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdGj9N7zkTxC3E5ZNLgohrWgaw8bOQXchXWMLdW2KUOg&s=10' },
  { id: 8, title: 'Helldivers 2', genre: 'Кооператив', price: '890 ₸', tag: 'gift', cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Nd_Dh4kSJ8pa0VPhnDm4JT1tWW9nCn1vdKsmkIjH1A&s=10' },
]

const filteredGames = computed(() => games.filter((g) => {
  const q = searchQuery.value.trim().toLowerCase()
  const matchQ = !q || g.title.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q)
  return matchQ && (!selectedGenre.value || g.genre === selectedGenre.value) && (activeFilter.value === 'all' || g.tag === activeFilter.value)
}))

const toggleGenre = (genre: string) => {
  selectedGenre.value = selectedGenre.value === genre ? null : genre
}
</script>

<template>
  <section class="shop-page">
    <aside class="sidebar">
      <input v-model="searchQuery" type="text" class="search-input" placeholder="Пошук..." />
      <div class="sidebar-title">Жанри</div>
      <div class="genres-grid">
        <button v-for="genre in genres" :key="genre" type="button" class="genre-btn" :class="{ active: selectedGenre === genre }" @click="toggleGenre(genre)">{{ genre }}</button>
      </div>
      <div class="filter-list">
        <button v-for="item in filterButtons" :key="item.id" type="button" class="filter-btn" :class="{ active: activeFilter === item.id }" @click="activeFilter = item.id">{{ item.label }}</button>
      </div>
      <div class="sidebar-footer">
        <img :src="logoUrl" alt="Void K" class="footer-logo" />
        <div><div class="footer-brand">Void</div><div class="footer-sub">Все для користувачів</div></div>
      </div>
    </aside>
    <div class="shop-content">
      <div class="cards-grid">
        <article v-for="game in filteredGames" :key="game.id" class="game-card">
          <div class="card-cover">
            <span v-if="game.badge" class="card-badge">{{ game.badge }}</span>
            <img v-if="game.cover && !brokenCovers[game.id]" :src="game.cover" :alt="game.title" class="card-img" loading="lazy" @error="brokenCovers[game.id] = true" />
            <div v-else class="card-fallback">{{ game.title }}</div>
          </div>
          <div class="card-meta">
            <div class="card-title">{{ game.title }}</div>
            <div class="card-bottom"><span>{{ game.genre }}</span><span class="card-price">{{ game.price }}</span></div>
          </div>
        </article>
      </div>
      <div v-if="filteredGames.length === 0" class="empty-state">Нічого не знайдено — скинь фільтр або пошук.</div>
    </div>
  </section>
</template>

<style scoped>
.shop-page { display: flex; flex: 1; min-height: calc(100dvh - 64px); background: #0b0714; color: #fff; overflow-x: hidden; }
.sidebar { width: 250px; flex-shrink: 0; background: #120c22; border-right: 1px solid #23193d; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
.search-input { width: 100%; background: #1c1236; color: #fff; border: 1px solid #4a2d82; border-radius: 6px; padding: 10px 12px; font-size: 14px; outline: none; }
.search-input::placeholder { color: #8f7ab8; }
.search-input:focus { border-color: #7e3af2; }
.sidebar-title { text-align: center; font-size: 15px; font-weight: 600; color: #e6dcff; }
.genres-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; }
.genre-btn { background: #6828d8; color: #fff; border: none; border-radius: 2px; padding: 7px 6px; font-size: 11px; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.genre-btn.active { background: #9b6bff; font-weight: 700; }
.filter-list { display: flex; flex-direction: column; gap: 6px; }
.filter-btn { background: #6828d8; color: #fff; border: none; border-radius: 3px; padding: 9px 10px; font-size: 12px; font-weight: 600; cursor: pointer; }
.filter-btn.active { background: #7e3af2; outline: 1px solid #d5c2ff; }
.sidebar-footer { margin-top: auto; padding-top: 12px; display: flex; align-items: center; gap: 10px; }
.footer-logo { width: 44px; height: 44px; object-fit: contain; border-radius: 6px; background: #0b0714; }
.footer-brand { font-size: 13px; font-weight: 700; color: #b58cff; }
.footer-sub { font-size: 11px; color: #9d7be0; }
.shop-content { flex: 1; min-width: 0; padding: 18px 22px; }
.cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 16px; }
.game-card { background: #160f2b; border: 1px solid #2b1d4d; border-radius: 4px; overflow: hidden; display: flex; flex-direction: column; }
.card-cover { position: relative; aspect-ratio: 3 / 4; width: 100%; background: #100a1f; overflow: hidden; display: flex; align-items: center; justify-content: center; padding: 6px; }
.card-badge { position: absolute; top: 8px; left: 8px; z-index: 2; background: rgba(11, 7, 20, 0.9); color: #e6dcff; font-size: 10px; font-weight: 700; padding: 3px 7px; border-radius: 3px; }
.card-img { width: 100%; height: 100%; object-fit: contain; display: block; }
.card-fallback { padding: 16px; text-align: center; color: #cbb8ff; font-size: 14px; font-weight: 600; }
.card-meta { padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; margin-top: auto; }
.card-title { font-size: 14px; font-weight: 700; }
.card-bottom { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: #cbb8ff; }
.card-price { color: #fff; font-weight: 700; }
.empty-state { margin-top: 36px; text-align: center; color: #b8a3eb; font-size: 15px; }
@media (max-width: 720px) {
  .shop-page { flex-direction: column; }
  .sidebar { width: 100%; border-right: none; border-bottom: 1px solid #23193d; }
  .filter-list { flex-direction: row; flex-wrap: wrap; }
  .filter-btn { flex: 1 1 150px; }
  .cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
}
</style>
<script setup lang="ts">
import { computed, ref } from 'vue'

interface Game {
  id: number
  title: string
  playtime: string
  installed: boolean
  image: string
}

const searchQuery = ref('')
const selectedGameId = ref<number | null>(1)
const brokenCovers = ref<Record<number, boolean>>({})

const games = ref<Game[]>([
  { id: 1, title: 'Sifu', playtime: '34.5 год.', installed: true, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh8nmmTaL48VyMaerIR5YdPBytuip7_g8XuLfJbxnVwQ&s=10' },
  { id: 2, title: 'Hearts of Iron IV', playtime: '112 год.', installed: true, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRneih42PlJ6KdG0prG8g9bykUfmD7dg4p2R2a9bR6S-g&s=10' },
  { id: 3, title: 'Sleeping Dogs', playtime: '12.4 год.', installed: true, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa_Zt3wyXVn78mC4Lxcci-sRSzpb-e7Jwr9F7Kinv8lQ&s=10' },
  { id: 4, title: 'Command & Conquer: Generals — Zero Hour', playtime: '8.2 год.', installed: false, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa17Trf3rXBtEhOONXRbp1E0Vo7RWImqVmsXE3yW0qVQ&s=10' },
  { id: 5, title: 'Dont Starve Together', playtime: '45.1 год.', installed: true, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIOQ016kjt7tK3wFuche0X-R5LY0QFvUB3P0rDV-zZqA&s=10' },
  { id: 6, title: 'Forts', playtime: '3.6 год.', installed: false, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJtjUsnGtPsSvg4xzYNF7gXqcHEjhatHzTxllgGL-f1g&s=10' },
  { id: 7, title: 'Total War: Warhammer III', playtime: '19.0 год.', installed: true, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXsomdctqjRRI6aDDXnqfUmPLRzaaHmQYrkoXd0CXU5w&s=10' },
  { id: 8, title: 'War Thunder', playtime: '67.8 год.', installed: true, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnRdQimx_a1rKbh95yZonfm2XtUFRNmrpjxkfop418OQ&s=10' },
])

const filteredGames = computed(() => games.value.filter((g) => g.title.toLowerCase().includes(searchQuery.value.trim().toLowerCase())))
const selectedGame = computed(() => games.value.find((g) => g.id === selectedGameId.value) ?? filteredGames.value[0] ?? null)

function toggleInstall(id: number) {
  const target = games.value.find((g) => g.id === id)
  if (target) target.installed = !target.installed
}
</script>

<template>
  <section class="library-layout">
    <aside class="sidebar">
      <input v-model="searchQuery" type="text" placeholder="Пошук..." class="search-input" />
      <div class="sidebar-games-list">
        <button v-for="game in filteredGames" :key="game.id" type="button" class="sidebar-game-item" :class="{ selected: selectedGameId === game.id }" @click="selectedGameId = game.id">
          <span class="dot" :class="{ installed: game.installed }"></span>
          <span class="game-name">{{ game.title }}</span>
        </button>
      </div>
    </aside>
    <main class="games-content">
      <div v-if="selectedGame" class="hero-bar">
        <div><h2 class="hero-title">{{ selectedGame.title }}</h2><p class="hero-sub">{{ selectedGame.playtime }} у грі</p></div>
        <button type="button" class="play-btn" @click="toggleInstall(selectedGame.id)">{{ selectedGame.installed ? 'Грати' : 'Встановити' }}</button>
      </div>
      <div class="games-grid">
        <article v-for="game in filteredGames" :key="game.id" class="game-card" :class="{ selected: selectedGameId === game.id }" @click="selectedGameId = game.id">
          <div class="card-image-wrapper">
            <img v-if="game.image && !brokenCovers[game.id]" :src="game.image" :alt="game.title" class="game-img" loading="lazy" @error="brokenCovers[game.id] = true" />
            <div v-else class="img-fallback">{{ game.title }}</div>
            <div class="card-overlay"><button type="button" class="play-btn" @click.stop="toggleInstall(game.id)">{{ game.installed ? 'Грати' : 'Встановити' }}</button></div>
          </div>
          <div class="card-info"><h3 class="game-title">{{ game.title }}</h3><p class="game-meta">{{ game.playtime }} у грі</p></div>
        </article>
      </div>
    </main>
  </section>
</template>

<style scoped>
.library-layout { display: flex; flex: 1; min-height: calc(100dvh - 64px); background: #0b0714; color: #fff; overflow-x: hidden; }
.sidebar { width: 240px; flex-shrink: 0; background: #151026; border-right: 1px solid #23193d; display: flex; flex-direction: column; gap: 14px; padding: 16px; }
.search-input { width: 100%; background: #23193d; border: 1px solid #4a2392; border-radius: 4px; padding: 8px 10px; color: #fff; font-size: 14px; outline: none; }
.sidebar-games-list { display: flex; flex-direction: column; gap: 6px; overflow-y: auto; }
.sidebar-game-item { display: flex; align-items: center; gap: 8px; padding: 8px; background: #23193d; border: none; border-radius: 4px; color: #fff; font-size: 13px; text-align: left; cursor: pointer; }
.sidebar-game-item.selected { background: #7e3af2; }
.game-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dot { width: 7px; height: 7px; border-radius: 50%; background: #6b7280; flex-shrink: 0; }
.dot.installed { background: #22c55e; }
.games-content { flex: 1; min-width: 0; padding: 18px 22px; display: flex; flex-direction: column; gap: 16px; }
.hero-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; background: #160f2b; border: 1px solid #2b1d4d; border-radius: 6px; padding: 14px 18px; }
.hero-title { margin: 0; font-size: 20px; }
.hero-sub { margin: 4px 0 0; font-size: 13px; color: #cbb8ff; }
.games-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 16px; }
.game-card { background: #160f2b; border: 1px solid #2b1d4d; border-radius: 6px; overflow: hidden; cursor: pointer; }
.game-card.selected { border-color: #9b4dff; }
.card-image-wrapper { position: relative; aspect-ratio: 16 / 10; background: #100a1f; overflow: hidden; }
.game-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.img-fallback { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 12px; color: #cbb8ff; text-align: center; }
.card-overlay { position: absolute; inset: 0; display: flex; align-items: flex-end; justify-content: flex-end; padding: 10px; background: linear-gradient(transparent, rgba(11, 7, 20, 0.85)); }
.play-btn { background: #7e3af2; color: #fff; border: none; border-radius: 4px; padding: 8px 14px; font-size: 13px; font-weight: 700; cursor: pointer; }
.card-info { padding: 10px 12px; }
.game-title { margin: 0; font-size: 14px; }
.game-meta { margin: 4px 0 0; font-size: 12px; color: #cbb8ff; }
@media (max-width: 720px) {
  .library-layout { flex-direction: column; }
  .sidebar { width: 100%; max-height: 220px; border-right: none; border-bottom: 1px solid #23193d; }
  .games-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
}
</style>
<script setup lang="ts">
import { computed, ref } from 'vue'

interface LibraryGame {
  id: number
  title: string
  hours: number
  installed: boolean
  coverUrl: string
  description: string
}

const search = ref('')
const brokenCovers = ref<Record<number, boolean>>({})

const games = ref<LibraryGame[]>([
  {
    id: 1,
    title: 'Sifu',
    hours: 34.5,
    installed: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Nd_Dh4kSJ8pa0VPhnDm4JT1tWW9nCn1vdKsmkIjH1A&s=10',
    description: 'Динамічний екшн про бойові мистецтва з механікою старіння.',
  },
  {
    id: 2,
    title: 'Hearts of Iron IV',
    hours: 210,
    installed: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Qy6eB99FgO8fDwwCPmkPGACDOneSRvcEnIb9fxnhzw&s=10',
    description: 'Глобальна стратегія про Другу світову війну.',
  },
  {
    id: 3,
    title: 'Sleeping Dogs',
    hours: 48,
    installed: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3tn3SdIqH1CGbkd4vbyzudIfEOPkoXHvq-z73JSlCUQ&s=10',
    description: 'Кримінальний екшн у відкритому світі Гонконгу.',
  },
  {
    id: 4,
    title: 'Command & Conquer: Generals',
    hours: 62,
    installed: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU_KiksrFsnGbyyt3W3WiEeLChTLARC41_qQFDRp0EQg&s=10',
    description: 'Класична RTS про сучасні військові конфлікти.',
  },
  {
    id: 5,
    title: 'Dont Starve Together',
    hours: 156,
    installed: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Nd_Dh4kSJ8pa0VPhnDm4JT1tWW9nCn1vdKsmkIjH1A&s=10',
    description: 'Кооперативне виживання з босами та сезонними подіями.',
  },
  {
    id: 6,
    title: 'Forts',
    hours: 29,
    installed: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Qy6eB99FgO8fDwwCPmkPGACDOneSRvcEnIb9fxnhzw&s=10',
    description: 'Фізична стратегія з будівництвом баз та обстрілами.',
  },
  {
    id: 7,
    title: 'Total War: Warhammer III',
    hours: 93,
    installed: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3tn3SdIqH1CGbkd4vbyzudIfEOPkoXHvq-z73JSlCUQ&s=10',
    description: 'Масштабні битви та кампанії у фентезі-світі.',
  },
  {
    id: 8,
    title: 'War Thunder',
    hours: 124,
    installed: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU_KiksrFsnGbyyt3W3WiEeLChTLARC41_qQFDRp0EQg&s=10',
    description: 'Онлайн-симулятор авіації, бронетехніки та флоту.',
  },
])

const fallbackGame: LibraryGame = {
  id: 0,
  title: 'Немає ігор',
  hours: 0,
  installed: false,
  coverUrl: '',
  description: '',
}

const selectedId = ref<number>(games.value[0]?.id ?? 1)

const filteredGames = computed<LibraryGame[]>(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return games.value
  return games.value.filter((g) => g.title.toLowerCase().includes(q))
})

const selectedGame = computed<LibraryGame>(
  () =>
    filteredGames.value.find((g) => g.id === selectedId.value) ??
    filteredGames.value[0] ??
    games.value[0] ??
    fallbackGame
)

function launchGame(game: LibraryGame) {
  game.installed = true
}
</script>

<template>
  <section class="library-page">
    <aside class="library-sidebar">
      <input
        v-model="search"
        type="text"
        class="search-input"
        placeholder="Пошук..."
      />

      <ul class="game-list">
        <li v-for="game in filteredGames" :key="game.id">
          <button
            type="button"
            class="game-item"
            :class="{ active: selectedGame.id === game.id }"
            @click="selectedId = game.id"
          >
            <span class="dot"></span>
            <span class="game-item-title">{{ game.title }}</span>
          </button>
        </li>
      </ul>
    </aside>

    <div v-if="selectedGame.id !== 0" class="library-main">
      <header class="game-header">
        <div>
          <h1 class="game-title">{{ selectedGame.title }}</h1>
          <p class="game-hours">{{ selectedGame.hours }} год. у грі</p>
        </div>

        <button type="button" class="play-btn" @click="launchGame(selectedGame)">
          Грати
        </button>
      </header>

      <article class="game-showcase">
        <div class="cover-wrap">
          <img
            v-if="selectedGame.coverUrl && !brokenCovers[selectedGame.id]"
            :src="selectedGame.coverUrl"
            :alt="selectedGame.title"
            class="cover-img"
            @error="brokenCovers[selectedGame.id] = true"
          />
          <div v-else class="cover-fallback">{{ selectedGame.title }}</div>

          <button type="button" class="play-btn overlay-play" @click="launchGame(selectedGame)">
            Грати
          </button>
        </div>

        <div class="game-footer">
          <div class="footer-title">{{ selectedGame.title }}</div>
          <div class="footer-sub">{{ selectedGame.hours }} год. у грі · {{ selectedGame.description }}</div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.library-page {
  width: 100%;
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  background: #0b0714;
  color: #ffffff;
}

.library-sidebar {
  width: 100%;
  min-width: 0;
  background: #120c22;
  border-right: 1px solid #24193f;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.search-input {
  width: 100%;
  background: #1a1130;
  color: #ffffff;
  border: 1px solid #3c296b;
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 14px;
  outline: none;
}

.game-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.game-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #1d1336;
  color: #ffffff;
  border: 1px solid #2e1f54;
  border-radius: 8px;
  padding: 12px;
  font-size: 14px;
  cursor: pointer;
  text-align: left;
}

.game-item.active {
  background: #7c3aed;
  border-color: #c4b5fd;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  flex-shrink: 0;
}

.game-item-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.library-main {
  width: 100%;
  min-width: 0;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.game-header {
  width: 100%;
  background: #19102d;
  border: 1px solid #312058;
  border-radius: 10px;
  padding: 18px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.game-title {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
}

.game-hours {
  margin: 6px 0 0;
  color: #c4b5fd;
  font-size: 14px;
}

.play-btn {
  background: #7c3aed;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 11px 22px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
}

.game-showcase {
  width: 100%;
  min-width: 0;
  background: #19102d;
  border: 1px solid #6d28d9;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.cover-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 62vh;
  background: #10091e;
}

.cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.cover-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
}

.overlay-play {
  position: absolute;
  right: 20px;
  bottom: 20px;
}

.game-footer {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.footer-title {
  font-size: 18px;
  font-weight: 700;
}

.footer-sub {
  color: #d8b4fe;
  font-size: 14px;
}

@media (max-width: 900px) {
  .library-page {
    grid-template-columns: 1fr;
  }

  .library-sidebar {
    border-right: none;
    border-bottom: 1px solid #24193f;
  }
}
</style>
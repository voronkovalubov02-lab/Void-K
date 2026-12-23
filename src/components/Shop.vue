<script setup lang="ts">
import { computed, ref } from 'vue'

interface ShopGame {
  id: number
  title: string
  genre: string
  price: number
  discount?: number
  coverUrl: string
  owned?: boolean
}

const search = ref('')
const selectedGenre = ref('Усі')
const brokenCovers = ref<Record<number, boolean>>({})

const games = ref<ShopGame[]>([
  {
    id: 1,
    title: 'Helldivers 2',
    genre: 'Екшн',
    price: 1199,
    discount: 15,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Nd_Dh4kSJ8pa0VPhnDm4JT1tWW9nCn1vdKsmkIjH1A&s=10',
  },
  {
    id: 2,
    title: "Baldur's Gate 3",
    genre: 'RPG',
    price: 1499,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3tn3SdIqH1CGbkd4vbyzudIfEOPkoXHvq-z73JSlCUQ&s=10',
  },
  {
    id: 3,
    title: 'Valheim',
    genre: 'Виживання',
    price: 549,
    discount: 30,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Qy6eB99FgO8fDwwCPmkPGACDOneSRvcEnIb9fxnhzw&s=10',
  },
  {
    id: 4,
    title: 'Sifu',
    genre: 'Екшн',
    price: 799,
    owned: true,
    coverUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU_KiksrFsnGbyyt3W3WiEeLChTLARC41_qQFDRp0EQg&s=10',
  },
])

const genres = ['Усі', 'Екшн', 'RPG', 'Виживання']

const visibleGames = computed(() =>
  games.value.filter((g) => {
    const matchGenre = selectedGenre.value === 'Усі' || g.genre === selectedGenre.value
    const matchSearch = g.title.toLowerCase().includes(search.value.trim().toLowerCase())
    return matchGenre && matchSearch
  })
)

function finalPrice(game: ShopGame) {
  if (!game.discount) return game.price
  return Math.round(game.price * (1 - game.discount / 100))
}

function buyGame(game: ShopGame) {
  game.owned = true
}
</script>

<template>
  <section class="shop-page">
    <header class="shop-toolbar">
      <div class="genre-list">
        <button
          v-for="genre in genres"
          :key="genre"
          type="button"
          class="genre-btn"
          :class="{ active: selectedGenre === genre }"
          @click="selectedGenre = genre"
        >
          {{ genre }}
        </button>
      </div>

      <input
        v-model="search"
        type="text"
        class="shop-search"
        placeholder="Пошук у магазині..."
      />
    </header>

    <div class="shop-grid">
      <article v-for="game in visibleGames" :key="game.id" class="shop-card">
        <div class="card-cover">
          <img
            v-if="!brokenCovers[game.id]"
            :src="game.coverUrl"
            :alt="game.title"
            class="card-img"
            loading="lazy"
            @error="brokenCovers[game.id] = true"
          />
          <div v-else class="card-fallback">{{ game.title }}</div>
        </div>

        <div class="card-body">
          <div class="card-top">
            <h2 class="card-title">{{ game.title }}</h2>
            <span class="badge">{{ game.genre }}</span>
          </div>

          <div class="card-bottom">
            <div class="price-box">
              <span v-if="game.discount" class="discount">-{{ game.discount }}%</span>
              <span class="price">{{ finalPrice(game) }} ₴</span>
            </div>

            <button
              type="button"
              class="buy-btn"
              :disabled="game.owned"
              @click="buyGame(game)"
            >
              {{ game.owned ? 'У бібліотеці' : 'Купити' }}
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.shop-page {
  width: 100%;
  flex: 1;
  min-width: 0;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: #0b0714;
  color: #ffffff;
}

.shop-toolbar {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.genre-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.genre-btn {
  background: #1a1130;
  color: #ffffff;
  border: 1px solid #352360;
  border-radius: 6px;
  padding: 9px 14px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.genre-btn.active {
  background: #7c3aed;
  border-color: #c4b5fd;
}

.shop-search {
  min-width: 240px;
  background: #1a1130;
  color: #ffffff;
  border: 1px solid #352360;
  border-radius: 6px;
  padding: 9px 12px;
  font-size: 14px;
  outline: none;
}

.shop-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 18px;
}

.shop-card {
  min-width: 0;
  background: #181028;
  border: 1px solid #2d1e50;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.card-cover {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #10091e;
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.card-body {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.card-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}

.badge {
  background: #2b1a52;
  color: #e9d5ff;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 12px;
  flex-shrink: 0;
}

.card-bottom {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.price-box {
  display: flex;
  align-items: center;
  gap: 8px;
}

.discount {
  background: #16a34a;
  color: #ffffff;
  border-radius: 4px;
  padding: 2px 6px;
  font-size: 12px;
  font-weight: 700;
}

.price {
  font-size: 17px;
  font-weight: 700;
}

.buy-btn {
  background: #7c3aed;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 9px 14px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.buy-btn:disabled {
  background: #3b2d5e;
  cursor: default;
}
</style>
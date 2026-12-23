<script setup lang="ts">
import { ref } from 'vue'
import { userProfile } from '../useProfile'

interface CommunityPost {
  id: number
  author: string
  game: string
  text: string
  likes: number
  imageUrl?: string
}

const newGame = ref('Helldivers 2')
const newText = ref('')
const brokenImages = ref<Record<number, boolean>>({})

const posts = ref<CommunityPost[]>([
  {
    id: 1,
    author: 'VoidHunter',
    game: 'Helldivers 2',
    text: 'Закрили 9-й рівень складності без втрат підкріплення.',
    likes: 24,
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU_KiksrFsnGbyyt3W3WiEeLChTLARC41_qQFDRp0EQg&s=10',
  },
  {
    id: 2,
    author: 'ValheimCraft',
    game: 'Valheim',
    text: 'Хто хоче сьогодні ввечері піти на боса в Туманних землях?',
    likes: 11,
  },
])

function addPost() {
  const text = newText.value.trim()
  if (!text) return

  posts.value.unshift({
    id: Date.now(),
    author: userProfile.value.nickname || 'Player',
    game: newGame.value.trim() || 'Void-K',
    text,
    likes: 0,
  })
  newText.value = ''
}

function toggleLike(post: CommunityPost) {
  post.likes += 1
}
</script>

<template>
  <section class="community-page">
    <form class="composer" @submit.prevent="addPost">
      <input
        v-model="newGame"
        type="text"
        class="composer-game"
        placeholder="Назва гри"
      />
      <input
        v-model="newText"
        type="text"
        class="composer-input"
        placeholder="Поділися кліпом, порадою або пошуком паті..."
      />
      <button type="submit" class="publish-btn">Опублікувати</button>
    </form>

    <div class="feed-grid">
      <article v-for="post in posts" :key="post.id" class="post-card">
        <header class="post-header">
          <span class="author">{{ post.author }}</span>
          <span class="game-tag">{{ post.game }}</span>
        </header>

        <p class="post-text">{{ post.text }}</p>

        <img
          v-if="post.imageUrl && !brokenImages[post.id]"
          :src="post.imageUrl"
          :alt="post.game"
          class="post-img"
          loading="lazy"
          @error="brokenImages[post.id] = true"
        />

        <footer class="post-footer">
          <button type="button" class="like-btn" @click="toggleLike(post)">
            ♥ {{ post.likes }}
          </button>
        </footer>
      </article>
    </div>
  </section>
</template>

<style scoped>
.community-page {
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

.composer {
  width: 100%;
  background: #181028;
  border: 1px solid #2d1e50;
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.composer-game {
  width: 200px;
  background: #10091e;
  color: #ffffff;
  border: 1px solid #3c296b;
  border-radius: 6px;
  padding: 10px 12px;
  outline: none;
}

.composer-input {
  flex: 1;
  min-width: 240px;
  background: #10091e;
  color: #ffffff;
  border: 1px solid #3c296b;
  border-radius: 6px;
  padding: 10px 12px;
  outline: none;
}

.publish-btn {
  background: #7c3aed;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 10px 18px;
  font-weight: 700;
  cursor: pointer;
}

.feed-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;
}

.post-card {
  min-width: 0;
  background: #181028;
  border: 1px solid #2d1e50;
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.post-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.author {
  font-weight: 700;
  font-size: 16px;
}

.game-tag {
  background: #2b1a52;
  color: #e9d5ff;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 12px;
}

.post-text {
  margin: 0;
  color: #ede9fe;
  line-height: 1.45;
}

.post-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 8px;
  display: block;
}

.post-footer {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
}

.like-btn {
  background: #2b1a52;
  color: #ffffff;
  border: 1px solid #5b21b6;
  border-radius: 6px;
  padding: 6px 12px;
  cursor: pointer;
  font-weight: 600;
}
</style>
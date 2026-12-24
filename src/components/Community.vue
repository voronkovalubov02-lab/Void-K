<script setup lang="ts">
import { computed, ref } from 'vue'

type CommunityTab = 'feed' | 'discussions' | 'workshop' | 'events'
interface PostItem {
  id: number; tab: CommunityTab; type: 'media' | 'text'; author: string
  avatarUrl?: string; content?: string; mediaUrl?: string; height?: 'short' | 'medium' | 'tall'
}

const activeTab = ref<CommunityTab>('feed')
const brokenMedia = ref<Record<number, boolean>>({})
const brokenAvatars = ref<Record<number, boolean>>({})

const sidebarTabs: { id: CommunityTab; label: string }[] = [
  { id: 'feed', label: 'Стрічка активності' }, { id: 'discussions', label: 'Обговорення' },
  { id: 'workshop', label: 'Воркшоп' }, { id: 'events', label: 'Івенти та челенджі' },
]

const posts: PostItem[] = [
  { id: 1, tab: 'feed', type: 'media', author: 'Демократизатор', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH6cJNStInOxEdXMNUFFNco7FNnxiQbF6f0ZQIA8exiA&s=10', mediaUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU_KiksrFsnGbyyt3W3WiEeLChTLARC41_qQFDRp0EQg&s=10', height: 'medium' },
  { id: 2, tab: 'feed', type: 'media', author: 'Orbital500', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqW2QYL4xCavvpiJN43NFJ6tzZKELRbJeFJSRC1r36mA&s=10', mediaUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS247KG0gUsiPPOAUezW4rNx-e5Lzff673ZpDL7rNEJ6A&s=10', height: 'medium' },
  { id: 3, tab: 'feed', type: 'media', author: 'ping_carry', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHuNDYI374REtCiQU_BbACvNDvPM0UxLfTPQzyhUjxMg&s=10', mediaUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPpUAYBvOojLdcGxOEMshxYQKPvgxs91chjMEJQcJpIA&s=10', height: 'tall' },
  { id: 4, tab: 'feed', type: 'media', author: 'vortex', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8GI45QS3DnQU-ylHJxOwH1rRbBL3-6ccw_IR_aOlSIg&s', mediaUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0po6BJ01FHRDrARAAL7sNuuy_gger45HaZ6oY3md9Og&s=10', height: 'short' },
  { id: 5, tab: 'feed', type: 'media', author: 'Notch', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZJIDAcrtjNRWoC7qwTvn8BHhslVnmjJ25wPTUVZlf3w&s=10', mediaUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi6VNe6en-UTcB1H1W-9zDVozbZFVDJNJ_QNv9kblGcA&s=10', height: 'medium' },
  { id: 6, tab: 'feed', type: 'text', author: 'Grimnir', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvJx-bzrRVHhsmZqXtfpbwKnslc18e77dyvgPiRIzhAQ&s', content: 'У Valheim не поспішайте зносити стару базу: краще залишити її як форпост і перетягнути портал.', height: 'short' },
  { id: 7, tab: 'discussions', type: 'text', author: 'Shadow', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToKgzv1ZfewvGkcENbrNA-97U_-SNctH0pM4XzOH3QUA&s=10', content: 'Хто знає, де найкраще фармити ресурси на старті в Valheim?', height: 'short' },
  { id: 8, tab: 'discussions', type: 'text', author: 'Kira', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYyq2L_Sm5EqdlYDC1PaEWUqzJgJE19Pac0f1VXqDCwA&s=10', content: 'Збираємо паті на вечір у Helldivers 2, потрібні +2 людини з войсом.', height: 'short' },
  { id: 9, tab: 'workshop', type: 'text', author: 'ModMaker', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCCh733kD581LKiHDFiITn8gKRgSIUHS4a_J8qFpEITA&s=10', content: 'Збірка текстур і UI для коопу: не ріже FPS, сумісна з останнім патчем.', height: 'short' },
  { id: 10, tab: 'events', type: 'text', author: 'Void Team', avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUlyEmQDhh5HUWsRmXG0kWmxNRInlm2Dn25viHa6NoJg&s=10', content: 'Челендж тижня: пройди будь-якого боса без отримання шкоди та кинь скрін у стрічку!', height: 'short' },
]

const filteredPosts = computed(() => posts.filter((p) => p.tab === activeTab.value))
</script>

<template>
  <section class="community-page">
    <aside class="sidebar">
      <button v-for="t in sidebarTabs" :key="t.id" type="button" class="tab-btn" :class="{ active: activeTab === t.id }" @click="activeTab = t.id">{{ t.label }}</button>
    </aside>
    <div class="community-content">
      <div class="masonry-grid">
        <article v-for="post in filteredPosts" :key="post.id" class="post-card">
          <div v-if="post.type === 'media'" class="post-media" :class="post.height || 'medium'">
            <img v-if="post.mediaUrl && !brokenMedia[post.id]" :src="post.mediaUrl" :alt="post.author" class="post-img" loading="lazy" @error="brokenMedia[post.id] = true" />
            <span v-else class="media-placeholder">Немає фото</span>
          </div>
          <div v-else class="post-text">{{ post.content }}</div>
          <div class="post-footer">
            <div class="author-avatar">
              <img v-if="post.avatarUrl && !brokenAvatars[post.id]" :src="post.avatarUrl" :alt="post.author" class="avatar-img" loading="lazy" @error="brokenAvatars[post.id] = true" />
              <span v-else class="avatar-fallback">{{ post.author.charAt(0).toUpperCase() }}</span>
            </div>
            <span class="author-name">{{ post.author }}</span>
          </div>
        </article>
      </div>
      <div v-if="filteredPosts.length === 0" class="empty-state">У цьому розділі поки порожньо.</div>
    </div>
  </section>
</template>

<style scoped>
.community-page { display: flex; flex: 1; width: 100%; min-height: calc(100dvh - 64px); background: #0b0714; color: #fff; }
.sidebar { width: 240px; flex-shrink: 0; background: #120c22; border-right: 1px solid #23193d; padding: 20px 14px; display: flex; flex-direction: column; gap: 14px; }
.tab-btn { background: #6828d8; color: #fff; border: none; border-radius: 4px; padding: 22px 14px; font-size: 16px; font-weight: 600; cursor: pointer; line-height: 1.25; }
.tab-btn.active { background: #9b4dff; outline: 1px solid #e0ccff; }
.community-content { flex: 1; min-width: 0; width: 100%; padding: 20px 24px; }
.masonry-grid { column-count: 3; column-gap: 20px; }
.post-card { break-inside: avoid; margin-bottom: 20px; background: #1c1330; border: 1px solid #2d1f4d; border-radius: 4px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
.post-media { width: 100%; background: #120c22; color: #8f7ab8; border-radius: 4px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.post-media.short { height: 120px; }
.post-media.medium { height: 220px; }
.post-media.tall { height: 320px; }
.post-img, .avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.media-placeholder { font-size: 14px; padding: 10px; }
.post-text { padding: 20px 10px; font-size: 16px; line-height: 1.4; text-align: center; }
.post-footer { display: flex; align-items: center; gap: 12px; }
.author-avatar { width: 28px; height: 28px; background: #4a2d82; border-radius: 4px; flex-shrink: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.avatar-fallback { font-size: 13px; font-weight: 700; }
.author-name { font-size: 16px; font-weight: 600; color: #f3ecff; }
.empty-state { margin-top: 32px; text-align: center; color: #b8a3eb; }
@media (max-width: 1024px) { .sidebar { width: 195px; } .masonry-grid { column-count: 2; column-gap: 14px; } }
@media (max-width: 720px) { .community-page { flex-direction: column; } .sidebar { width: 100%; flex-direction: row; flex-wrap: wrap; border-right: none; border-bottom: 1px solid #23193d; } .tab-btn { flex: 1 1 140px; padding: 12px 10px; font-size: 13px; } .masonry-grid { column-count: 1; } }
</style>
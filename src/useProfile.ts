import { ref } from 'vue'

export interface UserProfile {
  nickname: string
  bio: string
  avatarUrl: string
  level: number
  region: string
  publicProfile: boolean
  showActivity: boolean
}

export const userProfile = ref<UserProfile>({
  nickname: 'Void K',
  bio: 'Люблю кооп, хардкор і вечірні сесії без лагів.',
  avatarUrl:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8GI45QS3DnQU-ylHJxOwH1rRbBL3-6ccw_IR_aOlSIg&s',
  level: 24,
  region: 'Україна',
  publicProfile: true,
  showActivity: true,
})
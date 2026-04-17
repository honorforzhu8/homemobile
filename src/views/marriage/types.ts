export interface PhotoCard {
  id: number
  icon: string
  title: string
  image: string
}

export interface UserData {
  id: number
  avatar: string
  nickname: string
  verify: string
  age: number
  school: string
  tags: { icon: string; text: string }[]
  introList: { icon: string; text: string }[]
  photo: string
  photoCards?: PhotoCard[]
  basicInfo: { icon: string; text: string }[]
  verifyItems: { icon: string; text: string }[]
  qaList: { question: string; answer: string }[]
  mbti: string
  mbtiTitle: string
  moments: { id: number; content: string; img: string; isVideo?: boolean; comments?: number; likes?: number }[]
  ipCity: string
  gender?: string
  meta?: string
  isFollowing?: boolean
}

export interface FeaturedUser {
  /** 关联 user-profile.ts 中的用户 ID，点击时跳转到个人主页 */
  userId?: number
  nickname: string
  age: number
  school: string
  income: string
  photo: string
}

export interface LikeUser {
  id: number
  nickname: string
  photo: string
  location: string
  zodiac: string
}

export interface VisitorUser {
  id: number
  nickname: string
  photo: string
  isNew?: boolean
  tags: string[]
  onlineTime?: string
}

export interface VillageDynamic {
  nickname: string
  avatar: string
  time: string
  location: string
  content: string
  images: string[]
  views: number
  comments: number
  likes: number
}

export interface WaitingDynamic {
  nickname: string
  avatar: string
  gender: string
  age: string
  location: string
  occupation: string
  content: string
  images: string[]
  time: string
  tag: string
  isFollowing: boolean
}

export interface FilteredUser {
  avatar: string
  nickname: string
  age: number
  education: string
  school: string
  income: string
  job: string
  matchTags: string[]
  description: string
  matchCount?: number
}

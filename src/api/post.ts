// Post API 层 - Vue Query 数据获取
import { globalData, initData } from '@/services/dataService'
import type { Moment, Comment } from '@/data/community'
import { getUserIdByNickname, usersData } from '@/data/user-profile'
import type { Post as YueyuPost } from '@/types'
import { users as marriageUsers } from '@/views/marriage/data'
import { collegePosts, type CollegePost } from '@/data/college-entrance'
import { menuCardsData } from '@/data/career-choice'
import { marriageTheoryPostsData } from '@/data/recommend'
import { marriageTheoryMoments } from '@/data/community'
import { fetchCareerPostDetail, toggleCareerPostLike } from './careerPost'

// 模拟网络延迟
const simulateDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// ==================== 类型定义 ====================

export interface PostDetail {
  id: number
  avatar: string
  nickname: string
  gender?: string
  isLiked: boolean
  meta: string
  isFollowing: boolean
  title?: string
  content: string
  images: string[]
  likes: number
  comments: number
  activeStatus: string
  topic?: { name: string }
  likeUsers?: { avatar: string }[]
  isEssence?: boolean
}

export interface PostComment {
  id: number
  userId: number
  avatar: string
  nickname: string
  gender?: string
  userMeta: string
  content: string
  time: string
  likes: number
  isLiked: boolean
}

export interface LikeUser {
  avatar: string
}

// ==================== 内部数据源 ====================

// user/1 的动态数据（yolo）
// ID 范围 100-103，对应用户的4条动态
const user1Moments = [
  {
    id: 100,
    content: '高考志愿填报是人生的重要选择，以下几点务必注意：\n1. 不要盲目追求热门专业，要结合自身兴趣和特长\n2. 了解目标院校的真实就业情况，不要只看名气\n3. 注意专业调剂风险，提前了解转专业政策\n4. 保底志愿要稳妥，冲刺志愿要合理\n5. 关注新兴专业和交叉学科，可能是未来趋势',
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop',
    ],
    time: '刚刚',
    day: '11',
    month: '04',
    comments: 0,
    likes: 0,
  },
  {
    id: 101,
    content: '今天天气真好，去公园散步了，心情也跟着变好了呢～ 🌸',
    images: [
      'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=600&h=600&fit=crop',
    ],
    time: '昨天',
    day: '20',
    month: '03',
    comments: 8,
    likes: 56,
  },
  {
    id: 102,
    content: '看完了《百年孤独》，真的很震撼。马尔克斯的魔幻现实主义让人着迷。📖',
    time: '3天前',
    day: '18',
    month: '03',
    comments: 23,
    likes: 112,
  },
  {
    id: 103,
    content: '最近开始学习烘焙，第一次做蛋糕，虽然卖相不太好，但是味道还不错！🎂',
    images: [
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=600&fit=crop',
    ],
    time: '5天前',
    day: '16',
    month: '03',
    comments: 15,
    likes: 78,
  },
]

const user1Info = {
  id: 1,
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  nickname: 'yolo',
  gender: 'female',
  age: 30,
  school: '江西理工大学应用科学学院',
  location: '上海',
  isFollowing: false,
}

const user1Comments: Record<number, PostComment[]> = {
  100: [
    { id: 1001, userId: 19, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '咖啡爱好者', gender: 'male', userMeta: '28岁 · 上海', content: '这家店我也去过，确实很不错！', time: '1小时前', likes: 12, isLiked: false },
    { id: 1002, userId: 44, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '美食探店', gender: 'female', userMeta: '26岁 · 静安区', content: '推荐他们家的抹茶拿铁，超级好喝～', time: '30分钟前', likes: 8, isLiked: true },
  ],
  101: [
    { id: 1011, userId: 4, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '阳光男孩', gender: 'male', userMeta: '29岁 · 杭州 · 程序员', content: '天气好的时候出去走走心情确实会变好！', time: '2小时前', likes: 15, isLiked: false },
  ],
  102: [
    { id: 1021, userId: 5, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '书虫', gender: 'female', userMeta: '27岁 · 徐汇区', content: '这本书我也看过，确实很震撼！推荐你看《霍乱时期的爱情》', time: '1天前', likes: 22, isLiked: true },
    { id: 1022, userId: 6, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop', nickname: '文学青年', gender: 'male', userMeta: '30岁 · 浦东', content: '马尔克斯的作品都很棒，他的短篇小说也很精彩', time: '5小时前', likes: 18, isLiked: false },
    { id: 1023, userId: 7, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '阅读达人', gender: 'female', userMeta: '25岁 · 长宁区', content: '百年孤独确实是一本值得反复读的书', time: '30分钟前', likes: 10, isLiked: false },
  ],
  103: [
    { id: 1031, userId: 8, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '烘焙小白', gender: 'female', userMeta: '24岁 · 上海', content: '第一次做就能成功已经很厉害了！我失败了三次才成功😂', time: '2天前', likes: 25, isLiked: true },
    { id: 1032, userId: 9, avatar: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=100&h=100&fit=crop', nickname: '甜点师', gender: 'male', userMeta: '32岁 · 上海', content: '看起来很不错！下次可以试试加一些水果装饰', time: '1天前', likes: 12, isLiked: false },
  ],
}

// user/3 的动态数据（阳光男孩 - 程序员）
// ID 范围 301-304，避免与 community.ts 中的 userId (4-27) 冲突
const user3Moments = [
  {
    id: 301,
    content: '今天完成了一个复杂的项目，感觉很有成就感！程序员最大的快乐就是代码跑通的那一刻💻',
    images: [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=600&fit=crop',
    ],
    time: '2小时前',
    day: '23',
    month: '03',
    comments: 8,
    likes: 45,
  },
  {
    id: 302,
    content: '周末和朋友们打了场篮球，虽然技术一般但运动后的畅快感真的很棒！🏀',
    images: [
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=600&fit=crop',
    ],
    time: '昨天',
    day: '22',
    month: '03',
    comments: 12,
    likes: 67,
  },
  {
    id: 303,
    content: '新入手的游戏，画面和剧情都很赞，周末宅家打游戏也是一种幸福～🎮',
    images: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=600&fit=crop',
    ],
    time: '3天前',
    day: '20',
    month: '03',
    comments: 15,
    likes: 52,
  },
  {
    id: 304,
    content: '早起跑步5公里，坚持运动的感觉真好！希望能遇到也喜欢运动的你🏃‍♂️',
    images: [
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=600&fit=crop',
    ],
    time: '5天前',
    day: '18',
    month: '03',
    comments: 23,
    likes: 112,
  },
]

const user3Info = {
  id: 3,
  avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
  nickname: '美食探店',
  gender: 'female',
  age: 26,
  school: '上海师范大学',
  location: '上海',
  isFollowing: false,
}

const user3Comments: Record<number, PostComment[]> = {
  301: [
    { id: 101, userId: 10, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '甜品控', gender: 'female', userMeta: '25岁 · 上海', content: '这家我也去过！抹茶千层确实超好吃，环境也很适合拍照～', time: '1小时前', likes: 15, isLiked: false },
    { id: 102, userId: 11, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '咖啡爱好者', gender: 'male', userMeta: '28岁 · 上海', content: '看起来不错！请问这家店在静安区哪里？', time: '30分钟前', likes: 8, isLiked: true },
  ],
  302: [
    { id: 201, userId: 12, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '文艺少女', gender: 'female', userMeta: '24岁 · 上海', content: '工业风咖啡馆我也喜欢！下次一起去打卡吧～', time: '2小时前', likes: 12, isLiked: false },
    { id: 202, userId: 13, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '手冲达人', gender: 'male', userMeta: '30岁 · 上海', content: '手冲咖啡确实讲究，这家店豆子怎么样？', time: '1小时前', likes: 6, isLiked: false },
  ],
  303: [
    { id: 301, userId: 14, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '日料爱好者', gender: 'female', userMeta: '27岁 · 上海', content: '这家日料我也种草很久了！求地址～', time: '5小时前', likes: 18, isLiked: true },
    { id: 302, userId: 15, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '寿司控', gender: 'male', userMeta: '29岁 · 上海', content: '刺身新鲜度怎么样？人均消费多少？', time: '3小时前', likes: 10, isLiked: false },
    { id: 303, userId: 16, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '吃货小分队', gender: 'female', userMeta: '26岁 · 上海', content: '看起来好好吃！下次约一起？', time: '1小时前', likes: 22, isLiked: false },
  ],
  304: [
    { id: 401, userId: 17, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop', nickname: '烘焙新手', gender: 'female', userMeta: '25岁 · 上海', content: '第一次做就能这样已经很棒了！我失败了好几次😂', time: '3小时前', likes: 25, isLiked: true },
    { id: 402, userId: 18, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop', nickname: '甜点师', gender: 'male', userMeta: '32岁 · 上海', content: '看起来很不错！可以分享一下配方吗？', time: '2小时前', likes: 14, isLiked: false },
  ],
}

// user/13 的动态数据（秦腔老陕）
const user13Moments = [
  {
    id: 13,
    content: '今年春节回家，2月5号北京回西安，车找人，还能坐3个人。有没有老乡一起拼车回家？路上聊聊天，不孤单！会开车的更好，可以换着开~ #陕西老乡 #拼车回家',
    images: ['https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=400&fit=crop'],
    time: '30分钟前发布',
    day: '23',
    month: '03',
    comments: 8,
    likes: 32,
    topic: { name: '拼车回家' },
  },
]

const user13Info = {
  id: 13,
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
  nickname: '秦腔老陕',
  gender: 'male',
  age: 35,
  school: '90年 · 北京 · 陕西西安',
  location: '北京',
  isFollowing: false,
}

const user13Comments: Record<number, PostComment[]> = {
  13: [
    { id: 1301, userId: 21, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '西安老乡', gender: 'male', userMeta: '88年 · 北京 · 硕士 · 技术', content: '老乡！我也在找车，带我一个', time: '10分钟前', likes: 8, isLiked: false },
    { id: 1302, userId: 22, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '陕西人', gender: 'female', userMeta: '91年 · 北京 · 本科 · 设计', content: '2月5号我也回，求拼车', time: '25分钟前', likes: 5, isLiked: false },
    { id: 1303, userId: 23, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '咸阳人', gender: 'male', userMeta: '92年 · 北京 · 硕士 · 运营', content: '有驾照，可以换着开！', time: '45分钟前', likes: 12, isLiked: false },
  ],
}

// user/4 的动态数据（春雪化风）
// ID 范围 400-405，对应用户的6条动态
const user4Moments = [
  {
    id: 400,
    content: '今天天气真好，适合出去走走～\n分享一张最近拍的照片📸',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    ],
    time: '30分钟前',
    day: '26',
    month: '03',
    comments: 2,
    likes: 8,
  },
  {
    id: 401,
    content: '97年沪漂，在同行业深耕多年，工作之余喜欢记录生活。\n\n相信缘分，希望老天爷早点安排！',
    images: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=600&fit=crop',
    ],
    time: '1小时前',
    day: '25',
    month: '03',
    comments: 3,
    likes: 19,
  },
  {
    id: 402,
    content: '电量满格\n周末充电成功🌱',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    ],
    time: '3小时前',
    day: '25',
    month: '03',
    comments: 5,
    likes: 12,
  },
  {
    id: 403,
    content: '今日咖啡探店打卡～\n这家店的拿铁很不错，环境也很适合放空',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop',
    ],
    time: '昨天',
    day: '24',
    month: '03',
    comments: 8,
    likes: 25,
  },
  {
    id: 404,
    content: '最近在追的剧，有没有小伙伴一起讨论呀～',
    images: [
      'https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?w=800&h=600&fit=crop',
    ],
    time: '2天前',
    day: '23',
    month: '03',
    comments: 12,
    likes: 34,
  },
  {
    id: 405,
    content: '健身打卡 Day 7\n坚持就是胜利💪',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    ],
    time: '3天前',
    day: '22',
    month: '03',
    comments: 6,
    likes: 28,
  },
]

const user4Info = {
  id: 4,
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  nickname: '春雪化风',
  gender: 'female',
  age: 29,
  school: '同行业 · 上海',
  location: '上海',
  isFollowing: false,
}

const user4Comments: Record<number, PostComment[]> = {
  400: [
    { id: 3991, userId: 31, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '小杰', gender: 'male', userMeta: '28岁 · 上海', content: '照片拍得真好看！是在哪里拍的呀？', time: '10分钟前', likes: 3, isLiked: false },
    { id: 3992, userId: 32, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '咖啡控', gender: 'female', userMeta: '26岁 · 静安区', content: '天气好的时候心情也会变好～', time: '5分钟前', likes: 2, isLiked: true },
  ],
  401: [
    { id: 4001, userId: 31, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '小杰', gender: 'male', userMeta: '28岁 · 上海', content: '沪漂加油！相信缘分会在不经意间出现✨', time: '30分钟前', likes: 8, isLiked: false },
    { id: 4002, userId: 32, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '咖啡控', gender: 'female', userMeta: '26岁 · 静安区', content: '同在上海！有空一起打卡网红店～', time: '20分钟前', likes: 5, isLiked: true },
    { id: 4003, userId: 33, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '跑步达人', gender: 'male', userMeta: '30岁 · 浦东', content: '记录生活真的是个好习惯，坚持下去💪', time: '10分钟前', likes: 12, isLiked: false },
  ],
  402: [
    { id: 4011, userId: 34, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '向日葵', gender: 'female', userMeta: '25岁 · 徐汇区', content: '周末充电太重要了！充满电才能迎接新一周☀️', time: '2小时前', likes: 15, isLiked: false },
    { id: 4012, userId: 35, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '摄影爱好者', gender: 'male', userMeta: '32岁 · 上海', content: '这照片拍得不错！用什么设备拍的？', time: '1小时前', likes: 6, isLiked: true },
  ],
  403: [
    { id: 4021, userId: 36, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '拿铁女孩', gender: 'female', userMeta: '27岁 · 长宁区', content: '我也去过这家！拿铁确实很棒，环境也很舒适～', time: '昨天', likes: 18, isLiked: false },
    { id: 4022, userId: 3, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '美食探店', gender: 'female', userMeta: '29岁 · 上海', content: '求推荐其他好喝的咖啡店！', time: '昨天', likes: 9, isLiked: false },
    { id: 4023, userId: 10, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop', nickname: '文艺青年', gender: 'male', userMeta: '26岁 · 虹口区', content: '放空的感觉真好，周末就应该是这样度过的', time: '昨天', likes: 11, isLiked: true },
  ],
  404: [
    { id: 4031, userId: 11, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '追剧达人', gender: 'female', userMeta: '25岁 · 上海', content: '我也在看这部剧！剧情太上头了😂', time: '1天前', likes: 20, isLiked: false },
    { id: 4032, userId: 12, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop', nickname: '影视控', gender: 'male', userMeta: '28岁 · 上海', content: '这部剧最近很火，我也准备追！', time: '1天前', likes: 8, isLiked: false },
    { id: 4033, userId: 13, avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop', nickname: '小甜心', gender: 'female', userMeta: '24岁 · 上海', content: '组队追剧！可以一起讨论剧情～', time: '1天前', likes: 14, isLiked: true },
  ],
  405: [
    { id: 4041, userId: 14, avatar: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop', nickname: '健身小白', gender: 'male', userMeta: '26岁 · 上海', content: '坚持7天太厉害了！我坚持3天就放弃了😂', time: '2天前', likes: 22, isLiked: false },
    { id: 4042, userId: 15, avatar: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=100&h=100&fit=crop', nickname: '瑜伽教练', gender: 'female', userMeta: '30岁 · 上海', content: '坚持就是胜利！加油💪💪', time: '2天前', likes: 16, isLiked: true },
  ],
}

// ==================== 示例文章帖子数据（带标题的卡片式内容）====================

// 文章类型帖子数据 - 模拟卡片式内容
const articlePosts = [
  {
    id: 500,
    title: '如何在30岁前实现事业与生活的平衡？',
    content: `这个问题困扰着许多年轻人。实际上，平衡并不是简单的50:50分配时间，而是找到适合自己的节奏和优先级。

首先要明确个人价值观，清楚什么对你最重要，然后设定工作与生活的边界。学习时间管理技巧，提高工作效率，为自己创造更多的个人时间。

在工作中学会委托任务，在生活中也可以寻求帮助，不必事事亲力亲为。每月回顾自己的时间分配，看是否与自己的价值观一致，及时调整。

平衡是动态的过程，需要根据生活阶段不断调整和优化。`,
    images: ['https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop'],
    time: '2小时前',
    day: '30',
    month: '03',
    comments: 45,
    likes: 128,
    topic: { name: '职场成长' },
  },
  {
    id: 501,
    title: '独居生活指南：如何打造舒适的个人空间',
    content: `独居不是孤独，而是与自己相处的艺术。一个舒适的空间能极大提升生活品质。

首先，选择适合自己的居住空间，不需要太大，但要采光好、通风好。其次，学会断舍离，只保留真正需要的物品，让空间保持整洁。

添置一些提升幸福感的小物件：一盏温暖的台灯、几盆绿植、一套舒适的床品。这些小细节能让家更有温度。

最后，建立属于自己的仪式感：周末的早午餐、晚上的阅读时光、定期的整理日。让独居生活充满意义。`,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
    ],
    time: '5小时前',
    day: '30',
    month: '03',
    comments: 32,
    likes: 89,
    topic: { name: '生活方式' },
  },
  {
    id: 502,
    title: '从0开始学习摄影：新手入门指南',
    content: `摄影是记录生活最好的方式之一。不需要昂贵的设备，手机也能拍出好照片。

构图是摄影的基础。学会三分法则，将画面分成九宫格，把主体放在交叉点上。注意画面的简洁，避免杂乱的背景分散注意力。

光线是摄影的灵魂。黄金时段（日出后和日落前一小时）的柔和光线最适合拍摄。避免正午强烈的顶光，会产生难看的阴影。

多拍多练是进步的关键。每天拍一张照片，记录生活中的美好瞬间。回看自己的作品，分析优缺点，不断改进。`,
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&h=600&fit=crop',
    ],
    time: '昨天',
    day: '29',
    month: '03',
    comments: 67,
    likes: 234,
    topic: { name: '摄影技巧' },
  },
]

const articleUserInfo = {
  id: 50,
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
  nickname: '生活观察家',
  gender: 'male',
  age: 28,
  school: '自由撰稿人 · 北京',
  location: '北京',
  isFollowing: false,
}

const articleComments: Record<number, PostComment[]> = {
  500: [
    { id: 5001, userId: 60, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '职场新人', gender: 'female', userMeta: '25岁 · 上海 · 互联网', content: '说得太对了！最近正好在思考这个问题，很有启发', time: '1小时前', likes: 15, isLiked: false },
    { id: 5002, userId: 61, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '奋斗青年', gender: 'male', userMeta: '27岁 · 深圳', content: '平衡确实是动态的，需要不断调整，收藏了！', time: '30分钟前', likes: 8, isLiked: true },
    { id: 5003, userId: 62, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '时间管理师', gender: 'female', userMeta: '30岁 · 北京', content: '建议很实用，特别是关于委托任务的部分', time: '10分钟前', likes: 12, isLiked: false },
  ],
  501: [
    { id: 5011, userId: 63, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '独居女孩', gender: 'female', userMeta: '26岁 · 杭州', content: '独居第三年，深有同感！绿植真的能提升幸福感', time: '3小时前', likes: 22, isLiked: true },
    { id: 5012, userId: 64, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '生活家', gender: 'male', userMeta: '29岁 · 成都', content: '断舍离真的很重要，少即是多', time: '2小时前', likes: 18, isLiked: false },
  ],
  502: [
    { id: 5021, userId: 65, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '摄影小白', gender: 'male', userMeta: '24岁 · 广州', content: '手机摄影爱好者来学习了！构图技巧很实用', time: '5小时前', likes: 28, isLiked: false },
    { id: 5022, userId: 66, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop', nickname: '光影捕手', gender: 'female', userMeta: '28岁 · 上海', content: '黄金时段确实是最适合拍照的时间，推荐新手多尝试', time: '4小时前', likes: 15, isLiked: true },
    { id: 5023, userId: 67, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop', nickname: '旅行摄影师', gender: 'male', userMeta: '32岁 · 北京', content: '多拍多练确实是进步的关键，坚持就能看到变化', time: '3小时前', likes: 20, isLiked: false },
  ],
}

// 高考志愿帖子评论 (ID 范围 1-6)
const collegeComments: Record<number, PostComment[]> = {
  1: [
    { id: 101, userId: 2, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '江南风雨', gender: 'female', userMeta: '26岁 · 上海 · 南京大学', content: '说得太对了！当年我就是踩了第3个坑，被调剂到了不喜欢的专业', time: '2小时前', likes: 45, isLiked: false },
    { id: 102, userId: 4, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '春雪化风', gender: 'female', userMeta: '29岁 · 上海', content: '收藏了！今年帮弟弟填志愿，这些建议很实用', time: '1小时前', likes: 32, isLiked: true },
    { id: 103, userId: 5, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: 'jas 66', gender: 'female', userMeta: '30岁 · 上海 · 浙江传媒', content: '作为过来人，完全同意！城市选择真的很重要', time: '30分钟前', likes: 28, isLiked: false },
  ],
  2: [
    { id: 201, userId: 1, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: 'yolo', gender: 'female', userMeta: '30岁 · 上海 · 江西理工', content: '位次比分数更重要，这个观点太对了！每年分数线都在变', time: '3小时前', likes: 56, isLiked: true },
    { id: 202, userId: 3, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '阳光男孩', gender: 'male', userMeta: '29岁 · 杭州 · 浙江大学', content: '浙大不同专业分数差确实很大，建议多研究历年数据', time: '2小时前', likes: 43, isLiked: false },
    { id: 203, userId: 6, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '高考家长', gender: 'male', userMeta: '45岁 · 北京', content: '感谢分享！正在帮孩子研究志愿填报', time: '1小时前', likes: 38, isLiked: false },
  ],
  3: [
    { id: 301, userId: 2, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '江南风雨', gender: 'female', userMeta: '26岁 · 上海 · 南京大学', content: '「专业+技能」这个思路很好！复合型人才确实更受欢迎', time: '4小时前', likes: 67, isLiked: true },
    { id: 302, userId: 5, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: 'jas 66', gender: 'female', userMeta: '30岁 · 上海 · 浙江传媒', content: '传媒+技术的组合现在很火，比如短视频、直播运营', time: '3小时前', likes: 45, isLiked: false },
    { id: 303, userId: 4, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '春雪化风', gender: 'female', userMeta: '29岁 · 上海', content: '兴趣和就业确实难以平衡，建议先了解自己真正喜欢什么', time: '2小时前', likes: 52, isLiked: true },
  ],
  4: [
    { id: 401, userId: 1, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: 'yolo', gender: 'female', userMeta: '30岁 · 上海 · 江西理工', content: '血泪史总结得很到位！服从调剂真的要谨慎', time: '5小时前', likes: 89, isLiked: true },
    { id: 402, userId: 3, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '阳光男孩', gender: 'male', userMeta: '29岁 · 杭州 · 浙江大学', content: '提前批和普通批的时间节点确实容易混淆，建议做时间表', time: '4小时前', likes: 56, isLiked: false },
    { id: 403, userId: 2, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '江南风雨', gender: 'female', userMeta: '26岁 · 上海 · 南京大学', content: '感谢学姐分享！这些经验太宝贵了', time: '3小时前', likes: 48, isLiked: true },
  ],
  5: [
    { id: 501, userId: 4, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '春雪化风', gender: 'female', userMeta: '29岁 · 上海', content: '人工智能确实竞争激烈，但薪资也是真的高', time: '6小时前', likes: 78, isLiked: false },
    { id: 502, userId: 1, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: 'yolo', gender: 'female', userMeta: '30岁 · 上海 · 江西理工', content: '新能源方向确实值得关注，政策支持力度很大', time: '5小时前', likes: 65, isLiked: true },
    { id: 503, userId: 5, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: 'jas 66', gender: 'female', userMeta: '30岁 · 上海 · 浙江传媒', content: '选择专业要看5-10年趋势，这个观点很前瞻！', time: '4小时前', likes: 72, isLiked: true },
  ],
  6: [
    { id: 601, userId: 3, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '阳光男孩', gender: 'male', userMeta: '29岁 · 杭州 · 浙江大学', content: '平行志愿「分数优先」很多人理解错了，感谢科普！', time: '7小时前', likes: 92, isLiked: true },
    { id: 602, userId: 2, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '江南风雨', gender: 'female', userMeta: '26岁 · 上海 · 南京大学', content: '1:1.05的投档比例确实有风险，要注意保底', time: '6小时前', likes: 68, isLiked: false },
    { id: 603, userId: 4, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '春雪化风', gender: 'female', userMeta: '29岁 · 上海', content: '征集志愿是最后的救命稻草，一定要关注！', time: '5小时前', likes: 75, isLiked: true },
  ],
}

// ==================== 辅助函数 ====================

const findMomentFromGlobalData = (postId: number): Moment | undefined => {
  const allMoments = [
    ...globalData.allMoments,
    ...globalData.partnerMoments,
    ...globalData.sincereMoments,
    ...globalData.latestMoments,
    ...globalData.hometownMoments,
    ...globalData.treeHoleMoments,
    ...globalData.alumniMoments,
    ...globalData.peerMoments,
    ...globalData.followingListMoments,
    ...globalData.likeMoments,
    // 注意：诚意贴已单独处理 (ID 范围 2001-2999)，不再包含在此列表中
  ]
  return allMoments.find(m => m.id === postId)
}

const findPostFromGlobalData = (postId: number): YueyuPost | undefined => {
  return globalData.posts.find(p => p.id === postId)
}

// 查找 marriage data 中的动态
const findMarriageMoment = (postId: number): { moment: any; user: any } | undefined => {
  for (const user of marriageUsers) {
    const moment = user.moments?.find((m: any) => m.id === postId)
    if (moment) {
      return { moment, user }
    }
  }
  return undefined
}

// 转换 marriage moment 为 PostDetail
const convertMarriageMomentToPost = (moment: any, user: any): PostDetail => ({
  id: moment.id,
  avatar: user.avatar,
  nickname: user.nickname,
  gender: user.gender,
  isLiked: false,
  meta: user.meta || `${user.age}岁 · ${user.school}`,
  isFollowing: user.isFollowing || false,
  content: moment.content,
  images: moment.img ? [moment.img] : [],
  likes: moment.likes || 0,
  comments: moment.comments || 0,
  activeStatus: '刚刚发布',
  topic: undefined,
  likeUsers: [],
})

const convertUser1MomentToPost = (moment: typeof user1Moments[0]): PostDetail => ({
  id: moment.id,
  avatar: user1Info.avatar,
  nickname: user1Info.nickname,
  gender: user1Info.gender,
  isLiked: false,
  meta: `${user1Info.age}岁 · ${user1Info.school}`,
  isFollowing: user1Info.isFollowing,
  content: moment.content,
  images: moment.images || [],
  likes: moment.likes,
  comments: moment.comments,
  activeStatus: moment.time,
  topic: undefined,
  likeUsers: [],
})

const convertUser3MomentToPost = (moment: typeof user3Moments[0]): PostDetail => ({
  id: moment.id,
  avatar: user3Info.avatar,
  nickname: user3Info.nickname,
  gender: user3Info.gender,
  isLiked: false,
  meta: `${user3Info.age}岁 · ${user3Info.school}`,
  isFollowing: user3Info.isFollowing,
  content: moment.content,
  images: moment.images || [],
  likes: moment.likes,
  comments: moment.comments,
  activeStatus: moment.time,
  topic: undefined,
  likeUsers: [],
})

const convertUser13MomentToPost = (moment: typeof user13Moments[0]): PostDetail => ({
  id: moment.id,
  avatar: user13Info.avatar,
  nickname: user13Info.nickname,
  gender: user13Info.gender,
  isLiked: false,
  meta: user13Info.school,
  isFollowing: user13Info.isFollowing,
  content: moment.content,
  images: moment.images || [],
  likes: moment.likes,
  comments: moment.comments,
  activeStatus: moment.time,
  topic: moment.topic,
  likeUsers: [],
})

const convertUser4MomentToPost = (moment: typeof user4Moments[0]): PostDetail => ({
  id: moment.id,
  avatar: user4Info.avatar,
  nickname: user4Info.nickname,
  gender: user4Info.gender,
  isLiked: false,
  meta: `${user4Info.age}岁 · ${user4Info.school}`,
  isFollowing: user4Info.isFollowing,
  content: moment.content,
  images: moment.images || [],
  likes: moment.likes,
  comments: moment.comments,
  activeStatus: moment.time,
  topic: undefined,
  likeUsers: [],
})

// 转换文章帖子为 PostDetail（带标题的卡片式内容）
const convertArticlePostToPost = (article: typeof articlePosts[0]): PostDetail => ({
  id: article.id,
  avatar: articleUserInfo.avatar,
  nickname: articleUserInfo.nickname,
  gender: articleUserInfo.gender,
  isLiked: false,
  meta: `${articleUserInfo.age}岁 · ${articleUserInfo.school}`,
  isFollowing: articleUserInfo.isFollowing,
  title: article.title,
  content: article.content,
  images: article.images || [],
  likes: article.likes,
  comments: article.comments,
  activeStatus: article.time,
  topic: article.topic,
  likeUsers: [],
})

const convertMomentToPost = (moment: Moment): PostDetail => ({
  id: moment.userId,
  // 特殊处理 post/18（深夜emo）使用卡哇伊男性头像
  avatar: moment.userId === 18
    ? 'https://images.unsplash.com/photo-1614285617882-2e0a3d2d9c5e?w=200&h=200&fit=crop'
    : moment.avatar,
  nickname: moment.nickname,
  gender: moment.gender,
  isLiked: moment.isLiked,
  meta: moment.meta || '',
  isFollowing: moment.isFollowing || false,
  content: moment.content,
  images: moment.images || [],
  likes: moment.likes,
  comments: moment.comments,
  activeStatus: moment.activeStatus || '刚刚活跃',
  topic: moment.topic,
  likeUsers: globalData.likeUsers[moment.nickname] || [],
})

// 转换诚意贴为 PostDetail
const convertChengyiPostToPost = (chengyiPost: typeof globalData.chengyiPosts[0]): PostDetail => ({
  id: chengyiPost.id,
  avatar: chengyiPost.avatar,
  nickname: chengyiPost.name,
  gender: chengyiPost.gender,
  isLiked: chengyiPost.isLiked,
  meta: chengyiPost.meta,
  isFollowing: chengyiPost.isFollowing,
  content: chengyiPost.content,
  images: chengyiPost.images || [],
  likes: chengyiPost.likes,
  comments: chengyiPost.comments,
  activeStatus: chengyiPost.activeStatus,
  topic: chengyiPost.topic,
  likeUsers: globalData.likeUsers[chengyiPost.name] || [],
})

const convertYueyuPostToPost = (yueyuPost: YueyuPost): PostDetail => {
  // 从 usersData 获取用户信息
  const user = usersData[yueyuPost.userId]
  const avatar = user?.avatar || `https://ui-avatars.com/api/?name=${yueyuPost.avatarText}&background=${yueyuPost.avatarColor.replace('#', '')}&color=fff`
  const gender = user?.gender
  const meta = user ? `${user.age}岁 · ${user.location} · ${user.school}` : yueyuPost.time

  return {
    id: yueyuPost.id,
    avatar,
    nickname: yueyuPost.author,
    gender,
    isLiked: yueyuPost.liked,
    meta,
    isFollowing: false,
    title: yueyuPost.title,
    content: yueyuPost.content,
    images: [],
    likes: yueyuPost.likes,
    comments: yueyuPost.comments,
    activeStatus: yueyuPost.time,
    topic: undefined,
    likeUsers: globalData.likeUsers[yueyuPost.author] || [],
  }
}

const convertCollegePostToPost = (collegePost: CollegePost): PostDetail => {
  // 从 usersData 获取用户信息
  const user = usersData[collegePost.userId]
  // 优先使用 collegePost 中指定的头像，确保数据源控制展示内容
  const avatar = collegePost.avatar || user?.avatar || `https://ui-avatars.com/api/?name=${collegePost.avatarText}&background=${collegePost.avatarColor.replace('#', '')}&color=fff`
  const gender = user?.gender || collegePost.gender
  // 优先使用 collegePost.identity（如"浙大校友"），否则使用用户信息
  const meta = collegePost.identity || (user ? `${user.age}岁 · ${user.location} · ${user.school}` : `${collegePost.age}岁 · ${collegePost.city} · ${collegePost.school}`)

  return {
    id: collegePost.id,
    avatar,
    nickname: collegePost.author,
    gender,
    isLiked: collegePost.liked,
    meta,
    isFollowing: collegePost.isFollowing,
    title: collegePost.title,
    content: collegePost.content,
    images: [],
    likes: collegePost.likes,
    comments: collegePost.comments,
    activeStatus: '刚刚',
    topic: collegePost.isEssence ? { name: '精华帖' } : undefined,
    likeUsers: globalData.likeUsers[collegePost.author] || [],
    isEssence: collegePost.isEssence || false,
  }
}

// 转换择业帖子为 PostDetail（ID 范围 101-308 等）
const convertCareerPostToPost = (careerPost: any): PostDetail => {
  return {
    id: careerPost.id,
    avatar: careerPost.avatar,
    nickname: careerPost.username,
    gender: undefined,
    isLiked: careerPost.isLiked || false,
    meta: careerPost.userTitle || '',
    isFollowing: false,
    title: careerPost.title,
    content: careerPost.content,
    images: [],
    likes: careerPost.likes || 0,
    comments: careerPost.comments || 0,
    activeStatus: '刚刚',
    topic: careerPost.isEssence ? { name: '精华帖' } : undefined,
    likeUsers: [],
    isEssence: careerPost.isEssence || false,
  }
}

// 转换婚恋理论实践 Moment 为 PostDetail（ID 8001~8005）
const convertMarriageTheoryMomentToPost = (moment: typeof marriageTheoryMoments[0]): PostDetail => ({
  id: moment.id,
  avatar: moment.avatar,
  nickname: moment.nickname,
  gender: moment.gender,
  isLiked: moment.isLiked,
  meta: moment.meta || '',
  isFollowing: moment.isFollowing || false,
  content: moment.content,
  images: [],
  likes: moment.likes,
  comments: moment.comments,
  activeStatus: moment.activeStatus || '刚刚活跃',
  topic: moment.topic,
  likeUsers: globalData.likeUsers[moment.nickname] || [],
})

// 生成 marriage data 的评论
const generateMarriageComments = (postId: number): PostComment[] => {
  const commentsMap: Record<number, PostComment[]> = {
    // Min 的评论 - 结合项目中已有的用户，包含更多评论数据
    4201: [
      { id: 420101, userId: 23, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '小雅', gender: 'female', userMeta: '26岁 · 上海 · 本科 · 互联网', content: '这个展我也想去！在哪里呀？设计师的眼光一定很棒～', time: '2小时前', likes: 8, isLiked: false },
      { id: 420102, userId: 43, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '诗涵', gender: 'female', userMeta: '25岁 · 杭州 · 本科 · 教育', content: '设计师的灵感来源真的很重要呢！每次看你的动态都觉得很有品味✨', time: '1小时前', likes: 5, isLiked: true },
      { id: 420103, userId: 3, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '美食探店', gender: 'female', userMeta: '26岁 · 上海', content: '求展的具体位置！本周末也想去打卡', time: '50分钟前', likes: 3, isLiked: false },
      { id: 420104, userId: 4, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '阳光男孩', gender: 'male', userMeta: '29岁 · 杭州 · 程序员', content: '艺术细胞满满！期待更多分享', time: '35分钟前', likes: 6, isLiked: false },
      { id: 420105, userId: 6, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop', nickname: '文学青年', gender: 'male', userMeta: '30岁 · 浦东', content: '展品的风格看起来很有设计感，是什么主题的展览呀？', time: '20分钟前', likes: 4, isLiked: false },
      { id: 420106, userId: 7, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '阅读达人', gender: 'female', userMeta: '25岁 · 长宁区', content: '拍照技术很好！构图和光线都很专业📸', time: '15分钟前', likes: 7, isLiked: true },
      { id: 420107, userId: 13, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '秦腔老陕', gender: 'male', userMeta: '35岁 · 北京', content: '设计师的视角就是不一样，能看出很多细节', time: '10分钟前', likes: 3, isLiked: false },
      { id: 420108, userId: 1, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: 'yolo', gender: 'female', userMeta: '30岁 · 上海', content: '最近正好想找灵感，这个展看起来不错！', time: '5分钟前', likes: 5, isLiked: false },
    ],
    4202: [
      { id: 420201, userId: 10, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop', nickname: '文艺青年', gender: 'male', userMeta: '26岁 · 上海', content: '哪家咖啡馆？环境看起来很不错，适合画图', time: '3小时前', likes: 7, isLiked: false },
      { id: 420202, userId: 23, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '小雅', gender: 'female', userMeta: '26岁 · 上海', content: '咖啡控认证！下次一起去探店呀☕', time: '2小时前', likes: 9, isLiked: true },
      { id: 420203, userId: 5, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '书虫', gender: 'female', userMeta: '27岁 · 上海', content: '这种慢生活真的很治愈～', time: '1小时前', likes: 4, isLiked: false },
      { id: 420204, userId: 11, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '咖啡爱好者', gender: 'male', userMeta: '28岁 · 上海', content: '看图片就知道是哪家了！常去的一家，氛围确实很好', time: '45分钟前', likes: 6, isLiked: false },
      { id: 420205, userId: 12, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '文艺少女', gender: 'female', userMeta: '24岁 · 上海', content: '画图+发呆+咖啡 = 完美周末！', time: '30分钟前', likes: 8, isLiked: true },
      { id: 420206, userId: 8, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '烘焙小白', gender: 'female', userMeta: '24岁 · 上海', content: '求咖啡馆地址！看起来很适合拍照', time: '20分钟前', likes: 5, isLiked: false },
    ],
    // 小雅的评论 - 结合项目中已有的用户
    2301: [
      { id: 230101, userId: 42, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: 'Min', gender: 'female', userMeta: '27岁 · 上海 · 硕士 · 设计', content: '这家我也去过！环境很棒，拿铁确实好喝☕', time: '1小时前', likes: 12, isLiked: true },
      { id: 230102, userId: 43, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '诗涵', gender: 'female', userMeta: '25岁 · 杭州 · 本科 · 教育', content: '下次去上海找你喝咖啡！听说那家很有名', time: '30分钟前', likes: 8, isLiked: false },
      { id: 230103, userId: 6, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop', nickname: '文学青年', gender: 'male', userMeta: '30岁 · 浦东', content: '静安区的咖啡馆确实不错，收藏了', time: '2小时前', likes: 5, isLiked: false },
    ],
    2302: [
      { id: 230201, userId: 42, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: 'Min', gender: 'female', userMeta: '27岁 · 上海', content: '工作日确实需要咖啡续命😂', time: '2小时前', likes: 8, isLiked: true },
      { id: 230202, userId: 7, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '阅读达人', gender: 'female', userMeta: '25岁 · 长宁区', content: '互联网人同感！下午三点必须来一杯', time: '1小时前', likes: 6, isLiked: false },
      { id: 230203, userId: 11, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '咖啡爱好者', gender: 'male', userMeta: '28岁 · 上海', content: '推荐你试试冷萃，夏天喝很清爽', time: '30分钟前', likes: 4, isLiked: false },
    ],
    // 诗涵的评论 - 结合项目中已有的用户
    4301: [
      { id: 430101, userId: 42, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: 'Min', gender: 'female', userMeta: '27岁 · 上海', content: '孩子们一定很喜欢你💕有温度的教育工作者', time: '2小时前', likes: 15, isLiked: false },
      { id: 430102, userId: 23, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '小雅', gender: 'female', userMeta: '26岁 · 上海', content: '教育工作者真的很伟大！孩子们很幸运遇到你', time: '1小时前', likes: 11, isLiked: true },
      { id: 430103, userId: 8, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '烘焙小白', gender: 'female', userMeta: '24岁 · 上海', content: '手工课一定很有趣！我也想做手工😊', time: '3小时前', likes: 7, isLiked: false },
    ],
    4302: [
      { id: 430201, userId: 42, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: 'Min', gender: 'female', userMeta: '27岁 · 上海', content: '西湖的秋天一定很美！有机会去杭州找你玩', time: '3小时前', likes: 9, isLiked: false },
      { id: 430202, userId: 9, avatar: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=100&h=100&fit=crop', nickname: '甜点师', gender: 'male', userMeta: '32岁 · 上海', content: '杭州西湖确实美，上次去还是去年秋天', time: '2小时前', likes: 6, isLiked: false },
      { id: 430203, userId: 12, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '文艺少女', gender: 'female', userMeta: '24岁 · 上海', content: '风景如画！求拍照地点推荐', time: '1小时前', likes: 5, isLiked: true },
    ],
  }
  return commentsMap[postId] || []
}

// 婚恋理论实践 Moment 评论生成（ID 范围 8001-8005）
const generateMarriageTheoryComments = (postId: number): PostComment[] => {
  const commentsMap: Record<number, PostComment[]> = {
    8001: [
      { id: 800101, userId: 50, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '小可爱', gender: 'female', userMeta: '95年 · 杭州 · 本科 · 互联网', content: '哈哈哈，笑死我了😂', time: '10分钟前回复', likes: 12, isLiked: false },
      { id: 800102, userId: 51, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '匿名用户', gender: 'male', userMeta: '93年 · 北京 · 硕士 · 金融', content: '祝你早日找到对象！', time: '25分钟前回复', likes: 5, isLiked: false },
      { id: 800103, userId: 52, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '情感小白', gender: 'female', userMeta: '96年 · 上海 · 本科', content: '说得太好了，安全型依恋真的是我向往的状态', time: '40分钟前回复', likes: 18, isLiked: true },
      { id: 800104, userId: 53, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '理性思考者', gender: 'male', userMeta: '91年 · 深圳 · 硕士', content: '学习了，原来这就是安全型依恋的表现', time: '1小时前回复', likes: 7, isLiked: false },
      { id: 800105, userId: 54, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '恋爱中的人', gender: 'female', userMeta: '94年 · 广州 · 本科', content: '和男朋友看完这篇，决定一起努力建立安全感💕', time: '2小时前回复', likes: 23, isLiked: false },
    ],
    8002: [
      { id: 800201, userId: 55, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '焦虑星人', gender: 'female', userMeta: '97年 · 成都 · 本科', content: '这不就是在说我吗...每次消息不回就胡思乱想', time: '15分钟前回复', likes: 31, isLiked: true },
      { id: 800202, userId: 56, avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop', nickname: '独立女性', gender: 'female', userMeta: '94年 · 北京 · 硕士', content: '以前也是焦虑型，后来学会爱自己就好多了', time: '35分钟前回复', likes: 19, isLiked: false },
      { id: 800203, userId: 57, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '心理学爱好者', gender: 'male', userMeta: '92年 · 武汉 · 博士', content: '从依恋理论角度看，焦虑型往往和早期经历有关', time: '1小时前回复', likes: 14, isLiked: true },
    ],
    8003: [
      { id: 800301, userId: 58, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '回避型本人', gender: 'male', userMeta: '93年 · 南京 · 硕士', content: '看到这篇有点扎心...确实习惯性逃避亲密关系', time: '20分钟前回复', likes: 27, isLiked: false },
      { id: 800302, userId: 59, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '温暖治愈', gender: 'female', userMeta: '95年 · 杭州 · 本科', content: '回避不是错，只是需要更多勇气去信任❤️', time: '50分钟前回复', likes: 16, isLiked: true },
    ],
    8004: [
      { id: 800401, userId: 60, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '追与逃', gender: 'male', userMeta: '91年 · 上海 · 本科', content: '追逃模式真的太真实了！焦虑配回避就是灾难组合😭', time: '10分钟前回复', likes: 42, isLiked: false },
      { id: 800402, userId: 61, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '磨合中的情侣', gender: 'female', userMeta: '96年 · 北京', content: '我和对象就是这样，一个追一个躲，正在努力学习调整', time: '30分钟前回复', likes: 21, isLiked: true },
      { id: 800403, userId: 62, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '心理咨询师助理', gender: 'female', userMeta: '98年 · 广州', content: '建议双方都了解一下彼此的依恋类型，沟通会顺畅很多', time: '1小时前回复', likes: 13, isLiked: false },
    ],
    8005: [
      { id: 800501, userId: 63, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '治愈系读者', gender: 'female', userMeta: '95年 · 深圳', content: '看完泪目了...原生家庭的伤确实需要爱来修复', time: '5分钟前回复', likes: 35, isLiked: true },
      { id: 800502, userId: 64, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '成熟的爱', gender: 'male', userMeta: '89年 · 杭州 · 已婚', content: '结婚五年了，确实如文中所说，好的婚姻就是彼此治愈', time: '20分钟前回复', likes: 28, isLiked: false },
      { id: 800503, userId: 65, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '学习中', gender: 'female', userMeta: '97年 · 上海', content: '正在学习如何做真实的自己，这篇文章给了很大力量✨', time: '45分钟前回复', likes: 17, isLiked: true },
    ],
  }
  return commentsMap[postId] || []
}

// 婚恋理论实践 Moment 点赞用户生成
const generateMarriageTheoryLikeUsers = (): LikeUser[] => {
  return [
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  ]
}

// ==================== API 函数 ====================

/**
 * 获取帖子详情
 * @param postId 帖子ID
 * @returns Promise<PostDetail>
 */
export async function fetchPostDetail(postId: number): Promise<PostDetail> {
  // 模拟网络延迟
  await simulateDelay(300)

  // 确保数据已初始化
  initData()

  // 尝试从高考志愿帖子中查找 (ID 范围 1-8) — 优先查找，避免被 userMoment 映射拦截
  const collegePost = collegePosts.find(p => p.id === postId)
  if (collegePost) {
    console.log('[fetchPostDetail] 找到高考志愿帖子:', collegePost.id, collegePost.title)
    return convertCollegePostToPost(collegePost)
  }

  // 处理 post/1 - 映射到 user/1 的第一条动态 (id: 100)
  if (postId === 1) {
    const user1Moment = user1Moments.find(m => m.id === 100)
    if (user1Moment) {
      const post = convertUser1MomentToPost(user1Moment)
      return { ...post, id: 1 } // 确保返回的 id 是 1
    }
  }

  // 处理 post/4 - 映射到 user/4 的第一条动态 (id: 400)
  if (postId === 4) {
    const user4Moment = user4Moments.find(m => m.id === 400)
    if (user4Moment) {
      const post = convertUser4MomentToPost(user4Moment)
      return { ...post, id: 4 } // 确保返回的 id 是 4
    }
  }

  // 处理诚意贴 (ID 范围 2001-2999)
  if (postId >= 2001 && postId <= 2999) {
    const chengyiPost = globalData.chengyiPosts.find(p => p.id === postId)
    if (chengyiPost) {
      console.log('[fetchPostDetail] 找到诚意贴:', chengyiPost.id)
      return convertChengyiPostToPost(chengyiPost)
    }
  }

  // 尝试从择业帖子中查找 (ID 范围 3001-3999)
  try {
    const careerPost = await fetchCareerPostDetail(postId)
    console.log('[fetchPostDetail] 找到择业帖子:', careerPost.id, careerPost.title)
    return careerPost
  } catch (error) {
    console.log('[fetchPostDetail] 未找到择业帖子:', postId)
  }

  // 尝试从择业菜单数据中查找 (ID 范围 101-308 等)
  for (const key in menuCardsData) {
    const careerPost = menuCardsData[key].find((p: any) => p.id === postId)
    if (careerPost) {
      console.log('[fetchPostDetail] 找到择业菜单帖子:', careerPost.id, careerPost.title)
      return convertCareerPostToPost(careerPost)
    }
  }

  // 尝试从 user/1 的动态数据中查找 (ID 范围 100-103)
  const user1Moment = user1Moments.find(m => m.id === postId)
  if (user1Moment) {
    return convertUser1MomentToPost(user1Moment)
  }

  // 先尝试从 user/3 的动态数据中查找
  const user3Moment = user3Moments.find(m => m.id === postId)
  if (user3Moment) {
    return convertUser3MomentToPost(user3Moment)
  }

  // 尝试从 user/4 的动态数据中查找 (ID 范围 400-405)
  const user4Moment = user4Moments.find(m => m.id === postId)
  if (user4Moment) {
    return convertUser4MomentToPost(user4Moment)
  }

  // 尝试从 user/13 的动态数据中查找
  if (postId === 13) {
    const user13Moment = user13Moments.find(m => m.id === postId)
    if (user13Moment) {
      return convertUser13MomentToPost(user13Moment)
    }
  }

  // 尝试从 marriage data 的动态数据中查找 (ID 范围 2301-2302, 4201-4202, 4301-4302)
  const marriageMoment = findMarriageMoment(postId)
  if (marriageMoment) {
    return convertMarriageMomentToPost(marriageMoment.moment, marriageMoment.user)
  }

  // 尝试从 Moment 数据中查找
  const moment = findMomentFromGlobalData(postId)
  if (moment) {
    return convertMomentToPost(moment)
  }

  // 尝试从悦目帖子中查找
  const yueyuPost = findPostFromGlobalData(postId)
  if (yueyuPost) {
    console.log('[fetchPostDetail] 找到 yueyuPost:', yueyuPost.id)
    return convertYueyuPostToPost(yueyuPost)
  }

  // 尝试从文章帖子中查找 (ID 范围 500-599)
  const articlePost = articlePosts.find(p => p.id === postId)
  if (articlePost) {
    console.log('[fetchPostDetail] 找到文章帖子:', articlePost.id, articlePost.title)
    return convertArticlePostToPost(articlePost)
  }

  // 尝试从婚恋理论实践帖子中查找 (ID 范围 31-35)
  const marriageTheoryPost = marriageTheoryPostsData.find(p => p.id === postId)
  if (marriageTheoryPost) {
    console.log('[fetchPostDetail] 找到婚恋理论实践帖子:', marriageTheoryPost.id, marriageTheoryPost.title)
    return marriageTheoryPost
  }

  // 尝试从婚恋理论实践 Moment 中查找 (ID 范围 8001-8005) — Community 页面展示的数据源
  const marriageTheoryMoment = marriageTheoryMoments.find(m => m.id === postId)
  if (marriageTheoryMoment) {
    console.log('[fetchPostDetail] 找到婚恋理论实践 Moment:', marriageTheoryMoment.id, marriageTheoryMoment.nickname)
    return convertMarriageTheoryMomentToPost(marriageTheoryMoment)
  }

  console.error('[fetchPostDetail] 未找到帖子:', postId)
  throw new Error(`Post not found: ${postId}`)
}

/**
 * 获取帖子评论列表
 * @param postId 帖子ID
 * @returns Promise<PostComment[]>
 */
export async function fetchPostComments(postId: number): Promise<PostComment[]> {
  await simulateDelay(200)

  initData()

  // 处理 post/1 的评论 - 映射到 user/1 的第一条动态评论 (id: 100)
  if (postId === 1) {
    return (user1Comments[100] || []).map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
    }))
  }

  // 处理 post/4 的评论 - 映射到 user/4 的第一条动态评论 (id: 400)
  if (postId === 4) {
    return (user4Comments[400] || []).map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
    }))
  }

  // 处理诚意贴评论 (ID 范围 2001-2999)
  if (postId >= 2001 && postId <= 2999) {
    const chengyiPost = globalData.chengyiPosts.find(p => p.id === postId)
    if (chengyiPost) {
      return (globalData.comments[chengyiPost.name] || []).map(c => ({
        ...c,
        userId: c.userId || getUserIdByNickname(c.nickname),
        userMeta: c.meta || '',
      }))
    }
  }

  // user/1 的评论 (ID 范围 100-103)
  if (postId >= 100 && postId <= 103) {
    return (user1Comments[postId] || []).map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
    }))
  }

  // user/3 的评论 (ID 范围 301-304)
  if (postId >= 301 && postId <= 304) {
    return (user3Comments[postId] || []).map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
    }))
  }

  // user/4 的评论 (ID 范围 400-405)
  if (postId >= 400 && postId <= 405) {
    return (user4Comments[postId] || []).map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
    }))
  }

  // 文章帖子评论 (ID 范围 500-599)
  if (postId >= 500 && postId <= 599) {
    return (articleComments[postId] || []).map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
    }))
  }

  // 高考志愿帖子评论 (ID 范围 1-6)
  if (postId >= 1 && postId <= 6) {
    return (collegeComments[postId] || []).map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
    }))
  }

  // user/13 的评论
  if (postId === 13) {
    return (user13Comments[postId] || []).map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
    }))
  }

  // marriage data 的评论 (ID 范围 2301-2302, 4201-4202, 4301-4302)
  if ((postId >= 2301 && postId <= 2302) || (postId >= 4201 && postId <= 4202) || (postId >= 4301 && postId <= 4302)) {
    return generateMarriageComments(postId)
  }

  // 从 globalData 查找
  const moment = findMomentFromGlobalData(postId)
  if (moment) {
    const comments = globalData.comments[moment.nickname] || []
    return comments.map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
      userMeta: c.meta || '',
    }))
  }

  // 从悦目帖子查找
  const yueyuPost = findPostFromGlobalData(postId)
  if (yueyuPost) {
    const comments = globalData.comments[yueyuPost.author] || []
    return comments.map(c => ({
      ...c,
      userId: c.userId || getUserIdByNickname(c.nickname),
      userMeta: c.meta || '',
    }))
  }

  // 处理择业帖子评论 (ID 范围 3001-3999)
  if (postId >= 3001 && postId <= 3999) {
    // 返回空数组作为默认值
    return []
  }

  // 处理择业菜单帖子评论 (ID 范围 101-308 等)
  for (const key in menuCardsData) {
    const careerPost = menuCardsData[key].find((p: any) => p.id === postId)
    if (careerPost) {
      return []
    }
  }

  // 婚恋理论实践 Moment 评论 (ID 范围 8001-8005)
  if (postId >= 8001 && postId <= 8005) {
    const marriageTheoryMoment = marriageTheoryMoments.find(m => m.id === postId)
    if (marriageTheoryMoment) {
      return globalData.comments[marriageTheoryMoment.nickname] || generateMarriageTheoryComments(postId)
    }
  }

  return []
}

/**
 * 获取点赞用户列表
 * @param postId 帖子ID
 * @returns Promise<LikeUser[]>
 */
export async function fetchLikeUsers(postId: number): Promise<LikeUser[]> {
  await simulateDelay(150)

  initData()

  // 处理诚意贴点赞用户 (ID 范围 2001-2999)
  if (postId >= 2001 && postId <= 2999) {
    const chengyiPost = globalData.chengyiPosts.find(p => p.id === postId)
    if (chengyiPost) {
      return globalData.likeUsers[chengyiPost.name] || []
    }
  }

  // user/3 的点赞用户 (ID 范围 301-304)
  if (postId >= 301 && postId <= 304) {
    return [
      { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    ]
  }

  // user/4 的点赞用户 (ID 范围 400-405)
  if (postId >= 400 && postId <= 405) {
    return [
      { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
    ]
  }

  // user/13 的点赞用户
  if (postId === 13) {
    return [
      { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
      { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    ]
  }

  // 从 globalData 查找
  const moment = findMomentFromGlobalData(postId)
  if (moment) {
    return globalData.likeUsers[moment.nickname] || []
  }

  // 从悦目帖子查找
  const yueyuPost = findPostFromGlobalData(postId)
  if (yueyuPost) {
    return globalData.likeUsers[yueyuPost.author] || []
  }

  // 处理择业帖子点赞用户 (ID 范围 3001-3999)
  if (postId >= 3001 && postId <= 3999) {
    // 返回空数组作为默认值
    return []
  }

  // 处理择业菜单帖子点赞用户 (ID 范围 101-308 等)
  for (const key in menuCardsData) {
    const careerPost = menuCardsData[key].find((p: any) => p.id === postId)
    if (careerPost) {
      return []
    }
  }

  // 婚恋理论实践 Moment 点赞用户 (ID 范围 8001-8005)
  if (postId >= 8001 && postId <= 8005) {
    const marriageTheoryMoment = marriageTheoryMoments.find(m => m.id === postId)
    if (marriageTheoryMoment) {
      return globalData.likeUsers[marriageTheoryMoment.nickname] || generateMarriageTheoryLikeUsers()
    }
  }

  return []
}

/**
 * 切换点赞状态
 * @param postId 帖子ID
 * @param isLiked 当前点赞状态
 * @returns Promise<boolean> 新的点赞状态
 */
export async function togglePostLike(postId: number): Promise<boolean> {
  await simulateDelay(200)

  // 初始化数据
  initData()

  // 1. 检查是否是悦目帖子 (ID 范围 1001-1999)
  const yueyuPost = globalData.posts.find(p => p.id === postId)
  if (yueyuPost) {
    const newIsLiked = !yueyuPost.liked
    yueyuPost.liked = newIsLiked
    yueyuPost.likes += newIsLiked ? 1 : -1
    // 保存到 localStorage
    localStorage.setItem('hm_posts', JSON.stringify(globalData.posts))
    return newIsLiked
  }

  // 2. 检查是否是诚意贴 (ID 范围 2001-2999)
  const chengyiPost = globalData.chengyiPosts.find(p => p.id === postId)
  if (chengyiPost) {
    const newIsLiked = !chengyiPost.isLiked
    chengyiPost.isLiked = newIsLiked
    chengyiPost.likes += newIsLiked ? 1 : -1
    // 保存到 localStorage
    localStorage.setItem('hm_chengyi_posts', JSON.stringify(globalData.chengyiPosts))
    return newIsLiked
  }

  // 3. 检查是否是文章帖子 (ID 范围 500-599)
  const articlePost = articlePosts.find(p => p.id === postId)
  if (articlePost) {
    const newIsLiked = !articlePost.liked
    articlePost.liked = newIsLiked
    articlePost.likes += newIsLiked ? 1 : -1
    return newIsLiked
  }

  // 4. 检查是否是择业帖子 (ID 范围 3001-3999)
  try {
    return await toggleCareerPostLike(postId)
  } catch (error) {
    console.log('[togglePostLike] 未找到择业帖子:', postId)
  }

  return false
}

/**
 * 切换关注状态
 * @param userId 用户ID
 * @param isFollowing 当前关注状态
 * @returns Promise<boolean> 新的关注状态
 */
export async function toggleFollow(userId: number, isFollowing: boolean): Promise<boolean> {
  await simulateDelay(200)
  return !isFollowing
}

/**
 * 提交评论
 * @param postId 帖子ID
 * @param content 评论内容
 * @returns Promise<PostComment>
 */
export async function submitComment(postId: number, content: string): Promise<PostComment> {
  await simulateDelay(300)
  
  return {
    id: Date.now(),
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    nickname: '我',
    userMeta: '',
    content,
    time: '刚刚',
    likes: 0,
    isLiked: false,
  }
}

/**
 * 切换评论点赞状态
 * @param commentId 评论ID
 * @param isLiked 当前点赞状态
 * @returns Promise<boolean> 新的点赞状态
 */
export async function toggleCommentLike(commentId: number, isLiked: boolean): Promise<boolean> {
  await simulateDelay(150)
  
  // 初始化数据
  initData()
  
  // 在所有评论中查找并更新
  const newIsLiked = !isLiked
  
  // 遍历 globalData.comments 中的所有评论组
  for (const key in globalData.comments) {
    const comments = globalData.comments[key]
    const comment = comments.find(c => c.id === commentId)
    if (comment) {
      comment.isLiked = newIsLiked
      comment.likes += newIsLiked ? 1 : -1
      // 保存到 localStorage (使用正确的键名 hm_comments)
      localStorage.setItem('hm_comments', JSON.stringify(globalData.comments))
      return newIsLiked
    }
  }
  
  // 检查 articleComments
  for (const key in articleComments) {
    const comments = articleComments[key as unknown as number]
    const comment = comments.find(c => c.id === commentId)
    if (comment) {
      comment.isLiked = newIsLiked
      comment.likes += newIsLiked ? 1 : -1
      return newIsLiked
    }
  }
  
  return newIsLiked
}

/**
 * 更新 user/1 的第一条动态内容 (post/1)
 * @param newContent 新的内容
 */
export function updateUser1Moment(newContent: string): void {
  if (user1Moments[0]) {
    user1Moments[0].content = newContent
    console.log('[updateUser1Moment] 已更新 post/1 内容:', newContent.substring(0, 50) + '...')
  }
}

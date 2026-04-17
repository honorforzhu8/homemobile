// Community.vue 所有数据类型和模拟数据

// ==================== 类型定义 ====================

// 动态数据接口
export interface Moment {
  id?: number
  userId: number
  avatar: string
  nickname: string
  gender?: 'male' | 'female'
  meta?: string
  content: string
  images?: string[]
  comments: number
  likes: number
  isLiked: boolean
  isFollowing?: boolean
  isExpanded?: boolean
  activeStatus?: string
  topic?: { name: string }
  activity?: { name: string }
  partnerType?: string
}

// 评论数据接口
export interface Comment {
  id: number
  userId?: number
  avatar: string
  nickname: string
  gender?: string
  meta?: string
  content: string
  time: string
  likes: number
  isLiked: boolean
  replies?: Comment[]
}

// 点赞用户接口
export interface LikeUser {
  avatar: string
}

// 话题项接口
export interface TopicItem {
  id: number
  name: string
  image: string
}

// 话题分页接口
export interface TopicPage {
  hotTopic: {
    id: number
    title: string
    description: string
    image: string
    views: string
    participants: string[]
  }
  topics: TopicItem[]
}

// ==================== 模拟数据 ====================

// 全部动态数据
export const allMoments: Moment[] = [
  {
    id: 7001,
    userId: 4,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '春雪化风',
    gender: 'female',
    isLiked: false,
    meta: '97年 · 上海 · 同行业',
    isFollowing: false,
    content: '赶紧让我找到对象，老天爷别让我跪下来求你的🙏',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop',
    ],
    comments: 39,
    likes: 145,
    activeStatus: '刚刚活跃',
    topic: { name: '分享三观' },
  },
  {
    id: 7002,
    userId: 5,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop',
    nickname: 'Freesprite',
    gender: 'female',
    isLiked: false,
    meta: '93年 · 上海 · 年薪20w+',
    isFollowing: false,
    content: '祝所有的女性都不被定义',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300&h=300&fit=crop',
    ],
    comments: 12,
    likes: 89,
    activeStatus: '2小时前活跃',
  },
]

// 找搭子动态数据
export const partnerMoments: Moment[] = [
  {
    id: 7101,
    userId: 6,
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop',
    nickname: '文学青年',
    gender: 'male',
    isLiked: false,
    meta: '30岁 · 上海 · 文学硕士',
    isFollowing: false,
    partnerType: '读书分享搭子',
    content: '想找个可以一起读书分享的朋友，最近在读《百年孤独》，欢迎交流读书心得！',
    comments: 0,
    likes: 6,
    activeStatus: '最近活跃',
    topic: { name: '他的100种模样' },
  },
  {
    id: 7102,
    userId: 7,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '橙',
    gender: 'female',
    isLiked: false,
    meta: '98年 · 上海 · 硕士',
    isFollowing: false,
    content: '哈哈哈哈，我看到你了\n给自己月底的剧本杀摇一个白怜\n各位老师看看孩子\n白怜，我看到你了！！！！！',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
    ],
    comments: 8,
    likes: 15,
  },
]

// 诚意帖动态数据
export const sincereMoments: Moment[] = [
  {
    id: 7201,
    userId: 8,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '官官',
    gender: 'female',
    isLiked: false,
    meta: '90年 · 上海 · 硕士',
    isFollowing: false,
    content: '90年新上海人，射手座，ESTJ。\n朋友偶尔会调侃我是个"拥有强大CPU的女人"——问题解决能力还不错，工作上比较认真甚至有点较真，但生活里反而随性很多，既喜欢分享，也能享受独处。',
    images: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop',
    ],
    comments: 2,
    likes: 7,
    activeStatus: '6小时前发布',
    topic: { name: '发点朋友圈没吃过的细糠' },
  },
]

// 最新动态数据
export const latestMoments: Moment[] = [
  {
    id: 7301,
    userId: 9,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    nickname: '嘉卉',
    gender: 'female',
    isLiked: false,
    meta: '95年 · 上海 · 211硕士',
    isFollowing: false,
    content: '拓一纸马年欢喜~\n女神节快乐！\n愿我们：马上优秀，马上发光，活成自己喜欢的模样，奔赴所有美好与温柔。💫',
    images: [
      'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop',
    ],
    comments: 1,
    likes: 6,
    activeStatus: '25分钟前发布',
    topic: { name: '她的100种模样' },
  },
  {
    id: 7302,
    userId: 10,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    nickname: '爱溜达的7788',
    gender: 'female',
    isLiked: false,
    meta: '90年 · 上海 · 本科',
    isFollowing: false,
    content: '春节过后立马春天🌱',
    images: [
      'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1496062031456-07b8f162a322?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=300&h=300&fit=crop',
    ],
    comments: 3,
    likes: 12,
  },
]

// 同乡动态数据
export const hometownMoments: Moment[] = [
  {
    id: 7401,
    userId: 11,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    nickname: '江南小调',
    gender: 'female',
    isLiked: false,
    meta: '94年 · 上海 · 江苏南京',
    isFollowing: false,
    content: '来上海五年了，还是很想念家乡的盐水鸭和鸭血粉丝汤。有没有江苏的老乡，周末可以一起约个饭，聊聊家乡的变化~ #江苏老乡 #家乡味道',
    images: [
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop',
    ],
    comments: 5,
    likes: 18,
    activeStatus: '1小时前活跃',
    topic: { name: '同乡聚会' },
  },
  {
    id: 7402,
    userId: 12,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '川妹子在上海',
    gender: 'female',
    isLiked: false,
    meta: '92年 · 上海 · 四川成都',
    isFollowing: false,
    content: '作为一个无辣不欢的四川人，在上海找一家正宗的川菜馆真的太难了！求推荐好吃的火锅店，最好能有老乡一起去吃！ #四川老乡 #寻找家乡味',
    images: [
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=400&fit=crop',
    ],
    comments: 12,
    likes: 25,
    activeStatus: '3小时前发布',
    topic: { name: '寻找家乡味' },
  },
  {
    id: 7403,
    userId: 13,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    nickname: '秦腔老陕',
    gender: 'male',
    isLiked: false,
    meta: '90年 · 北京 · 陕西西安',
    isFollowing: false,
    content: '今年春节回家，2月5号北京回西安，车找人，还能坐3个人。有没有老乡一起拼车回家？路上聊聊天，不孤单！会开车的更好，可以换着开~ #陕西老乡 #拼车回家',
    images: [
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=400&fit=crop',
    ],
    comments: 8,
    likes: 32,
    activeStatus: '30分钟前发布',
    topic: { name: '拼车回家' },
  },
  {
    id: 7404,
    userId: 14,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    nickname: '东北大妞',
    gender: 'female',
    isLiked: false,
    meta: '95年 · 深圳 · 黑龙江哈尔滨',
    isFollowing: false,
    content: '在深圳待了3年，每次听到东北话都觉得特别亲切！有没有黑龙江的老乡，周末一起去吃铁锅炖啊？我请客！就想听几句家乡话，太怀念了 😭 #黑龙江老乡 #东北人 #家乡话',
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop',
    ],
    comments: 15,
    likes: 45,
    activeStatus: '2小时前活跃',
    topic: { name: '老乡社交' },
  },
  {
    id: 7405,
    userId: 15,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    nickname: '岭南客家人',
    gender: 'male',
    isLiked: false,
    meta: '88年 · 上海 · 广东梅州',
    isFollowing: false,
    content: '妈妈寄来的客家娘酒和梅菜干到了！想念这一口家乡味太久了。有客家人吗？来一起喝杯娘酒，说说客家话，解解乡愁~ #广东老乡 #客家人 #家乡特产',
    images: [
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=400&fit=crop',
    ],
    comments: 22,
    likes: 58,
    activeStatus: '5小时前发布',
    topic: { name: '分享家乡特产' },
  },
  {
    id: 7406,
    userId: 16,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
    nickname: '湘妹子',
    gender: 'female',
    isLiked: false,
    meta: '96年 · 杭州 · 湖南长沙',
    isFollowing: false,
    content: '周末想回长沙看看，有没有老乡知道现在高铁票好买吗？或者有没有顺路的车？想家了，想吃妈妈做的剁椒鱼头了🥺 #湖南老乡 #回家 #湘菜',
    images: [],
    comments: 6,
    likes: 19,
    activeStatus: '刚刚发布',
    topic: { name: '回家路线' },
  },
]

// 树洞动态数据
export const treeHoleMoments: Moment[] = [
  {
    id: 7501,
    userId: 17,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
    nickname: '匿名用户',
    gender: 'female',
    isLiked: false,
    meta: '树洞 · 刚刚',
    isFollowing: false,
    content: '最近工作压力好大，每天都加班到很晚，感觉自己的生活完全被工作占据了。想辞职但又怕找不到更好的工作，好纠结啊...',
    comments: 23,
    likes: 56,
    activeStatus: '刚刚发布',
    topic: { name: '职场树洞' },
  },
  {
    id: 7502,
    userId: 18,
    avatar: 'https://images.unsplash.com/photo-1614285617882-2e0a3d2d9c5e?w=200&h=200&fit=crop',
    nickname: '深夜emo',
    gender: 'male',
    isLiked: false,
    meta: '树洞 · 2小时前',
    isFollowing: false,
    content: '又是一个失眠的夜晚，三十岁未婚，事业平平，看着身边的同学一个个结婚生子，自己好像被时代抛弃了...',
    comments: 45,
    likes: 128,
    activeStatus: '2小时前发布',
    topic: { name: '情感树洞' },
  },
]

// 校友动态数据
export const alumniMoments: Moment[] = [
  {
    id: 7601,
    userId: 19,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '复旦小林',
    gender: 'female',
    isLiked: false,
    meta: '复旦大学 · 2018届',
    isFollowing: false,
    content: '回母校逛了一圈，发现变化好大！新的图书馆建好了，好羡慕现在的学弟学妹们。有复旦的校友吗？周末可以一起回学校看看~',
    images: [
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=400&fit=crop',
    ],
    comments: 12,
    likes: 89,
    activeStatus: '3小时前发布',
    topic: { name: '校友聚会' },
  },
  {
    id: 7602,
    userId: 20,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    nickname: '上交老学长',
    gender: 'male',
    isLiked: false,
    meta: '上海交通大学 · 2015届',
    isFollowing: false,
    content: '毕业8年了，怀念在交大度过的青春岁月。最近在找校友一起创业，方向是AI+教育，有兴趣的校友可以联系我！',
    comments: 8,
    likes: 45,
    activeStatus: '5小时前发布',
    topic: { name: '校友创业' },
  },
]

// 同行动态数据
export const peerMoments: Moment[] = [
  {
    id: 7701,
    userId: 21,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '小花',
    gender: 'female',
    isLiked: false,
    meta: '96年 · 杭州 · 同行业 · 有房有车',
    isFollowing: false,
    content: '找搭子一起吃吃喝喝玩玩！三个兄弟姐妹我是老大 父母恩爱 家庭幸福美满',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    ],
    comments: 21,
    likes: 145,
    activeStatus: '1小时前发布',
    topic: { name: '同行交流' },
  },
  {
    id: 7702,
    userId: 22,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    nickname: 'CC',
    gender: 'female',
    isLiked: false,
    meta: '95年 · 上海 · 同行业 · 年薪20w+',
    isFollowing: false,
    content: '我闺蜜说，天热乎，可以光腿😉\n我真是个听话的废物',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=400&h=400&fit=crop',
    ],
    comments: 5,
    likes: 31,
    activeStatus: '18小时前发布',
    topic: { name: '日常分享' },
  },
]

// 关注列表数据
export const followingListMoments: Moment[] = [
  {
    id: 7801,
    userId: 4,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '春雪化风',
    gender: 'female',
    isLiked: false,
    meta: '97年 · 上海 · 同行业',
    isFollowing: true,
    content: '赶紧让我找到对象，老天爷别让我跪下来求你的🙏',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop',
    ],
    comments: 39,
    likes: 145,
    activeStatus: '刚刚活跃',
    topic: { name: '分享三观' },
  },
  {
    id: 7802,
    userId: 23,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '小雅',
    gender: 'female',
    isLiked: false,
    meta: '95年 · 上海 · 本科 · 互联网',
    isFollowing: true,
    content: '周末去了一家新开的咖啡馆，环境超级好，咖啡也很香！推荐他们家的拿铁和提拉米苏。',
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    ],
    comments: 12,
    likes: 45,
    activeStatus: '10分钟前活跃',
    topic: { name: '生活分享' },
  },
  {
    id: 7803,
    userId: 25,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    nickname: '晓晓',
    gender: 'female',
    isLiked: false,
    meta: '96年 · 深圳 · 本科 · 教育',
    isFollowing: true,
    content: '今天完成了人生第一个半马！从决定跑步到现在整整6个月，感谢自己的坚持！',
    images: [
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1483721310020-03333e577078?w=400&h=400&fit=crop',
    ],
    comments: 56,
    likes: 234,
    activeStatus: '1小时前活跃',
    topic: { name: '运动健身' },
  },
]

// 喜欢列表数据
export const likeMoments: Moment[] = [
  {
    id: 7901,
    userId: 26,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: 'Cy',
    gender: 'female',
    isLiked: true,
    meta: '93年 · 广州 · 本科',
    isFollowing: false,
    content: '萌新报到！在广州海珠区工作，是一名会计',
    comments: 0,
    likes: 2,
  },
  {
    id: 7902,
    userId: 27,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop',
    nickname: '阿黄(u_u)',
    gender: 'female',
    isLiked: true,
    meta: '90年 · 广州 · 同行业 · 已购房',
    isFollowing: false,
    content: '',
    activity: { name: '依恋人格' },
    comments: 0,
    likes: 0,
  },
  {
    id: 7903,
    userId: 27,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    nickname: '阿黄(u_u)',
    gender: 'female',
    isLiked: true,
    meta: '90年 · 广州 · 同行业 · 已购房',
    isFollowing: false,
    content: 'Hello大家~ 在北京和广州两地跑的大厂牛马，江西人，父母都在体制内',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    ],
    comments: 0,
    likes: 0,
  },
]

// 家园话题分页数据
export const topicPages: TopicPage[] = [
  {
    hotTopic: {
      id: 1,
      title: '成年人的恋爱须知',
      description: '成年人有哪些恋爱中的默认规则呢？',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=300&h=200&fit=crop',
      views: '2250.1万',
      participants: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop',
      ]
    },
    topics: [
      { id: 2, name: '女生请回答', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop' },
      { id: 3, name: '有趣的魂韵终...', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop' },
      { id: 4, name: '坏情绪回收站', image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=80&h=80&fit=crop' },
      { id: 5, name: '浅浅摆烂一下', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=80&h=80&fit=crop' },
    ]
  },
  {
    hotTopic: {
      id: 6,
      title: '我们会在春天相遇',
      description: '拍下你遇见的春天，分享春日里的小确幸',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300&h=200&fit=crop',
      views: '156.8万',
      participants: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop',
      ]
    },
    topics: [
      { id: 7, name: '本周末出逃计划', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=80&fit=crop' },
      { id: 8, name: '暧昧期就是最夯的', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop' },
      { id: 9, name: '不是，这恋爱该轮到我了吧？', image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=80&h=80&fit=crop' },
      { id: 10, name: '我的相亲复盘', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=80&h=80&fit=crop' },
    ]
  },
  {
    hotTopic: {
      id: 11,
      title: '今天起，用三观交朋友',
      description: '用看待世界的态度，找到同频的人',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop',
      views: '293.9万',
      participants: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop',
      ]
    },
    topics: [
      { id: 12, name: '发点朋友圈没吃过的细糠', image: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=80&h=80&fit=crop' },
      { id: 13, name: '周末刷个存在感', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=80&h=80&fit=crop' },
      { id: 14, name: '谈恋爱一定要大大方方', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=80&fit=crop' },
      { id: 15, name: '困困困困困困困', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop' },
    ]
  }
]

// 模拟评论数据
export const mockComments: Record<string, Comment[]> = {
  '春雪化风': [
    { id: 1, userId: 28, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '小可爱', gender: 'female', meta: '95年 · 杭州 · 本科 · 互联网', content: '哈哈哈，笑死我了😂', time: '10分钟前', likes: 12, isLiked: false },
    { id: 2, userId: 17, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '匿名用户', gender: 'male', meta: '93年 · 北京 · 硕士 · 金融', content: '祝你早日找到对象！', time: '30分钟前', likes: 8, isLiked: false },
    { id: 3, userId: 29, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '路人甲', gender: 'male', meta: '97年 · 上海 · 本科 · 教育', content: '同款愿望，老天爷看看我', time: '1小时前', likes: 23, isLiked: true },
    { id: 7, userId: 3, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '阳光男孩', gender: 'male', meta: '29岁 · 杭州 · 本科 · 程序员', content: '加油！缘分马上就到 💪', time: '2小时前', likes: 15, isLiked: false },
    { id: 8, userId: 30, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '甜甜', gender: 'female', meta: '98年 · 上海 · 本科 · 设计', content: '说出了我的心声哈哈哈', time: '3小时前', likes: 20, isLiked: false },
  ],
  'Freesprite': [
    { id: 4, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: ' feminist', gender: 'female', meta: '94年 · 深圳 · 硕士 · 法律', content: '说得太好了！👏', time: '5分钟前', likes: 45, isLiked: false },
  ],
  '小花': [
    { id: 5, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: 'yao', gender: 'male', meta: '89年 · 上海 · 硕士 · 通信/电子', content: '你好呀', time: '7小时前', likes: 3, isLiked: false },
    { id: 6, userId: 50, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '穆', gender: 'male', meta: '87年 · 上海 · 硕士 · 生产/制造', content: '你好呀', time: '5小时前', likes: 2, isLiked: false },
  ],
  // 找搭子 - XX
  'XX': [
    { id: 9, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '医学生小王', gender: 'female', meta: '98年 · 上海 · 本科 · 医学', content: '同医学狗，可以一起备考执医！', time: '15分钟前', likes: 8, isLiked: false },
    { id: 10, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '学习搭子', gender: 'female', meta: '97年 · 上海 · 硕士 · 教育', content: '我可以！最近在准备教资考试', time: '1小时前', likes: 5, isLiked: false },
    { id: 11, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '备考达人', gender: 'male', meta: '96年 · 上海 · 硕士 · 法学', content: '医生确实要考一辈子试😂 加油！', time: '2小时前', likes: 12, isLiked: false },
  ],
  // 找搭子 - 橙
  '橙': [
    { id: 12, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '剧本杀爱好者', gender: 'male', meta: '95年 · 上海 · 本科 · 互联网', content: '看到你了！月底哪个本？', time: '10分钟前', likes: 6, isLiked: false },
    { id: 13, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '推理迷', gender: 'female', meta: '96年 · 上海 · 本科 · 设计', content: '白怜是什么角色？好玩吗', time: '30分钟前', likes: 4, isLiked: false },
    { id: 14, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '戏精本精', gender: 'female', meta: '97年 · 上海 · 硕士 · 传媒', content: '哈哈哈我选到了白怜！', time: '1小时前', likes: 15, isLiked: true },
  ],
  // 诚意帖 - 官官
  '官官': [
    { id: 15, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: 'ESTJ同类', gender: 'male', meta: '88年 · 上海 · 硕士 · 管理', content: '同为ESTJ，太理解你说的了！', time: '5分钟前', likes: 3, isLiked: false },
    { id: 16, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '射手座', gender: 'female', meta: '92年 · 上海 · 本科 · 市场', content: '射手座+1，随性是真的随性', time: '20分钟前', likes: 5, isLiked: false },
  ],
  // 诚意帖 - 阳光男孩 (post/2001)
  '阳光男孩': [
    { id: 101, userId: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '杭州小姐姐', gender: 'female', meta: '96年 · 杭州 · 本科 · 互联网', content: '同杭州，同互联网，可以认识一下吗？', time: '5分钟前', likes: 8, isLiked: false },
    { id: 102, userId: 6, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '篮球爱好者', gender: 'male', meta: '95年 · 杭州 · 本科 · 金融', content: '周末一起打球啊！我在滨江这边', time: '15分钟前', likes: 5, isLiked: false },
    { id: 103, userId: 7, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '浙大校友', gender: 'female', meta: '97年 · 杭州 · 硕士 · 教育', content: '校友你好！我也是浙大的，可以认识一下', time: '30分钟前', likes: 12, isLiked: true },
  ],
  // 最新动态 - 嘉卉
  '嘉卉': [
    { id: 17, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '女神节快乐', gender: 'female', meta: '94年 · 上海 · 本科 · 人力资源', content: '节日快乐！马上优秀马上发光✨', time: '8分钟前', likes: 10, isLiked: false },
  ],
  // 最新动态 - 爱溜达的7788
  '爱溜达的7788': [
    { id: 18, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '赏花达人', gender: 'female', meta: '91年 · 上海 · 本科 · 财务', content: '图3的花开得太美了！', time: '5分钟前', likes: 4, isLiked: false },
    { id: 19, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '春天来了', gender: 'male', meta: '90年 · 上海 · 硕士 · 建筑', content: '春天的气息🌸', time: '15分钟前', likes: 6, isLiked: false },
    { id: 20, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '摄影师', gender: 'female', meta: '95年 · 上海 · 本科 · 摄影', content: '拍得好有感觉！', time: '30分钟前', likes: 8, isLiked: false },
  ],
  // 同乡 - 江南小调
  '江南小调': [
    { id: 21, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '南京老乡', gender: 'male', meta: '93年 · 上海 · 硕士 · IT', content: '老乡好啊！盐水鸭我也想念', time: '3分钟前', likes: 12, isLiked: false },
    { id: 22, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '江苏人', gender: 'female', meta: '96年 · 上海 · 本科 · 教育', content: '苏州人路过！周末可以约', time: '20分钟前', likes: 8, isLiked: false },
    { id: 23, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '苏北小哥', gender: 'male', meta: '92年 · 上海 · 本科 · 销售', content: '我也想吃了，求推荐店铺', time: '1小时前', likes: 5, isLiked: false },
    { id: 24, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '南京妹儿', gender: 'female', meta: '95年 · 上海 · 硕士 · 咨询', content: '老乡聚会带我一个！', time: '2小时前', likes: 15, isLiked: true },
  ],
  // 同乡 - 川妹子在上海
  '川妹子在上海': [
    { id: 25, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '成都老乡', gender: 'male', meta: '91年 · 上海 · 硕士 · 金融', content: '推荐大龙燚，挺正宗的', time: '5分钟前', likes: 18, isLiked: false },
    { id: 26, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '辣妹子', gender: 'female', meta: '94年 · 上海 · 本科 · 运营', content: '同感！上海川菜都不够辣', time: '15分钟前', likes: 12, isLiked: false },
    { id: 27, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '四川人', gender: 'male', meta: '89年 · 上海 · 硕士 · 律师', content: '老乡聚会走一波！', time: '30分钟前', likes: 22, isLiked: false },
    { id: 28, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '重庆妹子', gender: 'female', meta: '93年 · 上海 · 本科 · 市场', content: '重庆人可否加入😂', time: '1小时前', likes: 16, isLiked: false },
    { id: 29, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '火锅控', gender: 'male', meta: '90年 · 上海 · 本科 · 产品', content: '我也无辣不欢，一起约！', time: '2小时前', likes: 10, isLiked: false },
  ],
  // 同乡 - 秦腔老陕
  '秦腔老陕': [
    { id: 30, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '西安老乡', gender: 'male', meta: '88年 · 北京 · 硕士 · 技术', content: '老乡！我也在找车，带我一个', time: '10分钟前', likes: 8, isLiked: false },
    { id: 31, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '陕西人', gender: 'female', meta: '91年 · 北京 · 本科 · 设计', content: '2月5号我也回，求拼车', time: '25分钟前', likes: 5, isLiked: false },
    { id: 32, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '咸阳人', gender: 'male', meta: '92年 · 北京 · 硕士 · 运营', content: '有驾照，可以换着开！', time: '45分钟前', likes: 12, isLiked: false },
  ],
  // 同乡 - 东北大妞
  '东北大妞': [
    { id: 33, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '哈尔滨老乡', gender: 'male', meta: '94年 · 深圳 · 硕士 · IT', content: '东北人报道！听口音就亲切', time: '5分钟前', likes: 25, isLiked: false },
    { id: 34, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '东北妹子', gender: 'female', meta: '93年 · 深圳 · 本科 · 市场', content: '啊啊啊太想听东北话了！', time: '12分钟前', likes: 18, isLiked: false },
    { id: 35, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '吉林人', gender: 'male', meta: '91年 · 深圳 · 硕士 · 金融', content: '铁锅炖算我一个！', time: '20分钟前', likes: 22, isLiked: false },
    { id: 36, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '黑龙江人', gender: 'female', meta: '96年 · 深圳 · 本科 · 行政', content: '老乡见老乡，两眼泪汪汪', time: '35分钟前', likes: 30, isLiked: true },
    { id: 37, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '沈阳大哥', gender: 'male', meta: '89年 · 深圳 · 本科 · 销售', content: '东北人自带幽默感哈哈哈', time: '1小时前', likes: 28, isLiked: false },
  ],
  // 同乡 - 岭南客家人
  '岭南客家人': [
    { id: 38, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '梅州老乡', gender: 'male', meta: '90年 · 上海 · 硕士 · 技术', content: '娘酒！好怀念家里的味道', time: '8分钟前', likes: 15, isLiked: false },
    { id: 39, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '客家人', gender: 'female', meta: '93年 · 上海 · 本科 · 财务', content: '我也是客家人！会说客家话吗', time: '20分钟前', likes: 12, isLiked: false },
    { id: 40, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '广东人', gender: 'male', meta: '88年 · 上海 · 硕士 · 管理', content: '梅菜干下饭神器！', time: '35分钟前', likes: 20, isLiked: false },
    { id: 41, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '惠州客家', gender: 'female', meta: '95年 · 上海 · 本科 · 设计', content: '老乡聚会叫上我！', time: '50分钟前', likes: 18, isLiked: false },
    { id: 42, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '潮汕人', gender: 'female', meta: '92年 · 上海 · 硕士 · 咨询', content: '虽然不是客家人，但想尝尝娘酒', time: '1小时前', likes: 14, isLiked: false },
  ],
  // 同乡 - 湘妹子
  '湘妹子': [
    { id: 43, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '长沙老乡', gender: 'male', meta: '95年 · 杭州 · 本科 · 产品', content: '高铁票现在不好买，建议提前订', time: '5分钟前', likes: 8, isLiked: false },
    { id: 44, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '湖南人', gender: 'female', meta: '94年 · 杭州 · 硕士 · 运营', content: '剁椒鱼头！我也想吃了', time: '15分钟前', likes: 12, isLiked: false },
    { id: 45, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '株洲人', gender: 'male', meta: '96年 · 杭州 · 本科 · 技术', content: '我也长沙的，要不要一起回？', time: '25分钟前', likes: 15, isLiked: false },
  ],
  // 树洞 - 匿名用户
  '匿名用户': [
    { id: 46, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '同路人', gender: 'female', meta: '95年 · 上海 · 本科 · 互联网', content: '理解你，我最近也是这种状态，抱抱', time: '2分钟前', likes: 35, isLiked: false },
    { id: 47, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '职场人', gender: 'male', meta: '93年 · 上海 · 硕士 · 金融', content: '建议适当休息，身体最重要', time: '10分钟前', likes: 28, isLiked: false },
    { id: 48, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '过来人', gender: 'female', meta: '91年 · 上海 · 硕士 · 管理', content: '我之前也这样，后来想通了，别勉强自己', time: '20分钟前', likes: 42, isLiked: false },
    { id: 49, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '加油鸭', gender: 'female', meta: '96年 · 上海 · 本科 · 市场', content: '给自己放个假吧，调整好再继续', time: '30分钟前', likes: 38, isLiked: false },
  ],
  // 树洞 - 深夜emo
  '深夜emo': [
    { id: 50, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '失眠者', gender: 'female', meta: '94年 · 上海 · 本科 · 设计', content: '我也是失眠到3点，懂你', time: '5分钟前', likes: 65, isLiked: false },
    { id: 51, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '三十而立', gender: 'male', meta: '92年 · 上海 · 硕士 · IT', content: '同龄人的焦虑，你不是一个人', time: '15分钟前', likes: 58, isLiked: false },
    { id: 52, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '程序员', gender: 'male', meta: '91年 · 上海 · 本科 · 技术', content: '别跟别人比，按自己的节奏来', time: '25分钟前', likes: 72, isLiked: false },
    { id: 53, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '已婚人士', gender: 'female', meta: '90年 · 上海 · 硕士 · 教育', content: '结婚生子不是必选项，做好自己就行', time: '40分钟前', likes: 88, isLiked: false },
    { id: 54, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '心理咨询师', gender: 'female', meta: '88年 · 上海 · 硕士 · 心理', content: '建议多运动，调整作息，必要时寻求专业帮助', time: '1小时前', likes: 95, isLiked: true },
  ],
  // 校友 - 复旦小林
  '复旦小林': [
    { id: 55, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '复旦校友', gender: 'male', meta: '2019届 · 计算机', content: '2020届报道！新图书馆确实不错', time: '10分钟前', likes: 25, isLiked: false },
    { id: 56, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '光华楼', gender: 'female', meta: '2017届 · 金融', content: '光华楼还是老样子吗？', time: '20分钟前', likes: 18, isLiked: false },
    { id: 57, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '旦苑', gender: 'female', meta: '2021届 · 中文', content: '旦苑食堂变好吃了吗😂', time: '35分钟前', likes: 30, isLiked: false },
  ],
  // 校友 - 上交老学长
  '上交老学长': [
    { id: 58, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '交大人', gender: 'female', meta: '2018届 · 电子', content: '2018届学妹报道！创业什么方向？', time: '5分钟前', likes: 15, isLiked: false },
    { id: 59, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '创业达人', gender: 'male', meta: '2014届 · 机械', content: '我也在找创业伙伴，聊聊？', time: '15分钟前', likes: 12, isLiked: false },
    { id: 60, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: 'AI从业者', gender: 'male', meta: '2016届 · 软件', content: 'AI+教育很有前景！', time: '25分钟前', likes: 20, isLiked: false },
  ],
  // 同行 - CC
  'CC': [
    { id: 61, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '闺蜜团', gender: 'female', meta: '95年 · 上海 · 本科 · 运营', content: '哈哈哈听话的废物可还行', time: '3分钟前', likes: 18, isLiked: false },
    { id: 62, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '穿搭博主', gender: 'female', meta: '93年 · 上海 · 硕士 · 时尚', content: '光腿神器了解一下', time: '12分钟前', likes: 22, isLiked: false },
  ],
  // 关注 - 小雅
  '小雅': [
    { id: 63, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '咖啡控', gender: 'male', meta: '94年 · 上海 · 本科 · 设计', content: '哪家店？求地址！', time: '2分钟前', likes: 8, isLiked: false },
    { id: 64, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '甜品爱好者', gender: 'female', meta: '96年 · 上海 · 硕士 · 市场', content: '提拉米苏我的爱！', time: '8分钟前', likes: 12, isLiked: false },
    { id: 65, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '探店达人', gender: 'female', meta: '95年 · 上海 · 本科 · 新媒体', content: 'mark了，周末去打卡', time: '15分钟前', likes: 15, isLiked: false },
  ],
  // 关注 - 阿明
  '阿明': [
    { id: 66, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '职场新人', gender: 'female', meta: '98年 · 北京 · 本科 · 互联网', content: '说得太对了，受益匪浅', time: '5分钟前', likes: 28, isLiked: false },
    { id: 67, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '沟通达人', gender: 'male', meta: '92年 · 北京 · 硕士 · 销售', content: '沟通能力确实很重要，特别是在金融领域', time: '12分钟前', likes: 35, isLiked: false },
    { id: 68, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '管理培训生', gender: 'female', meta: '97年 · 北京 · 硕士 · 咨询', content: '三年悟出的道理，学习了！', time: '20分钟前', likes: 42, isLiked: false },
    { id: 69, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '技术大佬', gender: 'male', meta: '91年 · 北京 · 博士 · 研发', content: '同感，技术再好不会表达也没用', time: '30分钟前', likes: 50, isLiked: true },
  ],
  // 关注 - 晓晓
  '晓晓': [
    { id: 70, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '跑友', gender: 'male', meta: '90年 · 深圳 · 硕士 · IT', content: '太厉害了！半马什么成绩？', time: '3分钟前', likes: 45, isLiked: false },
    { id: 71, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '马拉松爱好者', gender: 'female', meta: '88年 · 深圳 · 本科 · 体育', content: '恭喜完成首半马！继续坚持', time: '10分钟前', likes: 58, isLiked: false },
    { id: 72, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '健身达人', gender: 'male', meta: '94年 · 深圳 · 硕士 · 金融', content: '6个月能跑半马，进步很快啊', time: '18分钟前', likes: 52, isLiked: false },
  ],
  // 喜欢 - Cy (comments: 0)
  'Cy': [],
  // 喜欢 - 阿黄(u_u) (comments: 0)
  '阿黄(u_u)': [],
}

// 点赞用户数据
export const mockLikeUsers: Record<string, LikeUser[]> = {
  '春雪化风': [
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  ],
  '小花': [
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  ],
  // 找搭子
  'XX': [
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  ],
  '橙': [
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  ],
  // 诚意帖
  '官官': [
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  ],
  // 最新动态
  '嘉卉': [
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  ],
  '爱溜达的7788': [
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  ],
  // 同乡
  '江南小调': [
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  ],
  '川妹子在上海': [
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  ],
  '秦腔老陕': [
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  ],
  '东北大妞': [
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  ],
  '岭南客家人': [
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
  ],
  '湘妹子': [
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
  ],
  // 树洞
  '匿名用户': [
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  ],
  '深夜emo': [
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
  ],
  // 校友
  '复旦小林': [
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
  ],
  '上交老学长': [
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  ],
  // 同行
  'CC': [
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
  ],
  // 关注
  '小雅': [
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
  ],
  '阿明': [
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
  ],
  '晓晓': [
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
  ],
  // 喜欢
  'Cy': [
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
  ],
  '阿黄(u_u)': [
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  ],
  // 首页/推荐
  'Freesprite': [
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  ],
}

// 表情列表
export const emojiList: string[] = ['👍', '❤️', '😂', '😍', '🤔', '👏', '🎉', '🔥', '💯', '✨', '🥰', '😘']

// 发布话题列表
export const publishTopics: string[] = ['找搭子', '树洞', '同城', '情感交流', '职场分享', '兴趣爱好', '日常生活']

// Yo 快捷语
export const quickMessages: string[] = ['你好呀', '很高兴认识你', '可以聊聊吗', '你的动态很有趣', '一起喝咖啡？']

// AI 开场白
// 婚恋理论实践动态数据
export const marriageTheoryMoments: Moment[] = [
  {
    id: 8001,
    userId: 31,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    nickname: '恋爱导师小A',
    gender: 'female',
    meta: '88年 · 北京 · 情感咨询师',
    isLiked: false,
    isFollowing: false,
    content: '好的爱情，是安全型依恋的温柔滋养\n\n爱情里最舒服的状态，从来不是纠缠与试探，而是安全型依恋的彼此支撑。知道对方不会轻易离开，所以敢放心表达脆弱；明白自己值得被爱，所以不用刻意讨好迎合。\n\n安全感不是靠追问换来的，而是在一次次回应与陪伴里慢慢建立。当两个人都能稳定地给予关注、接纳情绪，爱情就成了避风港。不焦虑、不回避，既能亲密相依，也能独立成长，这样的感情，才经得起平淡，扛得住风雨。',
    comments: 28,
    likes: 156,
    activeStatus: '3小时前活跃',
    topic: { name: '恋爱心理学' }
  },
  {
    id: 8002,
    userId: 32,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    nickname: '情感分析师',
    gender: 'male',
    meta: '90年 · 上海 · 心理咨询师',
    isLiked: false,
    isFollowing: false,
    content: '焦虑型依恋：别让爱变成自我消耗\n\n很多人在爱情里总患得患失：消息回慢了就胡思乱想，稍微冷淡就觉得要失去。这是典型的焦虑型依恋，把自我价值全寄托在对方身上。\n\n越用力抓，反而越容易推开。爱情不是填满孤独的工具，过度依赖只会让彼此窒息。试着把注意力放回自己身上，培养爱好、稳定情绪，明白爱不是时刻捆绑，而是相互吸引。当你不再靠索取确认爱意，才能拥有轻松长久的亲密关系。',
    comments: 42,
    likes: 215,
    activeStatus: '5小时前活跃',
    topic: { name: '依恋模式' }
  },
  {
    id: 8003,
    userId: 33,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
    nickname: '心理学博士',
    gender: 'male',
    meta: '85年 · 深圳 · 大学教授',
    isLiked: false,
    isFollowing: false,
    content: '回避型依恋：爱需要勇气，也需要靠近\n\n有些人习惯在爱情里竖起高墙，明明在意却假装无所谓，遇到矛盾就沉默逃避。这是回避型依恋在作祟，害怕受伤所以拒绝深度联结。\n\n可真正的爱情，本就是卸下防备的过程。回避解决不了问题，只会让误会堆积，让爱意消散。勇敢表达需求，适度展露脆弱，才是对感情负责。爱不是独自硬撑，而是愿意为了对方，慢慢打开心门，学会信任与依靠。',
    comments: 35,
    likes: 189,
    activeStatus: '8小时前活跃',
    topic: { name: '亲密关系' }
  },
  {
    id: 8004,
    userId: 34,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    nickname: '情感专栏作家',
    gender: 'female',
    meta: '92年 · 广州 · 作家',
    isLiked: false,
    isFollowing: false,
    content: '依恋模式不对，再爱也容易走散\n\n爱情里的争吵与疏离，很多时候不是不爱，而是依恋模式错位。焦虑的人拼命靠近，回避的人不断后退，一个追一个逃，循环拉扯。\n\n没有天生适配的两个人，只有愿意磨合的心。了解彼此的依恋类型，看见对方行为背后的不安与恐惧，多一点包容与沟通。焦虑者学着松弛，回避者学着回应，慢慢调整相处节奏，才能让爱意在安全的氛围里持续生长。',
    comments: 56,
    likes: 247,
    activeStatus: '1天前活跃',
    topic: { name: '恋爱技巧' }
  },
  {
    id: 8005,
    userId: 35,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    nickname: '婚姻家庭咨询师',
    gender: 'female',
    meta: '78年 · 杭州 · 婚姻顾问',
    isLiked: false,
    isFollowing: false,
    content: '成熟的爱：重塑依恋，彼此治愈\n\n原生家庭带来的依恋模式，会悄悄影响我们的爱情观，但绝不是不可改变的。好的爱情，本身就是一场治愈。\n\n它能让焦虑的人获得安定，让回避的人感受温暖，让不安全的依恋逐渐走向稳定。真正成熟的爱，是接纳对方的不完美，包容情绪的小波动，在陪伴中互相疗愈。不用刻意伪装，不必强行隐忍，做最真实的自己，也被对方稳稳爱着，这便是依恋与爱情最好的模样。',
    comments: 48,
    likes: 203,
    activeStatus: '2天前活跃',
    topic: { name: '婚姻经营' }
  }
]

// 婚恋理论实践评论数据
export const marriageTheoryComments: Record<string, Comment[]> = {
  '恋爱导师小A': [
    { id: 1, userId: 51, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '爱情小白', gender: 'female', meta: '95年 · 上海 · 本科 · 互联网', content: '说得太好了！完全说出了我想要的爱情状态❤️', time: '10分钟前', likes: 15, isLiked: false },
    { id: 2, userId: 52, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '心理学爱好者', gender: 'male', meta: '93年 · 北京 · 硕士 · 心理', content: '安全型依恋确实是最健康的依恋模式', time: '30分钟前', likes: 8, isLiked: false },
    { id: 3, userId: 53, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '已婚人士', gender: 'female', meta: '88年 · 杭州 · 本科 · 教师', content: '结婚5年，越来越觉得安全感的重要性', time: '1小时前', likes: 23, isLiked: true }
  ],
  '情感分析师': [
    { id: 4, userId: 54, avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop', nickname: '焦虑型本人', gender: 'female', meta: '94年 · 深圳 · 硕士 · 金融', content: '这就是我啊！每次都患得患失的', time: '5分钟前', likes: 45, isLiked: false },
    { id: 5, userId: 55, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', nickname: '过来人', gender: 'female', meta: '89年 · 上海 · 本科 · 咨询', content: '建议焦虑型的朋友多关注自己的生活，爱情不是全部', time: '20分钟前', likes: 32, isLiked: false }
  ],
  '心理学博士': [
    { id: 6, userId: 56, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', nickname: '回避型依恋者', gender: 'male', meta: '92年 · 广州 · 硕士 · 技术', content: '说的就是我，明明在意却要装无所谓', time: '8分钟前', likes: 28, isLiked: false },
    { id: 7, userId: 57, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', nickname: '心理咨询师', gender: 'female', meta: '87年 · 北京 · 博士 · 心理', content: '勇敢表达需求是改变回避型依恋的第一步', time: '40分钟前', likes: 18, isLiked: false }
  ],
  '情感专栏作家': [
    { id: 8, userId: 58, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', nickname: '恋爱经历丰富', gender: 'female', meta: '91年 · 上海 · 本科 · 市场', content: '确实，依恋模式不对真的很累', time: '15分钟前', likes: 35, isLiked: false },
    { id: 9, userId: 59, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', nickname: '正在恋爱中', gender: 'male', meta: '93年 · 杭州 · 硕士 · 产品', content: '我和女朋友就是焦虑和回避，确实经常拉扯', time: '25分钟前', likes: 22, isLiked: false }
  ],
  '婚姻家庭咨询师': [
    { id: 10, userId: 60, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', nickname: '已婚十年', gender: 'female', meta: '78年 · 南京 · 本科 · 教师', content: '婚姻真的需要互相治愈，说得太对了', time: '30分钟前', likes: 38, isLiked: false },
    { id: 11, userId: 61, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', nickname: '心理咨询师', gender: 'male', meta: '85年 · 北京 · 博士 · 心理', content: '原生家庭确实会影响依恋模式，但后天可以改变', time: '1小时前', likes: 15, isLiked: false }
  ]
}

// 婚恋理论实践点赞用户数据
export const marriageTheoryLikeUsers: Record<string, LikeUser[]> = {
  '恋爱导师小A': [
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' }
  ],
  '情感分析师': [
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' }
  ],
  '心理学博士': [
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' }
  ],
  '情感专栏作家': [
    { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' }
  ],
  '婚姻家庭咨询师': [
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
    { avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' }
  ]
}

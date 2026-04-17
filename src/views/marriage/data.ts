import type { UserData, FeaturedUser, LikeUser, VisitorUser, VillageDynamic, WaitingDynamic, FilteredUser } from './types'

export const users: UserData[] = [
  {
    id: 42,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    nickname: 'Min',
    verify: '四重认证',
    gender: 'female',
    meta: '27岁 · 上海 · 硕士',
    isFollowing: false,
    age: 27,
    school: '硕士 · 设计 · 上海',
    tags: [
      { icon: '🎨', text: '设计师' },
      { icon: '�', text: '上海' },
      { icon: '✨', text: '96年' },
      { icon: '�', text: '热爱生活' },
    ],
    introList: [
      { icon: '📍', text: '96年沪漂' },
      { icon: '🎨', text: '从事设计工作' },
      { icon: '✨', text: '喜欢美好的事物' },
      { icon: '�', text: '相信设计可以改变生活' },
      { icon: '�', text: '希望能遇到懂我的人' },
    ],
    photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop',
    photoCards: [
      { id: 1, icon: '😄', title: '笑起来的样子', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=400&fit=crop' },
      { id: 2, icon: '🚴', title: '生活中的样子', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=400&fit=crop' },
      { id: 3, icon: '🏖️', title: '得意的旅行照', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=400&fit=crop' },
      { id: 4, icon: '📷', title: '认真凹造型', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop' },
      { id: 5, icon: '🎸', title: '自信的才艺', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=400&fit=crop' },
      { id: 6, icon: '🐾', title: '宠物小伙伴', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300&h=400&fit=crop' },
    ],
    basicInfo: [
      { icon: '📏', text: '165cm' },
      { icon: '♈', text: '白羊座' },
      { icon: '🎓', text: '硕士·全日制' },
      { icon: '💼', text: '设计行业' },
      { icon: '💰', text: '25-35万/年' },
      { icon: '💍', text: '未婚·认真交友' },
      { icon: '🏠', text: '浙江杭州人' },
      { icon: '📍', text: '现居上海' },
    ],
    verifyItems: [
      { icon: '👤', text: '头像' },
      { icon: '🆔', text: '实名' },
      { icon: '💍', text: '婚姻' },
    ],
    qaList: [
      { question: '我最喜欢的音乐人是？', answer: '周杰伦，林俊杰，陈奕迅，每一首都百听不厌' },
      { question: '我平时空闲时间喜欢做什么？', answer: '看展、画画、探店、旅行，用设计的眼光发现生活中的美' },
      { question: '我向往的恋爱是什么样子的？', answer: '互相欣赏，互相支持，有共同的审美和价值观，一起成长' },
      { question: '我的理想型是这样的...', answer: '有品位，有想法，热爱生活，能和我聊得来，一起探索世界' },
    ],
    mbti: 'ENFP',
    mbtiTitle: '竞选者',
    moments: [
      { id: 4201, content: '今天去看了个超棒的展，灵感满满！🎨', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop', comments: 8, likes: 42 },
      { id: 4202, content: '周末的咖啡馆时光，画图+发呆', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop', comments: 6, likes: 28 },
    ],
    ipCity: '上海',
  },
  {
    id: 23,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    nickname: '小雅',
    verify: '四重认证',
    gender: 'female',
    meta: '26岁 · 上海 · 本科',
    isFollowing: false,
    age: 26,
    school: '本科 · 互联网 · 上海',
    tags: [
      { icon: '�', text: '互联网' },
      { icon: '☕', text: '咖啡控' },
      { icon: '🌆', text: '上海' },
      { icon: '✨', text: '95年' },
    ],
    introList: [
      { icon: '📍', text: '95年沪漂' },
      { icon: '�', text: '互联网行业工作' },
      { icon: '☕', text: '重度咖啡爱好者' },
      { icon: '🌆', text: '周末喜欢探店打卡' },
      { icon: '💕', text: '希望遇到志同道合的朋友' },
    ],
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
    basicInfo: [
      { icon: '📏', text: '163cm' },
      { icon: '♉', text: '金牛座' },
      { icon: '🎓', text: '本科·全日制' },
      { icon: '💼', text: '互联网行业' },
      { icon: '💰', text: '20-30万/年' },
      { icon: '💍', text: '未婚·认真交往' },
      { icon: '🏠', text: '江苏苏州人' },
      { icon: '📍', text: '现居上海' },
    ],
    verifyItems: [
      { icon: '👤', text: '头像' },
      { icon: '🆔', text: '实名' },
    ],
    qaList: [
      { question: '我最喜欢的咖啡馆是？', answer: '静安寺附近那家，环境超棒，拿铁很醇厚' },
      { question: '我平时空闲时间喜欢做什么？', answer: '探索新咖啡馆，拍照打卡，看剧，偶尔去健身房' },
      { question: '我向往的恋爱是什么样子的？', answer: '两个人可以一起分享生活中的小确幸，一起探店，一起成长' },
      { question: '我的理想型是这样的...', answer: '阳光开朗，有共同话题，喜欢咖啡和美食，能一起探索城市' },
    ],
    mbti: 'INFP',
    mbtiTitle: '调停者',
    moments: [
      { id: 2301, content: '周末打卡了一家新开的咖啡馆，拿铁超好喝！☕', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop', comments: 12, likes: 45 },
      { id: 2302, content: '工作日的下午，需要一杯咖啡续命', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&h=200&fit=crop', comments: 6, likes: 32 },
    ],
    ipCity: '上海',
  },
  {
    id: 43,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    nickname: '诗涵',
    verify: '四重认证',
    gender: 'female',
    meta: '25岁 · 杭州 · 本科',
    isFollowing: false,
    age: 25,
    school: '本科 · 教育 · 杭州',
    tags: [
      { icon: '📚', text: '教育工作者' },
      { icon: '�', text: '杭州' },
      { icon: '✨', text: '98年' },
      { icon: '�', text: '温柔治愈' },
    ],
    introList: [
      { icon: '📍', text: '98年，杭州' },
      { icon: '�', text: '从事教育工作' },
      { icon: '🌿', text: '性格温柔，喜欢孩子' },
      { icon: '�', text: '相信爱是世界上最重要的事' },
      { icon: '�', text: '希望建立温暖的家庭' },
    ],
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop',
    basicInfo: [
      { icon: '📏', text: '162cm' },
      { icon: '♎', text: '天秤座' },
      { icon: '🎓', text: '本科·全日制' },
      { icon: '💼', text: '教育行业' },
      { icon: '💰', text: '10-20万/年' },
      { icon: '💍', text: '未婚·认真交友' },
      { icon: '🏠', text: '浙江绍兴人' },
      { icon: '📍', text: '现居杭州' },
    ],
    verifyItems: [
      { icon: '👤', text: '头像' },
      { icon: '🆔', text: '实名' },
    ],
    qaList: [
      { question: '我最喜欢的音乐人是？', answer: '毛不易，李健，他们的歌总能触动人心' },
      { question: '我平时空闲时间喜欢做什么？', answer: '看书、写日记、做手工、去公园散步，享受安静的时光' },
      { question: '我向往的恋爱是什么样子的？', answer: '细水长流，互相陪伴，一起看书、做饭、散步，平淡而幸福' },
      { question: '我的理想型是这样的...', answer: '成熟稳重，有责任心，善良真诚，能给我安全感' },
    ],
    mbti: 'ISFJ',
    mbtiTitle: '守卫者',
    moments: [
      { id: 4301, content: '今天和学生们一起做了手工，看到他们的笑容，觉得一切都很值得💕', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop', comments: 15, likes: 58 },
      { id: 4302, content: '周末的西湖边，风景如画', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop', comments: 9, likes: 41 },
    ],
    ipCity: '杭州',
  },
]

export const featuredUsers: FeaturedUser[] = [
  { userId: 5,  nickname: 'jas 66',  age: 30, school: '浙江传媒学院', income: '年薪50w+', photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop' },
  { userId: 1,  nickname: '安安_🦄', age: 29, school: '墨尔本大学',   income: '传媒/艺术', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop' },
  { userId: 3,  nickname: '小橙子',  age: 27, school: '北京大学',     income: '年薪40w+', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop' },
  { userId: 7,  nickname: 'Sarah',   age: 31, school: '复旦大学',     income: '金融/投资', photo: 'https://images.unsplash.com/photo-1501854140801-50d016989b86?w=400&h=600&fit=crop' },
  { userId: 9,  nickname: '小鹿酱',  age: 26, school: '中央美院',     income: '设计师',    photo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop' },
  { userId: 11, nickname: 'Kelly',   age: 28, school: '香港中文大学', income: '年薪60w+', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop' },
]

export const likesMeUsers: LikeUser[] = [
  { id: 1, nickname: '小美', photo: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop', location: '同城', zodiac: '金牛座' },
  { id: 2, nickname: 'Linda', photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop', location: '附近', zodiac: '双子座' },
  { id: 3, nickname: '茜茜', photo: 'https://images.unsplash.com/photo-1523264763681-309a78e49a98?w=400&h=600&fit=crop', location: '同城', zodiac: '天秤座' },
  { id: 4, nickname: 'Emma', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop', location: '附近', zodiac: '处女座' },
  { id: 5, nickname: '晓晓', photo: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&h=600&fit=crop', location: '同城', zodiac: '天蝎座' },
  { id: 6, nickname: 'Jessica', photo: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=600&fit=crop', location: '附近', zodiac: '射手座' },
  { id: 7, nickname: '婷婷', photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop', location: '同城', zodiac: '水瓶座' },
  { id: 8, nickname: 'Anna', photo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=600&fit=crop', location: '附近', zodiac: '双鱼座' },
]

export const todayVisitors: VisitorUser[] = [
  { id: 1, nickname: '小雅', photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=500&fit=crop', isNew: true, tags: ['有房有车', '同城'] },
]

export const yesterdayVisitors: VisitorUser[] = [
  { id: 2, nickname: '小雯', photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop', onlineTime: '16小时前在线', tags: ['同城'] },
  { id: 3, nickname: 'Lily', photo: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop', tags: ['同城', '金牛座'] },
  { id: 4, nickname: '思琪', photo: 'https://images.unsplash.com/photo-1523264763681-309a78e49a98?w=400&h=500&fit=crop', onlineTime: '12小时前在线', tags: ['附近'] },
]

export const villageDynamics: VillageDynamic[] = [
  {
    nickname: '无敌小羊',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    time: '10分钟前',
    location: '广州',
    content: '今天天气真好，适合出来走走～周末有没有一起喝咖啡的小伙伴呀？☕️',
    images: ['https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=300&fit=crop'],
    views: 128,
    comments: 8,
    likes: 23,
  },
  {
    nickname: '阳光男孩',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    time: '25分钟前',
    location: '深圳',
    content: '刚完成今天的跑步目标，感觉整个人都精神了！🏃‍♂️💪',
    images: [],
    views: 89,
    comments: 5,
    likes: 15,
  },
  {
    nickname: '文艺少女',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    time: '1小时前',
    location: '北京',
    content: '看完了一本好书，想找个能一起讨论的人 📖💭',
    images: [],
    views: 156,
    comments: 12,
    likes: 31,
  },
]

export const waitingDynamics: WaitingDynamic[] = [
  {
    nickname: '无敌小羊',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    gender: '♀',
    age: '00年',
    location: '上海',
    occupation: '同行业',
    content: '不知不觉，成为打工人快一年啦！enfp本人，想认识有趣合拍的人～',
    images: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=200&h=200&fit=crop',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&h=200&fit=crop',
    ],
    time: '12小时前',
    tag: '# 今天起，用三观交朋友',
    isFollowing: false,
  },
  {
    nickname: '阳光少年',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    gender: '♂',
    age: '97年',
    location: '深圳',
    occupation: '互联网',
    content: '周末爬山归来，分享一组风景照～有喜欢户外的朋友吗？',
    images: ['https://images.unsplash.com/photo-1551632811-561732d1e306?w=200&h=200&fit=crop'],
    time: '2小时前',
    tag: '# 爱运动的男生',
    isFollowing: true,
  },
]

export function generateFilteredUsers(tags: string[], _location: string, _ageRange: string): FilteredUser[] {
  const sampleUsers: FilteredUser[] = [
    { avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop', nickname: '小雨', age: 27, education: '硕士', school: '香港理工大学', income: '年薪20w+', job: '产品经理', matchTags: ['身高165+', '感情观相合', '兴趣相似', '硕博学历'], description: '一拍即合的魂韵伴侣' },
    { avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop', nickname: '晴晴', age: 28, education: '硕士', school: '爱丁堡大学', income: '年薪30w+', job: '设计师', matchTags: ['身高165+', '感情观相合', '收入可观', '硕博学历'], description: '比身材更迷人的，是性感的大脑' },
    { avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop', nickname: '婷婷', age: 27, education: '硕士', school: '上海财经大学', income: '年薪25w+', job: '大学老师', matchTags: ['身高165+', '感情观相合', '兴趣相似', '硕博学历'], description: '愿得一人心，白首不相离' },
    { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop', nickname: '思思', age: 26, education: '硕士', school: '复旦大学', income: '年薪35w+', job: '金融分析师', matchTags: ['收入可观', '已购房', '985/211', '感情观相合'], description: '寻找那个能一起看世界的人' },
    { avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop', nickname: '雅雅', age: 25, education: '硕士', school: '浙江大学', income: '年薪28w+', job: '医生', matchTags: ['体制内家庭', '已购房', '身高165+', '硕博学历'], description: '有趣的魂韵万里挑一' },
  ]

  return sampleUsers.map(user => {
    const matchCount = tags.filter(tag => user.matchTags.includes(tag)).length
    return { ...user, matchCount }
  }).sort((a, b) => b.matchCount! - a.matchCount!)
}

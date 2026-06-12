/**
 * src/data/recommend.ts
 * 推荐页所有静态数据
 */
import type { Post, ChengyiPost, Photo, JobItem, MainIcon } from '@/types'

/** 主页图标入口 */
export const mainIcons: MainIcon[] = [
  { label: '人海回眸', image: 'love.png', gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' },
  { label: '事业有成', image: 'home.png', gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' },
  { label: '高山流水', image: 'friends.png', gradient: 'linear-gradient(135deg, #10b981, #059669)' },
]

/** 一级菜单 */
export const menuItems = ['成家', '择业', '朋友'] as const

/** 朋友二级菜单 */
export const friendSubMenus = ['觅知音', '悦目', '诚意贴'] as const

/** 婚恋理论实践帖子数据 - ID 范围 31-35 */
export const marriageTheoryPostsData: Post[] = [
  {
    id: 31, userId: 31,
    title: '好的爱情，是安全型依恋的温柔滋养',
    content: '爱情里最舒服的状态，从来不是纠缠与试探，而是安全型依恋的彼此支撑。知道对方不会轻易离开，所以敢放心表达脆弱；明白自己值得被爱，所以不用刻意讨好迎合。\n\n安全感不是靠追问换来的，而是在一次次回应与陪伴里慢慢建立。当两个人都能稳定地给予关注、接纳情绪，爱情就成了避风港。不焦虑、不回避，既能亲密相依，也能独立成长，这样的感情，才经得起平淡，扛得住风雨。',
    author: '恋爱导师小A', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', avatarText: 'A', avatarColor: '#f59e0b',
    time: '3小时前', likes: 156, comments: 28, liked: true,
    gender: 'female', age: 35, city: '北京', occupation: '情感咨询师', school: '北京师范大学', isFollowing: false,
  },
  {
    id: 32, userId: 32,
    title: '焦虑型依恋：别让爱变成自我消耗',
    content: '很多人在爱情里总患得患失：消息回慢了就胡思乱想，稍微冷淡就觉得要失去。这是典型的焦虑型依恋，把自我价值全寄托在对方身上。\n\n越用力抓，反而越容易推开。爱情不是填满孤独的工具，过度依赖只会让彼此窒息。试着把注意力放回自己身上，培养爱好、稳定情绪，明白爱不是时刻捆绑，而是相互吸引。当你不再靠索取确认爱意，才能拥有轻松长久的亲密关系。',
    author: '情感分析师', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', avatarText: '分', avatarColor: '#8b5cf6',
    time: '5小时前', likes: 215, comments: 42, liked: false,
    gender: 'male', age: 33, city: '上海', occupation: '心理咨询师', school: '华东师范大学', isFollowing: false,
  },
  {
    id: 33, userId: 33,
    title: '回避型依恋：爱需要勇气，也需要靠近',
    content: '有些人习惯在爱情里竖起高墙，明明在意却假装无所谓，遇到矛盾就沉默逃避。这是回避型依恋在作祟，害怕受伤所以拒绝深度联结。\n\n可真正的爱情，本就是卸下防备的过程。回避解决不了问题，只会让误会堆积，让爱意消散。勇敢表达需求，适度展露脆弱，才是对感情负责。爱不是独自硬撑，而是愿意为了对方，慢慢打开心门，学会信任与依靠。',
    author: '心理学博士', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', avatarText: '博', avatarColor: '#10b981',
    time: '8小时前', likes: 189, comments: 35, liked: false,
    gender: 'male', age: 40, city: '深圳', occupation: '大学教授', school: '深圳大学', isFollowing: true,
  },
  {
    id: 34, userId: 34,
    title: '依恋模式不对，再爱也容易走散',
    content: '爱情里的争吵与疏离，很多时候不是不爱，而是依恋模式错位。焦虑的人拼命靠近，回避的人不断后退，一个追一个逃，循环拉扯。\n\n没有天生适配的两个人，只有愿意磨合的心。了解彼此的依恋类型，看见对方行为背后的不安与恐惧，多一点包容与沟通。焦虑者学着松弛，回避者学着回应，慢慢调整相处节奏，才能让爱意在安全的氛围里持续生长。',
    author: '情感专栏作家', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', avatarText: '作', avatarColor: '#ef4444',
    time: '1天前', likes: 247, comments: 56, liked: true,
    gender: 'female', age: 31, city: '广州', occupation: '专栏作家', school: '中山大学', isFollowing: false,
  },
  {
    id: 35, userId: 35,
    title: '成熟的爱：重塑依恋，彼此治愈',
    content: '原生家庭带来的依恋模式，会悄悄影响我们的爱情观，但绝不是不可改变的。好的爱情，本身就是一场治愈。\n\n它能让焦虑的人获得安定，让回避的人感受温暖，让不安全的依恋逐渐走向稳定。真正成熟的爱，是接纳对方的不完美，包容情绪的小波动，在陪伴中互相疗愈。不用刻意伪装，不必强行隐忍，做最真实的自己，也被对方稳稳爱着，这便是依恋与爱情最好的模样。',
    author: '婚姻家庭咨询师', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', avatarText: '婚', avatarColor: '#3b82f6',
    time: '2天前', likes: 203, comments: 48, liked: false,
    gender: 'female', age: 45, city: '杭州', occupation: '婚姻顾问', school: '浙江大学', isFollowing: true,
  }
]

/** 悦目帖子数据 - ID 范围 1001-1999 */
export const postsData: Post[] = [
  {
    id: 1001, userId: 21,
    title: '如何在30岁前实现事业与生活的平衡？',
    content: '这个问题困扰着许多年轻人。实际上，平衡并不是简单的50:50分配时间，而是找到适合自己的节奏和优先级。首先要明确个人价值观，清楚什么对你最重要，然后设定工作与生活的边界。学习时间管理技巧，提高工作效率，为自己创造更多的个人时间。在工作中学会委托任务，在生活中也可以寻求帮助，不必事事亲力亲为。每月回顾自己的时间分配，看是否与自己的价值观一致，及时调整。平衡是动态的过程，需要根据生活阶段不断调整和优化。',
    author: '小花', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', avatarText: '小', avatarColor: '#f59e0b',
    time: '2小时前', likes: 100, comments: 200, liked: true,
    gender: 'female', age: 26, city: '杭州', occupation: '互联网运营', school: '浙江大学', isFollowing: false,
  },
  {
    id: 1002, userId: 22,
    title: '职场人际关系处理技巧分享',
    content: '如何与同事、上司建立良好关系？关键在于沟通技巧和情商管理。首先要学会倾听，理解他人立场和需求，然后用合适的方式表达自己的观点，建立互信互助的工作关系。与同事相处要保持专业态度，公私分明，尊重他人时间和空间，乐于助人但不过度，避免办公室政治。情商管理包括情绪自我觉察能力、换位思考能力、冲突解决能力和建立信任的能力。',
    author: 'CC', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', avatarText: 'C', avatarColor: '#8b5cf6',
    time: '5小时前', likes: 85, comments: 320, liked: false,
    gender: 'female', age: 28, city: '北京', occupation: '产品经理', school: '北京大学', isFollowing: false,
  },
  {
    id: 1003, userId: 23,
    title: '如何找到适合自己的职业方向？',
    content: '这是一个需要长期探索和实践的过程。可以从兴趣爱好、个人特长、市场需求三个维度出发，寻找三者的交集区域，那就是最适合你的发展方向，需要不断尝试和调整。列出你平时喜欢做的事情，思考哪些活动能让你忘记时间，尝试将兴趣爱好转化为技能。研究行业发展趋势，了解各职业的薪资前景，通过信息访谈、实习体验、技能培养和逐步调整，找到真正适合自己的职业方向。',
    author: '小雅', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', avatarText: '雅', avatarColor: '#10b981',
    time: '1天前', likes: 210, comments: 450, liked: false,
    gender: 'female', age: 25, city: '上海', occupation: 'HRBP', school: '复旦大学', isFollowing: true,
  },
]

/** 诚意贴数据 - 真诚交友 - ID 范围 2001-2999 */
export const chengyiPostsData: ChengyiPost[] = [
  {
    id: 2001, userId: 3, name: '阳光男孩', nickname: '阳光男孩',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    gender: 'male', isFollowing: false,
    meta: '29岁 · 杭州 · 互联网程序员 · 浙江大学',
    content: '杭州互联网大厂程序员，工作稳定。\n\n喜欢打篮球、跑步，保持运动习惯。周末喜欢和朋友聚会或者宅家打游戏。性格偏i但熟了之后可e，希望能遇到志同道合的你。\n\n相信真诚的人总会相遇，期待那个对的你。',
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=400&h=400&fit=crop',
    ],
    comments: 28, likes: 156, isLiked: false, isExpanded: false,
    activeStatus: '2小时前活跃', topic: { name: '💻 程序员' },
  },
  {
    id: 2002, userId: 13, name: '秦腔老陕', nickname: '秦腔老陕',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    gender: 'male', isFollowing: false,
    meta: '36岁 · 北京 · 陕西西安人 · 🏯',
    content: '90年，在北京工作，陕西西安人。\n\n逢年过节最想回家吃一碗正宗的biang biang面。性格豪爽实在，会开车，喜欢结交新朋友。希望能找到聊得来的老乡或者志同道合的伙伴。\n\n有陕西老乡请来找我！',
    images: ['https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop'],
    comments: 45, likes: 238, isLiked: true, isExpanded: false,
    activeStatus: '刚刚在线', topic: { name: '🏯 老乡交友' },
  },
  {
    id: 2003, userId: 3, name: '阳光男孩', nickname: '阳光男孩',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    gender: 'male', isFollowing: false,
    meta: '29岁 · 杭州 · 互联网程序员 · 浙江大学',
    content: '杭州互联网大厂程序员，工作稳定。\n\n喜欢打篮球、跑步，保持运动习惯。周末喜欢和朋友聚会或者宅家打游戏。性格偏i但熟了之后可e，希望能遇到志同道合的你。\n\n相信真诚的人总会相遇，期待那个对的你。',
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=400&h=400&fit=crop',
    ],
    comments: 28, likes: 156, isLiked: false, isExpanded: false,
    activeStatus: '2小时前活跃', topic: { name: '💻 程序员' },
  },
  {
    id: 2004, userId: 18, name: '深夜emo', nickname: '深夜emo',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    gender: 'male', isFollowing: false,
    meta: '30岁 · 上海 · 树洞用户 · 🌙',
    content: '三十岁，未婚，有时会在深夜想很多。\n\n用树洞记录那些说不出口的情绪，希望遇到能聊聊的人。相信每个人都有自己的故事，愿意倾听也愿意分享。\n\n希望能找到理解彼此、共同前行的人。',
    images: [],
    comments: 89, likes: 456, isLiked: true, isExpanded: false,
    activeStatus: '1小时前活跃', topic: { name: '🌙 深夜树洞' },
  },
  {
    id: 2005, userId: 20, name: '上交老学长', nickname: '上交老学长',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    gender: 'male', isFollowing: false,
    meta: '33岁 · 上海 · AI+教育创业者 · 上海交大',
    content: '上海交通大学2015届，毕业8年，怀念在交大度过的青春岁月。\n\n目前在找校友一起创业，方向是AI+教育，有兴趣的校友欢迎联系！性格积极向上，相信科技改变教育。\n\n也希望能找到志同道合的人生伴侣。',
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    ],
    comments: 56, likes: 234, isLiked: false, isExpanded: false,
    activeStatus: '3小时前活跃', topic: { name: '🚀 创业者' },
  },
  {
    id: 6, userId: 24, name: '阿明', nickname: '阿明',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    gender: 'male', isFollowing: false,
    meta: '34岁 · 北京 · 金融行业 · 硕士',
    content: '92年，北京，硕士，金融行业。\n\n工作三年感悟：沟通能力比技术能力更重要，学会表达自己，理解他人。性格稳重，善于沟通，喜欢思考和分享职场心得。\n\n希望能找到互相支持、共同成长的伴侣。',
    images: [],
    comments: 32, likes: 189, isLiked: false, isExpanded: false,
    activeStatus: '30分钟前活跃', topic: { name: '💹 职场精英' },
  },
]

/** 觅知音照片数据 - 同性交友（男性用户） */
export const photosData: Photo[] = [
  {
    id: 1, userId: 101,
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=533&fit=crop',
    title: '春日暖阳', author: '江南小调', avatarText: '江', avatarColor: '#3b82f6',
    topTag: '同专业，超有缘', bottomLine1: '硕士·南京大学', bottomLine2: '2小时前在线',
  },
  {
    id: 2, userId: 102,
    url: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=467&fit=crop',
    title: '山水之间', author: '文学青年', avatarText: '文', avatarColor: '#10b981',
    topTag: '同专业，超有缘', bottomLine1: '复旦文学硕士', bottomLine2: '5分钟前在线',
  },
  {
    id: 3, userId: 103,
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    title: '城市夜景', author: '深夜emo', avatarText: '深', avatarColor: '#8b5cf6',
    topTag: '同专业，聊得来', bottomLine1: '树洞用户', bottomLine2: '17小时前在线',
  },
  {
    id: 4, userId: 104,
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=507&fit=crop',
    title: '海边日落', author: '秦腔老陕', avatarText: '秦', avatarColor: '#f59e0b',
    topTag: '同专业，兴趣相近', bottomLine1: '北京·陕西西安', bottomLine2: '1小时前在线',
  },
  {
    id: 5, userId: 105,
    url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=560&fit=crop',
    title: '花开时节', author: '阳光男孩', avatarText: '阳', avatarColor: '#3b82f6',
    topTag: '同专业，志同道合', bottomLine1: '杭州·浙江大学', bottomLine2: '2小时前在线',
  },
  {
    id: 6, userId: 106,
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=480&fit=crop',
    title: '雪山之巅', author: '上交老学长', avatarText: '交', avatarColor: '#06b6d4',
    topTag: '同专业，很投缘', bottomLine1: '上海交大2015届', bottomLine2: '刚刚在线',
  },
]

/** S级强力推荐职位 */
export const sGradeJobs: JobItem[] = [
  { title: '软件架构师', match: 92, description: '负责系统架构设计和技术选型' },
]

/** A级重点推荐职位 */
export const aGradeJobs: JobItem[] = [
  { title: '算法工程师', match: 87, description: '研发核心算法和模型' },
  { title: 'AI研究员', match: 85, description: '前沿AI技术研究' },
  { title: '数据科学家', match: 82, description: '数据分析建模' },
]

/** B级值得考虑职位 */
export const bGradeJobs: JobItem[] = [
  { title: '系统架构师', match: 77, description: '复杂系统架构设计' },
  { title: '网络安全专家', match: 74, description: '网络安全防护' },
  { title: '技术经理', match: 70, description: '技术团队管理' },
]

/** C级最不推荐职位 */
export const cGradeJobs: JobItem[] = [
  { title: '数据录入员', match: 45, description: '重复性数据录入工作' },
  { title: '客服专员', match: 42, description: '处理客户咨询和投诉' },
  { title: '仓库管理员', match: 38, description: '库存管理和货物搬运' },
  { title: '流水线操作工', match: 35, description: '生产线重复操作' },
]

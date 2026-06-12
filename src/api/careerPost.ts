/**
 * src/api/careerPost.ts
 * 择业帖子 API 层 - Vue Query 数据获取
 */
import { ref, unref, type Ref } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import type { Post } from '@/types'

// 模拟网络延迟
const simulateDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// ==================== 类型定义 ====================

export interface CareerPost {
  id: number
  userId: number
  title: string
  content: string
  author: string
  avatar?: string
  avatarText: string
  avatarColor: string
  time: string
  likes: number
  comments: number
  liked: boolean
  isExpanded?: boolean
  gender?: 'male' | 'female'
  age?: number
  city?: string
  occupation?: string
  school?: string
  isFollowing?: boolean
  // 职业相关字段
  category: 'freshman' | 'career' | 'state' | 'skills' | 'letter' | 'position' | 'reality'
  // 精华标识
  isEssence?: boolean
}

export interface CareerPostDetail {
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
  // 用户详细信息
  userInfo?: CareerUserInfo
}

/**
 * 择业用户信息
 */
export interface CareerUserInfo {
  id: number
  avatar: string
  avatarText: string
  avatarColor: string
  nickname: string
  gender?: 'male' | 'female'
  age?: number
  city?: string
  occupation?: string
  school?: string
  bio?: string
  followers?: number
  following?: number
  posts?: number
  isFollowing?: boolean
  isVerified?: boolean
  verifiedType?: string
  // 照片资料（旧格式）
  photos?: UserPhoto[]
  // 完善度
  completeness?: UserCompleteness
  // ===== UserProfile 风格的扩展数据 =====
  // 个性标签
  tags?: { icon?: string; text: string }[]
  // 个人简介列表
  introList?: { icon?: string; text: string }[]
  // 照片卡片（UserProfile 格式）
  photoCards?: { id: number; icon: string; title: string; image: string }[]
  // 基础资料
  basicInfo?: { icon?: string; value: string }[]
  // Q&A 卡片
  qaList?: { question: string; answer: string }[]
  // 动态帖子
  moments?: MomentItem[]
  // MBTI
  mbti?: string
  mbtiTitle?: string
  // IP属地
  ipCity?: string
}

/**
 * 动态帖子项
 */
export interface MomentItem {
  id: number
  content: string
  img?: string
  images?: string[]
  comments?: number
  likes?: number
  isVideo?: boolean
  isLiked?: boolean
}

/**
 * 用户照片资料
 */
export interface UserPhoto {
  id: number
  url: string
  caption?: string
  createdAt?: string
}

/**
 * 用户信息完善度
 */
export interface UserCompleteness {
  total: number        // 总分 (0-100)
  avatar: boolean       // 头像
  gender: boolean       // 性别
  age: boolean         // 年龄
  city: boolean         // 城市
  occupation: boolean  // 职业
  school: boolean      // 学校
  bio: boolean         // 个人简介
}

// ==================== 内部数据源 ====================

// 职业帖子数据 - ID 范围 3001-3999
const careerPostsData: CareerPost[] = [
  // 应届生 (freshman)
  {
    id: 3001,
    userId: 101,
    title: '应届生求职攻略：从校园到职场的完整指南',
    content: '作为应届毕业生，第一份工作的选择至关重要。以下是我的求职经验分享：\n\n1. **把握校招黄金期**：秋招9-11月、春招3-5月是主要招聘季\n2. **简历要突出重点**：没有实习经历可以突出课程项目、社团活动\n3. **积极参加宣讲会**：了解企业文化，提前准备面试\n4. **多渠道投递**：除了招聘网站，关注企业官网和内推机会\n5. **面试后及时复盘**：总结经验，不断提升',
    author: '求职导师李老师',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=li-mentor&backgroundColor=b6e3f4',
    avatarText: '李',
    avatarColor: '#4A90D9',
    time: '3小时前',
    likes: 1234,
    comments: 56,
    liked: false,
    category: 'freshman',
    gender: 'male',
    age: 35,
    occupation: '职业规划专家',
    isEssence: true,
  },
  {
    id: 3002,
    userId: 102,
    title: '校招时间表解析：把握求职黄金节点',
    content: '秋招时间表：\n• 7-8月：暑期实习积累经验\n• 8月底-9月：企业开启秋招\n• 10月：笔试高峰期\n• 11月：面试签约期\n• 12月：补录阶段\n\n春招时间表：\n• 2月：部分企业开启春招\n• 3-4月：笔试面试高峰期\n• 5月：最后补录机会\n• 6月：毕业离校',
    author: '校招专家王老师',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=wang-career&backgroundColor=ffd5dc',
    avatarText: '王',
    avatarColor: '#67C23A',
    time: '昨天',
    likes: 892,
    comments: 34,
    liked: true,
    category: 'freshman',
    gender: 'female',
    age: 38,
    occupation: '高校就业指导',
    isEssence: true,
  },
  {
    id: 3003,
    userId: 103,
    title: '零经验如何写简历：突出潜力与学习能力',
    content: '很多同学担心没有实习经历简历会空白，其实可以突出：\n\n1. **课程项目**：描述你负责的课程设计、毕业设计\n2. **社团经历**：学生会、社团活动的组织策划\n3. **竞赛经历**：数学建模、创新创业大赛等\n4. **志愿者活动**：展示社会责任感和团队协作\n5. **技能证书**：语言、技能、专业证书\n\n记住：没有经验，但有潜力！',
    author: 'HR总监张女士',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=zhang-hr&backgroundColor=c0aede',
    avatarText: '张',
    avatarColor: '#E6A23C',
    time: '2天前',
    likes: 2156,
    comments: 89,
    liked: false,
    category: 'freshman',
    gender: 'female',
    age: 42,
    occupation: '资深人力资源',
  },
  // 出路 (career)
  {
    id: 3011,
    userId: 104,
    title: '考研vs就业怎么选：深度解析两条出路',
    content: '这是很多毕业生都会面临的选择：\n\n**考研适合**：\n• 学术深造，热爱研究\n• 目标行业有学历门槛（高校、科研院所）\n• 想换专业重新开始\n• 延缓就业压力\n\n**就业适合**：\n• 积累实践经验\n• 目标行业更看重经验\n• 经济压力较大\n• 已经有明确的职业规划\n\n无论选择哪条路，都要全力以赴！',
    author: '职业规划师陈老师',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=chen-planner&backgroundColor=d1d4f9',
    avatarText: '陈',
    avatarColor: '#F56C6C',
    time: '5小时前',
    likes: 3421,
    comments: 156,
    liked: true,
    category: 'career',
    gender: 'male',
    age: 40,
    occupation: '职业发展顾问',
    isEssence: true,
  },
  {
    id: 3012,
    userId: 105,
    title: '公务员备考全攻略：稳定职业的另一选择',
    content: '公务员考试竞争激烈，但准备充分就能脱颖而出：\n\n**笔试备考**：\n• 行测：言语理解、数量关系、判断推理、资料分析、常识判断\n• 申论：阅读理解、归纳概括、对策建议、文章写作\n• 建议备考时间：3-6个月\n\n**面试备考**：\n• 结构化面试基础\n• 时事政治积累\n• 模拟练习\n\n**心态调整**：\n• 国考只是其中一条路\n• 省考、事业单位可以同时准备\n• 坚持就是胜利！',
    author: '公考培训李老师',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=li-exam&backgroundColor=ffdfbf',
    avatarText: '李',
    avatarColor: '#909399',
    time: '1天前',
    likes: 2890,
    comments: 98,
    liked: false,
    category: 'career',
    gender: 'male',
    age: 36,
    occupation: '公务员考试专家',
    isEssence: true,
  },
  {
    id: 3013,
    userId: 106,
    title: '创业需要准备什么：从0到1的创业指南',
    content: '创业是条不归路，但梦想还是要有的：\n\n**商业准备**：\n• 明确商业模式和盈利模式\n• 市场调研和用户需求分析\n• 竞争分析和差异化定位\n\n**资源准备**：\n• 启动资金（天使投资、政府补贴、自己的积蓄）\n• 核心团队（技术、产品、运营）\n• 人脉资源（行业导师、投资人）\n\n**心理准备**：\n• 接受失败的勇气\n• 高强度工作的耐力\n• 孤独的CEO旅程\n\n建议先积累行业经验再创业！',
    author: '创业者王总',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=wang-founder&backgroundColor=ffd5dc',
    avatarText: '王',
    avatarColor: '#8E44AD',
    time: '3天前',
    likes: 1876,
    comments: 67,
    liked: false,
    category: 'career',
    gender: 'male',
    age: 45,
    occupation: '连续创业者',
  },
  // 国企 (state)
  {
    id: 3021,
    userId: 107,
    title: '国企求职全解析：稳定与发展的平衡',
    content: '国企以其稳定性和福利待遇吸引大量求职者：\n\n**招聘流程**：\n• 网申/现场投递\n• 笔试（行测+专业知识）\n• 面试（结构化/半结构化）\n• 体检\n• 政审\n\n**备考重点**：\n• 行测解题技巧\n• 专业知识巩固\n• 时事政治关注\n\n**面试技巧**：\n• 展现稳定性（不轻易跳槽）\n• 团队协作精神\n• 政治素养\n• 务实稳重',
    author: '国企HR张女士',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=zhang-gq-hr&backgroundColor=c0aede',
    avatarText: '张',
    avatarColor: '#1E88E5',
    time: '6小时前',
    likes: 987,
    comments: 45,
    liked: false,
    category: 'state',
    gender: 'female',
    age: 40,
    occupation: '人力资源总监',
    isEssence: true,
  },
  {
    id: 3022,
    userId: 108,
    title: '央企与国企的区别：了解不同类型企业',
    content: '很多人分不清央企和国企的区别：\n\n**央企**：\n• 由中央直接管理或监督\n• 如中国石油、国家电网、四大银行\n• 规模大、福利好、稳定性强\n• 晋升可能较慢\n\n**地方国企**：\n• 由地方政府管理\n• 如各省的城投公司、交投集团\n• 地域性强\n• 发展取决于地方经济\n\n**选择建议**：\n• 央企适合追求稳定\n• 地方国企适合想回家乡发展\n• 都比私企稳定，但也要看具体情况',
    author: '企业管理专家赵老师',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=zhao-expert&backgroundColor=b6e3f4',
    avatarText: '赵',
    avatarColor: '#43A047',
    time: '2天前',
    likes: 1456,
    comments: 78,
    liked: true,
    category: 'state',
    gender: 'male',
    age: 48,
    occupation: '企业研究学者',
    isEssence: true,
  },
  {
    id: 3023,
    userId: 109,
    title: '国企笔试备考要点：行测申论复习策略',
    content: '国企笔试通常包括：\n\n**行测备考策略**：\n• 言语理解：多做真题，积累词汇\n• 数量关系：掌握高频题型和解题技巧\n• 判断推理：图形推理多练习\n• 资料分析：提高计算速度\n• 常识判断：关注时政和企业文化\n\n**申论备考策略**：\n• 关注社会热点话题\n• 练习概括、分析、对策能力\n• 提高文章写作结构化\n\n**专业科目**：\n• 部分企业有专业考试\n• 根据岗位复习专业知识',
    author: '考试辅导刘老师',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=liu-exam&backgroundColor=ffdfbf',
    avatarText: '刘',
    avatarColor: '#FB8C00',
    time: '4天前',
    likes: 2134,
    comments: 92,
    liked: false,
    category: 'state',
    gender: 'male',
    age: 37,
    occupation: '国企考试培训',
  },
]

// 内部状态管理
const postsState = ref<CareerPost[]>([...careerPostsData])

// ==================== 用户数据 ====================

// 择业用户数据
const careerUsersData: Record<number, CareerUserInfo> = {
  101: {
    id: 101,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=li-mentor&backgroundColor=b6e3f4',
    avatarText: '李',
    avatarColor: '#4A90D9',
    nickname: '求职导师李老师',
    gender: 'male',
    age: 35,
    city: '北京',
    occupation: '职业规划专家',
    school: '中国人民大学 · 劳动人事学院',
    bio: '',
    followers: 5678,
    following: 234,
    posts: 45,
    isFollowing: false,
    isVerified: true,
    verifiedType: '四重认证',
    // ===== 扩展数据 =====
    tags: [
      { icon: '🎓', text: '职业规划师' },
      { icon: '📚', text: '人大硕士' },
      { icon: '💡', text: '10年经验' },
      { icon: '✅', text: '1000+学员' },
    ],
    introList: [
      { icon: '💼', text: '专注大学生就业指导，帮助1000+学生找到理想工作' },
      { icon: '🎯', text: '擅长简历优化、面试辅导、职业定位' },
      { icon: '📍', text: '曾就职于字节跳动HRBP，熟悉互联网招聘' },
    ],
    photoCards: [
      { id: 1, icon: '😄', title: '工作中的样子', image: 'https://picsum.photos/seed/career101-1/400/500' },
      { id: 2, icon: '🚴', title: '演讲现场', image: 'https://picsum.photos/seed/career101-2/400/500' },
      { id: 3, icon: '🏖️', title: '培训场景', image: 'https://picsum.photos/seed/career101-3/400/500' },
      { id: 4, icon: '📷', title: '学员合影', image: 'https://picsum.photos/seed/career101-4/400/500' },
      { id: 5, icon: '🎸', title: '办公环境', image: 'https://picsum.photos/seed/career101-5/400/500' },
      { id: 6, icon: '🐾', title: '个人生活', image: 'https://picsum.photos/seed/career101-6/400/500' },
    ],
    basicInfo: [
      { icon: '📍', value: '北京' },
      { icon: '🎓', value: '中国人民大学' },
      { icon: '💼', value: '职业规划专家' },
      { icon: '📏', value: '178cm' },
      { icon: '⭐', value: '天蝎座' },
    ],
    qaList: [
      { question: '应届生第一份工作怎么选？', answer: '优先选择能积累核心能力的平台和岗位，不要只看薪资。大厂镀金、行业龙头都是好选择。' },
      { question: '简历怎么写才能通过筛选？', answer: '用STAR法则写经历，突出数据成果。针对JD调整关键词，保持一页纸以内。' },
      { question: '面试时如何自我介绍？', answer: '1分钟版本：我是谁+为什么来+我能带来什么价值。提前准备2-3个亮点案例支撑。' },
      { question: '什么时候开始准备秋招？', answer: '建议大三下学期（3-4月）开始准备简历和实习，暑期实习是秋招的最佳跳板。' },
    ],
    mbti: 'ENTJ',
    mbtiTitle: '指挥官型',
    moments: [
      {
        id: 3001,
        content: '【求职干货】2026届秋招时间线整理！\n\n3-5月：完善简历，找暑期实习\n6-8月：暑期实习转正 + 网申开启\n9-10月：笔试面试高峰期\n11-12月：补录机会\n\n收藏不迷路！',
        img: 'https://picsum.photos/seed/moment101-1/600/400',
        comments: 56, likes: 234, isLiked: false
      },
      {
        id: 3002,
        content: '今天帮一位同学做了模拟面试，发现最大的问题不是能力不足，而是不会表达自己的优势。\n\n记住：面试官问的不是"你做过什么"，而是"你能为我创造什么价值"。学会用数据和结果说话。',
        comments: 32, likes: 189, isLiked: false
      },
    ],
    ipCity: '北京市',
  },
  102: {
    id: 102,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=wang-career&backgroundColor=ffd5dc',
    avatarText: '王',
    avatarColor: '#67C23A',
    nickname: '校招专家王老师',
    gender: 'female',
    age: 38,
    city: '上海',
    occupation: '高校就业指导',
    school: '复旦大学',
    bio: '高校就业指导中心老师，专注校招领域10年',
    followers: 3456,
    following: 189,
    posts: 38,
    isFollowing: true,
    isVerified: true,
    verifiedType: '教育专家',
    photos: [
      { id: 1, url: 'https://picsum.photos/seed/user102-1/400/500', caption: '校园活动' },
      { id: 2, url: 'https://picsum.photos/seed/user102-2/400/500', caption: '指导学生' },
    ],
  },
  103: {
    id: 103,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=zhang-hr&backgroundColor=c0aede',
    avatarText: '张',
    avatarColor: '#E6A23C',
    nickname: 'HR总监张女士',
    gender: 'female',
    age: 42,
    city: '深圳',
    occupation: '资深人力资源',
    school: '中山大学',
    bio: '',
    followers: 4567,
    following: 156,
    posts: 28,
    isFollowing: false,
    isVerified: true,
    verifiedType: 'HR总监',
    photos: [
      { id: 1, url: 'https://picsum.photos/seed/user103-1/400/500', caption: '职场分享' },
      { id: 2, url: 'https://picsum.photos/seed/user103-2/400/500', caption: 'HR论坛' },
      { id: 3, url: 'https://picsum.photos/seed/user103-3/400/500', caption: '团队合影' },
      { id: 4, url: 'https://picsum.photos/seed/user103-4/400/500', caption: '办公环境' },
    ],
  },
  104: {
    id: 104,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=chen-planner&backgroundColor=d1d4f9',
    avatarText: '陈',
    avatarColor: '#F56C6C',
    nickname: '职业规划师陈老师',
    gender: 'male',
    age: 40,
    city: '广州',
    occupation: '职业发展顾问',
    school: '中山大学',
    bio: '专注职业发展规划，帮助求职者找到适合的发展方向',
    followers: 2345,
    following: 98,
    posts: 52,
    isFollowing: true,
    isVerified: true,
    verifiedType: '职业规划师',
    photos: [
      { id: 1, url: 'https://picsum.photos/seed/user104-1/400/500', caption: '咨询现场' },
      { id: 2, url: 'https://picsum.photos/seed/user104-2/400/500', caption: '分享会' },
    ],
  },
  105: {
    id: 105,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=li-exam&backgroundColor=ffdfbf',
    avatarText: '李',
    avatarColor: '#909399',
    nickname: '公考培训李老师',
    gender: 'male',
    age: 36,
    city: '北京',
    occupation: '公务员考试专家',
    school: '北京大学',
    bio: '公务员考试资深培训师，成功帮助学员上岸',
    followers: 6789,
    following: 345,
    posts: 89,
    isFollowing: false,
    isVerified: true,
    verifiedType: '公考专家',
    photos: [
      { id: 1, url: 'https://picsum.photos/seed/user105-1/400/500', caption: '课堂培训' },
      { id: 2, url: 'https://picsum.photos/seed/user105-2/400/500', caption: '学员合影' },
      { id: 3, url: 'https://picsum.photos/seed/user105-3/400/500', caption: '成功上岸' },
    ],
  },
  106: {
    id: 106,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=wang-founder&backgroundColor=ffd5dc',
    avatarText: '王',
    avatarColor: '#8E44AD',
    nickname: '创业者王总',
    gender: 'male',
    age: 45,
    city: '杭州',
    occupation: '连续创业者',
    school: '浙江大学',
    bio: '连续创业者，曾创办3家公司',
    followers: 8901,
    following: 456,
    posts: 67,
    isFollowing: false,
    isVerified: false,
    photos: [
      { id: 1, url: 'https://picsum.photos/seed/user106-1/400/500', caption: '创业分享' },
      { id: 2, url: 'https://picsum.photos/seed/user106-2/400/500', caption: '公司团建' },
      { id: 3, url: 'https://picsum.photos/seed/user106-3/400/500', caption: '办公环境' },
      { id: 4, url: 'https://picsum.photos/seed/user106-4/400/500', caption: '创业论坛' },
    ],
  },
  107: {
    id: 107,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=zhang-gq-hr&backgroundColor=c0aede',
    avatarText: '张',
    avatarColor: '#1E88E5',
    nickname: '国企HR张女士',
    gender: 'female',
    age: 40,
    city: '北京',
    occupation: '人力资源总监',
    school: '对外经贸大学 · 工商管理硕士',
    bio: '',
    followers: 3456,
    following: 234,
    posts: 34,
    isFollowing: false,
    isVerified: true,
    verifiedType: '四重认证',
    // ===== 扩展数据 =====
    tags: [
      { icon: '🏢', text: '国企经验' },
      { icon: '📋', text: '10年HR' },
      { icon: '🎯', text: '招聘专家' },
      { icon: '🌟', text: '央企背景' },
    ],
    introList: [
      { icon: '🏢', text: '10年国有大型企业人力资源管理经验，熟悉国企招聘全流程' },
      { icon: '💡', text: '希望能帮助更多求职者了解国企、进入国企' },
      { icon: '📍', text: '现就职于某中央直属企业人力资源部' },
    ],
    photoCards: [
      { id: 1, icon: '😄', title: '工作中的样子', image: 'https://picsum.photos/seed/career107-1/400/500' },
      { id: 2, icon: '🚴', title: '招聘活动现场', image: 'https://picsum.photos/seed/career107-2/400/500' },
      { id: 3, icon: '🏖️', title: '办公大楼', image: 'https://picsum.photos/seed/career107-3/400/500' },
      { id: 4, icon: '📷', title: '团队合影', image: 'https://picsum.photos/seed/career107-4/400/500' },
    ],
    basicInfo: [
      { icon: '📍', value: '北京' },
      { icon: '🎓', value: '对外经贸大学' },
      { icon: '💼', value: '人力资源总监' },
      { icon: '⭐', value: '白羊座' },
    ],
    qaList: [
      { question: '国企招聘最看重什么？', answer: '稳定性、价值观匹配度、政治素养、专业能力。学历是门槛，态度决定上限。' },
      { question: '如何准备国企面试？', answer: '展现务实稳重的态度，提前了解企业文化和主营业务。着装得体，回答有条理。' },
      { question: '笔试考什么？', answer: '行测（言语理解、数量关系、判断推理）+ 申论 + 时事政治 + 可能的专业课。' },
      { question: '国企待遇真的好吗？', answer: '稳定性和福利是最大优势，薪资可能不如互联网但有完善的社保公积金和补充保险。' },
    ],
    mbti: 'ESFJ',
    mbtiTitle: '执政官型',
    moments: [
      {
        id: 3101,
        content: '【国企求职攻略】2026春招即将开启，这些时间点要记住！\n\n3月：各大国企发布春招公告\n4-5月：网申+笔试\n5-6月：面试+体检\n7月：入职报到\n\n想进国企的同学提前准备！',
        img: 'https://picsum.photos/seed/moment107-1/600/400',
        comments: 42, likes: 178, isLiked: false
      },
      {
        id: 3102,
        content: '很多人问我央企和国企的区别，简单说：\n• 央企=中央直接管（中石油、国家电网等）\n• 地方国企=地方政府管（各省城投等）\n\n两者都很稳定，选择看个人发展方向。',
        comments: 28, likes: 156, isLiked: false
      },
    ],
    ipCity: '北京市',
  },
  108: {
    id: 108,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=zhao-expert&backgroundColor=b6e3f4',
    avatarText: '赵',
    avatarColor: '#43A047',
    nickname: '企业管理专家赵老师',
    gender: 'male',
    age: 48,
    city: '上海',
    occupation: '企业研究学者',
    school: '上海交通大学',
    bio: '专注企业管理和组织行为研究',
    followers: 4567,
    following: 189,
    posts: 56,
    isFollowing: true,
    isVerified: true,
    verifiedType: '学者',
    photos: [
      { id: 1, url: 'https://picsum.photos/seed/user108-1/400/500', caption: '学术研究' },
      { id: 2, url: 'https://picsum.photos/seed/user108-2/400/500', caption: '学术会议' },
      { id: 3, url: 'https://picsum.photos/seed/user108-3/400/500', caption: '出版书籍' },
    ],
  },
  109: {
    id: 109,
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=liu-exam&backgroundColor=ffdfbf',
    avatarText: '刘',
    avatarColor: '#FB8C00',
    nickname: '考试辅导刘老师',
    gender: 'male',
    age: 37,
    city: '南京',
    occupation: '国企考试培训',
    school: '南京大学',
    bio: '8年国企考试培训经验，擅长行测和申论辅导',
    followers: 5678,
    following: 278,
    posts: 78,
    isFollowing: false,
    isVerified: true,
    verifiedType: '考试培训',
    photos: [
      { id: 1, url: 'https://picsum.photos/seed/user109-1/400/500', caption: '教学现场' },
      { id: 2, url: 'https://picsum.photos/seed/user109-2/400/500', caption: '考前指导' },
    ],
  },
}

// 内部用户状态
const usersState = ref<Record<number, CareerUserInfo>>({ ...careerUsersData })

/**
 * 计算用户信息完善度
 */
function calculateCompleteness(user: CareerUserInfo): UserCompleteness {
  const fields = {
    avatar: !!(user.avatar || user.avatarText),
    gender: !!user.gender,
    age: !!user.age,
    city: !!user.city,
    occupation: !!user.occupation,
    school: !!user.school,
    bio: !!user.bio,
  }
  
  const completedCount = Object.values(fields).filter(Boolean).length
  const total = Math.round((completedCount / 7) * 100)
  
  return { total, ...fields }
}

// ==================== API 函数 ====================

/**
 * 获取择业帖子列表
 * @param category 分类
 */
export async function fetchCareerPosts(category?: string): Promise<CareerPost[]> {
  await simulateDelay(300)
  
  if (category) {
    return postsState.value.filter(p => p.category === category)
  }
  return postsState.value
}

/**
 * 获取择业帖子详情
 * @param postId 帖子ID
 */
export async function fetchCareerPostDetail(postId: number): Promise<CareerPostDetail> {
  await simulateDelay(300)
  
  const post = postsState.value.find(p => p.id === postId)
  if (!post) {
    throw new Error(`Career post not found: ${postId}`)
  }
  
  // 获取用户信息
  const user = usersState.value[post.userId]
  
  return {
    id: post.id,
    avatar: post.avatar || `https://ui-avatars.com/api/?name=${post.avatarText}&background=${post.avatarColor.replace('#', '')}&color=fff`,
    nickname: post.author,
    gender: post.gender,
    isLiked: post.liked,
    meta: post.occupation ? `${post.age || ''}岁 · ${post.occupation}` : '',
    isFollowing: post.isFollowing || false,
    title: post.title,
    content: post.content,
    images: [],
    likes: post.likes,
    comments: post.comments,
    activeStatus: post.time,
    topic: post.isEssence ? { name: '精华帖' } : undefined,
    userInfo: user ? { ...user, completeness: calculateCompleteness(user) } : undefined,
  }
}

/**
 * 获取择业用户详情
 * @param userId 用户ID
 */
export async function fetchCareerUserDetail(userId: number): Promise<CareerUserInfo> {
  await simulateDelay(200)
  
  const user = usersState.value[userId]
  if (!user) {
    throw new Error(`Career user not found: ${userId}`)
  }
  
  return {
    ...user,
    completeness: calculateCompleteness(user),
  }
}

/**
 * 获取用户发布的帖子列表
 * @param userId 用户ID
 */
export async function fetchCareerUserPosts(userId: number): Promise<CareerPost[]> {
  await simulateDelay(200)
  
  return postsState.value.filter(p => p.userId === userId)
}

/**
 * 切换帖子点赞状态
 * @param postId 帖子ID
 */
export async function toggleCareerPostLike(postId: number): Promise<boolean> {
  await simulateDelay(100)
  
  const post = postsState.value.find(p => p.id === postId)
  if (post) {
    post.liked = !post.liked
    post.likes += post.liked ? 1 : -1
    return post.liked
  }
  return false
}

/**
 * 关注/取消关注用户
 * @param userId 用户ID
 * @param isFollowing 是否已关注
 */
export async function toggleCareerFollow(userId: number, isFollowing: boolean): Promise<boolean> {
  await simulateDelay(100)
  
  const posts = postsState.value.filter(p => p.userId === userId)
  posts.forEach(p => {
    p.isFollowing = !isFollowing
  })
  return !isFollowing
}

// ==================== Vue Query 组合式函数 ====================

// 分类常量
export const careerCategories = [
  { key: 'freshman', label: '应届生' },
  { key: 'career', label: '出路' },
  { key: 'state', label: '国企' },
] as const

export type CareerCategoryKey = typeof careerCategories[number]['key']

/**
 * 获取择业帖子列表
 * @param categoryRef 分类的响应式引用
 */
export function useCareerPosts(categoryRef: { value: string }) {
  return useQuery({
    queryKey: () => ['career-posts', categoryRef.value],
    queryFn: () => fetchCareerPosts(categoryRef.value),
    staleTime: 1000 * 60 * 5, // 5分钟
  })
}

/**
 * 获取择业帖子详情
 */
export function useCareerPostDetail(postId: number) {
  return useQuery({
    queryKey: ['career-post-detail', postId],
    queryFn: () => fetchCareerPostDetail(postId),
    enabled: !!postId,
    staleTime: 1000 * 60 * 5,
  })
}

/**
 * 获取择业用户详情
 */
export function useCareerUserDetail(userId: Ref<number> | number) {
  return useQuery({
    queryKey: ['career-user-detail', unref(userId)],
    queryFn: () => fetchCareerUserDetail(unref(userId)),
    enabled: !!unref(userId),
    staleTime: 1000 * 60 * 5,
  })
}

/**
 * 获取用户发布的帖子列表
 */
export function useCareerUserPosts(userId: number) {
  return useQuery({
    queryKey: ['career-user-posts', userId],
    queryFn: () => fetchCareerUserPosts(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
  })
}

/**
 * 切换帖子点赞
 */
export function useToggleCareerLike() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (postId: number) => toggleCareerPostLike(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['career-posts'] })
    },
  })
}

/**
 * 关注用户
 */
export function useToggleCareerFollow() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ userId, isFollowing }: { userId: number; isFollowing: boolean }) => 
      toggleCareerFollow(userId, isFollowing),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['career-posts'] })
    },
  })
}

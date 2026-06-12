/**
 * src/data/college-entrance.ts
 * 高考志愿页面数据
 */

import { usersData } from './user-profile'

export interface CollegePost {
  id: number
  userId: number
  author: string
  avatar?: string
  avatarText: string
  avatarColor: string
  gender?: 'male' | 'female'
  age?: number
  city?: string
  school?: string
  identity: string
  title: string
  content: string
  likes: number
  comments: number
  liked: boolean
  isFollowing: boolean
  isExpanded?: boolean
  isEssence?: boolean
}

// 从 user-profile.ts 获取真实用户数据
const getUserById = (id: number) => usersData[id]

export const collegePosts: CollegePost[] = [
  {
    id: 1,
    userId: 3,
    author: '阳光男孩',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    avatarText: '阳',
    avatarColor: '#4a90d9',
    gender: getUserById(3)?.gender as 'male' | 'female',
    age: getUserById(3)?.age,
    city: getUserById(3)?.location,
    school: getUserById(3)?.school,
    identity: '浙大校友',
    title: '2024年高考志愿填报避坑指南',
    content: '高考志愿填报是人生的重要选择，以下几点务必注意：\n1. 不要盲目追求热门专业，要结合自身兴趣和特长\n2. 了解目标院校的真实就业情况，不要只看名气\n3. 注意专业调剂风险，提前了解转专业政策\n4. 保底志愿要稳妥，冲刺志愿要合理\n5. 关注新兴专业和交叉学科，可能是未来趋势',
    likes: 3421,
    comments: 567,
    liked: false,
    isFollowing: false,
    isEssence: true,
  },
  {
    id: 2,
    userId: 2,
    author: getUserById(2)?.nickname || '江南风雨',
    avatar: getUserById(2)?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    avatarText: '江',
    avatarColor: '#ff6b9d',
    gender: getUserById(2)?.gender as 'male' | 'female',
    age: getUserById(2)?.age,
    city: getUserById(2)?.location,
    school: getUserById(2)?.school,
    identity: '南大硕士',
    title: '985/211院校真实录取分数线解析',
    content: '很多家长和考生对985/211院校的录取分数有误解。实际上，同一所学校不同专业的分数差距可能高达50分。建议大家在填报志愿时：\n- 查看近3年的录取数据\n- 关注位次而非绝对分数\n- 了解专业级差和调剂规则\n- 考虑地域因素对分数的影响',
    likes: 2890,
    comments: 423,
    liked: true,
    isFollowing: false,
    isEssence: true,
  },
  {
    id: 3,
    userId: 1,
    author: getUserById(1)?.nickname || 'yolo',
    avatar: getUserById(1)?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    avatarText: 'y',
    avatarColor: '#10b981',
    gender: getUserById(1)?.gender as 'male' | 'female',
    age: getUserById(1)?.age,
    city: getUserById(1)?.location,
    school: getUserById(1)?.school,
    identity: 'HR从业者',
    title: '专业选择：兴趣 vs 就业，如何平衡？',
    content: '选专业时，兴趣和就业前景往往难以兼顾。我的建议是：\n\n如果家庭条件允许，优先选择感兴趣的领域，因为热爱是最好的老师。\n\n如果需要尽快就业，可以考虑「专业+技能」的组合，比如：\n- 计算机+金融 = 金融科技\n- 医学+AI = 智慧医疗\n- 法律+英语 = 涉外法律',
    likes: 2156,
    comments: 389,
    liked: false,
    isFollowing: false,
    isEssence: true,
  },
  {
    id: 4,
    userId: 5,
    author: getUserById(5)?.nickname || 'jas 66',
    avatar: getUserById(5)?.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    avatarText: 'j',
    avatarColor: '#f59e0b',
    gender: getUserById(5)?.gender as 'male' | 'female',
    age: getUserById(5)?.age,
    city: getUserById(5)?.location,
    school: getUserById(5)?.school,
    identity: '传媒学姐',
    title: '我的高考志愿填报血泪史，这些坑千万别踩',
    content: '作为过来人，想分享一些真实的教训：\n\n1. 不要只看学校排名，专业实力更重要\n2. 城市选择影响实习和就业机会\n3. 提前批和普通批的时间节点要记清楚\n4. 服从调剂要谨慎，可能被分到完全没兴趣的专业\n5. 一定要留保底学校，不要全部冲刺\n\n希望学弟学妹们都能被理想的学校录取！',
    likes: 4567,
    comments: 892,
    liked: false,
    isFollowing: false,
    isEssence: true,
  },
  {
    id: 5,
    userId: 4,
    author: getUserById(4)?.nickname || '春雪化风',
    avatar: getUserById(4)?.avatar || 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    avatarText: '春',
    avatarColor: '#8b5cf6',
    gender: getUserById(4)?.gender as 'male' | 'female',
    age: getUserById(4)?.age,
    city: getUserById(4)?.location,
    school: getUserById(4)?.school,
    identity: '行业从业者',
    title: '2024年十大热门专业就业前景分析',
    content: '根据最新就业数据，以下专业值得关注：\n\n🌟 人工智能：薪资高，但竞争激烈，需要扎实的数学基础\n🌟 新能源：政策支持力度大，未来10年都是风口\n🌟 生物医药：疫情后持续火热，研发岗位需求大\n🌟 集成电路：国家战略需求，人才缺口巨大\n🌟 金融科技：复合型人才的春天\n\n选择专业要看5-10年的趋势，而不是现在的热度。',
    likes: 3234,
    comments: 567,
    liked: true,
    isFollowing: false,
    isEssence: true,
  },
  {
    id: 6,
    userId: 3,
    author: getUserById(3)?.nickname || '阳光男孩',
    avatar: getUserById(3)?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    avatarText: '阳',
    avatarColor: '#4a90d9',
    gender: getUserById(3)?.gender as 'male' | 'female',
    age: getUserById(3)?.age,
    city: getUserById(3)?.location,
    school: getUserById(3)?.school,
    identity: '程序员',
    title: '志愿填报系统背后的算法逻辑揭秘',
    content: '很多人不知道，志愿填报系统其实有很多「隐藏规则」：\n\n1. 平行志愿是「分数优先」，不是「志愿优先」\n2. 投档比例通常是1:1.05，意味着有5%的退档风险\n3. 专业录取有三种规则：分数优先、志愿优先、专业级差\n4. 征集志愿是最后的补救机会，不要错过\n\n理解这些规则，才能最大化录取概率。',
    likes: 1876,
    comments: 234,
    liked: false,
    isFollowing: false,
    isEssence: false,
  },
  {
    id: 7,
    userId: 6,
    author: '考研上岸学姐',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop',
    avatarText: '考',
    avatarColor: '#e11d48',
    gender: 'female',
    age: 24,
    city: '北京',
    school: '清华大学',
    identity: '清华研二',
    title: '高考后规划：大学四年如何为考研做准备',
    content: '如果有考研打算，高考后的暑假就可以开始规划了。大一重点打好基础课（高数、英语），大二开始接触专业课并寻找科研机会，大三全面进入备考状态。保研比考研更轻松，所以大一大二的成绩至关重要。建议提前了解目标院校的保研政策和导师研究方向。',
    likes: 1567,
    comments: 234,
    liked: false,
    isFollowing: false,
    isEssence: false,
  },
  {
    id: 8,
    userId: 7,
    author: '留学规划师王老师',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
    avatarText: '留',
    avatarColor: '#0891b2',
    gender: 'male',
    age: 32,
    city: '上海',
    school: '复旦大学',
    identity: '留学顾问',
    title: '高考后留学路径：中外合作办学 vs 直接出国',
    content: '高考后想留学的同学有两条主要路径：一是报考中外合作办学项目（如2+2、3+1），在国内完成部分学业后再出国；二是直接用高考成绩申请海外院校。中外合作办学性价比更高，适合预算有限的家庭；直接出国选择面更广，能更快适应国外环境。建议根据语言能力、经济条件、适应能力综合考虑。',
    likes: 2345,
    comments: 345,
    liked: false,
    isFollowing: false,
    isEssence: false,
  },
]

// 高考志愿相关话题标签
export const collegeTopics = [
  { id: 1, name: '志愿填报', count: 1234 },
  { id: 2, name: '专业选择', count: 892 },
  { id: 3, name: '985院校', count: 756 },
  { id: 4, name: '211院校', count: 623 },
  { id: 5, name: '就业前景', count: 534 },
  { id: 6, name: '考研规划', count: 445 },
]

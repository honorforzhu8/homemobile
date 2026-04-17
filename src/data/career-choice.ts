/**
 * src/data/career-choice.ts
 * 择业页所有数据
 */
import type { CardItem, ContentSection } from '@/types'

/** 菜单项 */
export const menuItems = [
  { key: 'freshman', label: '应届生' },
  { key: 'career', label: '出路' },
  { key: 'state', label: '国企' },
  { key: 'skills', label: '求职技巧' },
  { key: 'letter', label: '自荐信' },
  { key: 'position', label: '岗位' },
  { key: 'reality', label: '真实情况' },
] as const

/** 每个菜单的卡片数据 */
export const menuCardsData: Record<string, CardItem[]> = {
  freshman: [
    { id: 101, title: '应届生求职攻略', subtitle: '从校园到职场的完整指南', avatar: '🎓', username: '求职导师李老师', userTitle: '职业规划专家', likes: 1234, content: '应届生求职要把握校园招聘黄金期，准备好简历和面试，关注行业动态，提升核心竞争力。', isLiked: false },
    { id: 102, title: '校招时间表解析', subtitle: '把握求职黄金节点', avatar: '📅', username: '校招专家王老师', userTitle: '高校就业指导', likes: 892, content: '秋招9-11月、春招3-5月是主要招聘季，提前准备简历，关注目标企业招聘动态。', isLiked: true },
    { id: 103, title: '零经验如何写简历', subtitle: '突出潜力与学习能力', avatar: '📝', username: 'HR总监张女士', userTitle: '资深人力资源', likes: 2156, content: '没有实习经历可以突出课程项目、社团活动、竞赛经历，展示自己的学习能力和成长潜力。', isLiked: false },
    { id: 104, title: '应届生谈薪技巧', subtitle: '合理争取第一份薪资', avatar: '💰', username: '薪酬顾问刘老师', userTitle: '薪酬谈判专家', likes: 1567, content: '了解行业薪资水平，结合个人能力和地区差异，合理提出期望薪资，不要低估自己的价值。', isLiked: false },
  ],
  career: [
    { id: 201, title: '考研vs就业怎么选', subtitle: '深度解析两条出路', avatar: '🤔', username: '职业规划师陈老师', userTitle: '职业发展顾问', likes: 3421, content: '考研适合学术深造和特定行业门槛，就业适合积累实践经验，要根据个人情况和行业特点选择。', isLiked: true },
    { id: 202, title: '公务员备考全攻略', subtitle: '稳定职业的另一选择', avatar: '🏛️', username: '公考培训李老师', userTitle: '公务员考试专家', likes: 2890, content: '公务员考试竞争激烈，需要系统复习行测、申论，关注时事政治，做好长期备考准备。', isLiked: false },
    { id: 203, title: '创业需要准备什么', subtitle: '从0到1的创业指南', avatar: '🚀', username: '创业者王总', userTitle: '连续创业者', likes: 1876, content: '创业需要明确商业模式、准备启动资金、组建核心团队，建议先积累行业经验再创业。', isLiked: false },
    { id: 204, title: '自由职业入门指南', subtitle: '灵活工作的新选择', avatar: '💻', username: '自由职业者小美', userTitle: '独立设计师', likes: 1234, content: '自由职业需要自律和时间管理能力，建议先从副业开始，积累客户资源后再全职转型。', isLiked: true },
  ],
  state: [
    { id: 301, title: '国企求职全解析', subtitle: '稳定与发展的平衡', avatar: '🏛️', username: '国企HR张女士', userTitle: '人力资源总监', likes: 987, content: '国企招聘注重综合素质，笔试面试都有特定要求，提前了解企业文化很重要。', isLiked: false },
    { id: 302, title: '央企与国企的区别', subtitle: '了解不同类型企业', avatar: '🏢', username: '企业管理专家赵老师', userTitle: '企业研究学者', likes: 1456, content: '央企由中央直接管理，规模更大；地方国企由地方政府管理，两者在待遇和发展上各有特点。', isLiked: true },
    { id: 303, title: '国企笔试备考要点', subtitle: '行测申论复习策略', avatar: '📚', username: '考试辅导刘老师', userTitle: '国企考试培训', likes: 2134, content: '国企笔试类似公务员考试，重点复习行测、申论，部分企业有专业科目考试。', isLiked: false },
    { id: 304, title: '国企面试注意事项', subtitle: '结构化面试应对技巧', avatar: '🎯', username: '国企面试官王经理', userTitle: '央企HR经理', likes: 1678, content: '国企面试注重政治素养和稳定性，回答问题要稳重务实，展现团队合作精神。', isLiked: false },
  ],
  skills: [
    { id: 401, title: '面试常见问题解析', subtitle: '提高通过率的技巧', avatar: '💼', username: '面试官王先生', userTitle: '资深HR经理', likes: 2105, content: '面试中要展现自信和专业性，提前准备常见问题，展示与岗位匹配的能力和潜力。', isLiked: true },
    { id: 402, title: 'STAR法则讲故事', subtitle: '让经历更有说服力', avatar: '⭐', username: '面试辅导李老师', userTitle: '求职培训师', likes: 1876, content: '情境-任务-行动-结果，用STAR法则组织回答，让面试官清晰了解你的能力和成就。', isLiked: false },
    { id: 403, title: '群面生存指南', subtitle: '无领导小组面试技巧', avatar: '👥', username: '群面专家张老师', userTitle: 'Assessment Center顾问', likes: 2345, content: '群面中要注意团队协作，积极贡献观点但不过度表现，展现领导力和沟通能力。', isLiked: true },
    { id: 404, title: '面试着装与礼仪', subtitle: '第一印象很重要', avatar: '👔', username: '形象顾问周老师', userTitle: '职业形象设计', likes: 1567, content: '商务正装是标配，注意仪态举止，提前到达面试地点，保持礼貌和微笑。', isLiked: false },
  ],
  letter: [
    { id: 501, title: '自荐信写作技巧', subtitle: '让你的简历脱颖而出', avatar: '📝', username: '写作专家陈老师', userTitle: '职业咨询师', likes: 756, content: '自荐信要突出个人优势，与岗位要求匹配，简洁明了，体现职业素养和热情。', isLiked: false },
    { id: 502, title: '邮件投递礼仪', subtitle: '专业邮件规范指南', avatar: '📧', username: '职场礼仪王老师', userTitle: '商务礼仪专家', likes: 1234, content: '邮件主题注明应聘岗位和姓名，正文简洁礼貌，附件命名规范，注意检查邮件内容。', isLiked: true },
    { id: 503, title: '简历关键词优化', subtitle: '通过AI筛选的秘诀', avatar: '🔍', username: '简历优化专家刘老师', userTitle: 'ATS系统顾问', likes: 1890, content: '根据JD提取关键词，自然融入简历中，提高通过简历筛选系统的概率。', isLiked: false },
    { id: 504, title: '求职作品集制作', subtitle: '用作品说话更有力', avatar: '🎨', username: '设计师小美', userTitle: '创意总监', likes: 1456, content: '精选3-5个最佳作品，注重呈现过程和思路，保持作品集的简洁和专业性。', isLiked: false },
  ],
  position: [
    { id: 601, title: '热门岗位薪资排行', subtitle: '2024年各行业薪资对比', avatar: '📊', username: '薪酬研究员张老师', userTitle: '人力资源研究院', likes: 4567, content: '互联网、金融、咨询行业薪资领先，传统行业也有稳定发展空间，要结合兴趣和前景选择。', isLiked: true },
    { id: 602, title: '产品经理入行指南', subtitle: '最受欢迎的岗位之一', avatar: '📱', username: '产品总监李总', userTitle: '互联网产品专家', likes: 3245, content: '产品经理需要懂用户、懂技术、懂商业，可以从产品助理做起，积累项目经验。', isLiked: false },
    { id: 603, title: '数据分析岗位解析', subtitle: '数据时代的黄金职业', avatar: '📈', username: '数据分析师小王', userTitle: '大数据专家', likes: 2789, content: '数据分析需要统计学基础和工具技能，Python、SQL是必备技能，业务理解能力很重要。', isLiked: true },
    { id: 604, title: '销售岗位发展路径', subtitle: '从销售到高管的晋升路', avatar: '🤝', username: '销售总监陈总', userTitle: '顶级销售教练', likes: 1987, content: '销售是最能快速积累财富的岗位之一，做得好可以晋升管理或转岗市场、运营等方向。', isLiked: false },
  ],
  reality: [
    { id: 701, title: '互联网行业现状', subtitle: '真实的工作环境', avatar: '💻', username: '大厂程序员', userTitle: '高级工程师', likes: 3456, content: '互联网行业节奏快，压力大，但成长空间也大。需要持续学习新技术，适应变化。', isLiked: false },
    { id: 702, title: '996工作制真相', subtitle: '加班文化与生活平衡', avatar: '⏰', username: '职场观察员小李', userTitle: '劳动法咨询师', likes: 4567, content: '高强度工作在各行业都存在，要关注自己的身心健康，学会设定工作边界。', isLiked: true },
    { id: 703, title: '职场新人避坑指南', subtitle: '老员工不会告诉你的事', avatar: '⚠️', username: '职场老司机老王', userTitle: '10年职场经验', likes: 3890, content: '不要轻易辞职、学会处理人际关系、持续学习提升，职场是一场马拉松而非短跑。', isLiked: false },
    { id: 704, title: '第一份工作怎么选', subtitle: '平台、薪资还是成长', avatar: '🎯', username: '职业规划师刘老师', userTitle: '职业发展顾问', likes: 2678, content: '第一份工作的选择影响职业发展路径，建议优先考虑成长空间和学习机会。', isLiked: true },
  ],
}

/** 每个菜单的详细内容 */
export const contentData: Record<string, ContentSection> = {
  freshman: {
    title: '应届生求职指南',
    content: `
      <p>作为应届毕业生，面对第一份工作常常感到迷茫和不安。以下是一些关键建议：</p>
      <p><strong>1. 明确职业方向</strong><br>分析自己的兴趣、技能和价值观，确定适合的行业和岗位。</p>
      <p><strong>2. 准备优质简历</strong><br>突出实习经历、项目经验和校园活动，量化成果，展示能力。</p>
      <p><strong>3. 利用校园资源</strong><br>参加校园招聘会、职业规划讲座，利用就业指导中心的服务。</p>
      <p><strong>4. 拓展求职渠道</strong><br>除了招聘网站，关注企业官网、社交媒体和专业网络平台。</p>
      <p><strong>5. 提升面试技巧</strong><br>准备常见问题，练习自我介绍，展现自信和专业性。</p>
    `,
  },
  career: {
    title: '职业发展出路',
    content: `
      <p>职业发展道路多样，根据个人情况选择最适合的方向：</p>
      <p><strong>1. 继续深造</strong><br>攻读硕士或博士学位，提升专业知识和竞争力。</p>
      <p><strong>2. 就业</strong><br>直接进入职场，积累工作经验，逐步提升职位。</p>
      <p><strong>3. 创业</strong><br>如果有创新想法和资源，可以考虑自主创业。</p>
      <p><strong>4. 自由职业</strong><br>利用专业技能提供咨询服务，享受工作灵活性。</p>
      <p><strong>5. 间隔年</strong><br>旅行、志愿服务或学习新技能，明确职业方向。</p>
    `,
  },
  state: {
    title: '国企就业指南',
    content: `
      <p>国有企业以其稳定性、福利待遇和发展机会吸引大量求职者：</p>
      <p><strong>1. 招聘特点</strong><br>国企招聘流程规范，通常包括笔试、面试和政审环节。</p>
      <p><strong>2. 福利待遇</strong><br>提供完善的社会保险、住房补贴、带薪年假等福利。</p>
      <p><strong>3. 职业发展</strong><br>晋升体系明确，培训机会多，注重员工长期发展。</p>
      <p><strong>4. 文化氛围</strong><br>相对稳定，工作节奏较慢，人际关系较为重要。</p>
      <p><strong>5. 适应建议</strong><br>了解企业文化，展现团队合作精神，适应组织架构。</p>
    `,
  },
  skills: {
    title: '高效求职技巧',
    content: `
      <p>掌握求职技巧可以大幅提高获得理想工作的机会：</p>
      <p><strong>1. 精准定位</strong><br>明确目标岗位和行业，定制化准备求职材料。</p>
      <p><strong>2. 网络建设</strong><br>利用LinkedIn等平台建立专业形象，拓展人脉。</p>
      <p><strong>3. 面试准备</strong><br>研究公司背景，准备针对性问题，练习回答。</p>
      <p><strong>4. 跟进策略</strong><br>面试后发送感谢信，定期跟进申请状态。</p>
      <p><strong>5. 谈判技巧</strong><br>了解市场薪资水平，合理谈判薪酬待遇。</p>
    `,
  },
  letter: {
    title: '自荐信写作指南',
    content: `
      <p>自荐信是求职过程中的重要环节，能够展示个人特色和职业素养：</p>
      <p><strong>1. 结构清晰</strong><br>包括问候语、引言、主体段落和结尾，逻辑清晰。</p>
      <p><strong>2. 突出重点</strong><br>强调与岗位相关的技能和经验，展示独特优势。</p>
      <p><strong>3. 个性化定制</strong><br>针对不同公司和岗位调整内容，避免模板化。</p>
      <p><strong>4. 简洁明了</strong><br>控制在一页以内，语言精炼，重点突出。</p>
      <p><strong>5. 专业格式</strong><br>使用专业字体和排版，检查拼写和语法错误。</p>
    `,
  },
  position: {
    title: '热门岗位分析',
    content: `
      <p>了解当前就业市场的热门岗位有助于做出更好的职业选择：</p>
      <p><strong>1. 技术类岗位</strong><br>软件开发、数据分析、人工智能等领域需求旺盛。</p>
      <p><strong>2. 市场类岗位</strong><br>数字营销、品牌管理、市场分析等岗位持续增长。</p>
      <p><strong>3. 金融类岗位</strong><br>投资分析、风险管理、财务规划等专业岗位稳定。</p>
      <p><strong>4. 健康医疗类</strong><br>随着人口老龄化，医疗健康行业岗位需求增加。</p>
      <p><strong>5. 新兴领域</strong><br>可持续发展、新能源、元宇宙等新兴领域机会多。</p>
    `,
  },
  reality: {
    title: '职场真实情况',
    content: `
      <p>了解职场真实情况有助于更好地适应工作环境：</p>
      <p><strong>1. 工作压力</strong><br>大多数岗位都有一定工作压力，需要学会压力管理。</p>
      <p><strong>2. 加班文化</strong><br>部分行业加班现象普遍，需要平衡工作和生活。</p>
      <p><strong>3. 人际关系</strong><br>职场人际关系复杂，需要掌握沟通和协作技巧。</p>
      <p><strong>4. 持续学习</strong><br>技术和行业变化快，需要不断学习新知识和技能。</p>
      <p><strong>5. 职业发展</strong><br>晋升不仅看业绩，也受多种因素影响，需有长期规划。</p>
    `,
  },
}

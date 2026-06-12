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
    { id: 101, title: '应届生求职攻略：从校园到职场的完整指南', subtitle: '', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', username: '求职导师李老师', userTitle: '职业规划专家', likes: 1234, comments: 56, content: '作为应届毕业生，第一份工作的选择至关重要。以下是我的求职经验分享：1. **把握校招黄金期**：秋招9-11月、春招3-5月是主...', isEssence: true, isLiked: false },
    { id: 102, title: '零经验如何写简历：突出潜力与学习能力', subtitle: '', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', username: 'HR总监张女士', userTitle: '资深人力资源', likes: 2156, comments: 89, content: '很多同学担心没有实习经历简历会空白，其实可以突出：1. **课程项目**：描述你负责的课程设计、毕业设计 2. **社团经历**：学...', isEssence: true, isLiked: false },
    { id: 103, title: '校招面试通关秘籍：从群面到终面全解析', subtitle: '', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', username: '大厂面试官王哥', userTitle: '互联网资深HR', likes: 3456, comments: 128, content: '校招面试通常包括群面、专业面、HR面三轮。群面中要积极发言但不过度表现，专业面深挖项目细节，HR面考察价值观匹配度。提前准备STAR法则案例，展现逻辑思维和团队协作能力。', isEssence: true, isLiked: false },
    { id: 104, title: '应届生薪资谈判指南：如何拿到满意offer', subtitle: '', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', username: '薪酬顾问陈姐', userTitle: '人力资源咨询专家', likes: 2890, comments: 96, content: '收到offer后不要急于接受，可以从 base 薪资、年终奖、股票期权、五险一金比例、带薪年假等多维度谈判。了解行业薪资水平，用数据说话，同时表达加入公司的诚意。', isEssence: true, isLiked: false },
    { id: 105, title: '应届生第一份工作避坑：这些雷区别踩', subtitle: '', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', username: '职场老司机老周', userTitle: '10年职场经验', likes: 4567, comments: 234, content: '应届生求职常见陷阱：1. 警惕培训贷骗局，正规公司不会要求付费培训 2. 注意试用期条款，薪资不得低于转正后80% 3. 了解加班文化和五险一金缴纳基数 4. 不要轻信口头承诺，关键条款务必写入合同。', isEssence: true, isLiked: false },
    { id: 106, title: '应届生如何选对行业：热门赛道与风口分析', subtitle: '', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop', username: '行业分析师小张', userTitle: '新兴产业研究员', likes: 876, comments: 34, content: '2024年热门赛道包括AI大模型、新能源、生物医药、半导体等。应届生选行业要看三个维度：政策支持度、人才缺口量、薪资成长性。建议优先选择有长期发展潜力的行业，而不是只看当前热度。', isEssence: false, isLiked: false },
    { id: 107, title: '双非院校应届生逆袭攻略', subtitle: '', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop', username: '逆袭学长阿杰', userTitle: '大厂产品经理', likes: 1567, comments: 78, content: '学历只是敲门砖，能力和项目经验才是核心竞争力。双非院校同学可以通过：1. 参加高质量实习积累履历 2. 开源项目和技术博客展示实力 3. 竞赛获奖弥补学历短板 4. 内推渠道绕过简历筛选。', isEssence: false, isLiked: false },
    { id: 108, title: '应届生租房避坑指南', subtitle: '', avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop', username: '租房达人小玲', userTitle: '北漂三年经验', likes: 2345, comments: 112, content: '应届生租房常见问题：1. 警惕黑中介和二房东，签约前核实房产证 2. 押金和租金支付方式要明确写入合同 3. 检查水电气表读数并拍照留证 4. 了解通勤时间和周边配套设施。建议先短租过渡，稳定后再长租。', isEssence: false, isLiked: false },
  ],
  career: [
    { id: 201, title: '考研vs就业怎么选：深度解析两条出路', subtitle: '', avatar: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=100&h=100&fit=crop', username: '职业规划师陈老师', userTitle: '职业发展顾问', likes: 3421, comments: 156, content: '考研适合学术深造和特定行业门槛，就业适合积累实践经验，要根据个人情况和行业特点选择。建议从三个维度评估：1. 职业目标是否需要研究生学历 2. 家庭经济承受能力 3. 个人学习状态和备考时间。不要盲目跟风考研，也不要因为逃避就业而选择考研。', isEssence: true, isLiked: true },
    { id: 202, title: '公务员备考全攻略：从报名到上岸的完整路径', subtitle: '', avatar: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=100&h=100&fit=crop', username: '公考培训李老师', userTitle: '公务员考试专家', likes: 2890, comments: 198, content: '公务员考试竞争激烈，需要系统复习行测、申论，关注时事政治，做好长期备考准备。行测重点突破资料分析和判断推理，申论要注重提炼材料核心观点。建议每天保证4小时有效学习时间，刷题量达到5000题以上。国考和省考可以同时准备，增加上岸概率。', isEssence: true, isLiked: false },
    { id: 203, title: '创业需要准备什么：从0到1的创业指南', subtitle: '', avatar: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop', username: '创业者王总', userTitle: '连续创业者', likes: 1876, comments: 89, content: '创业需要明确商业模式、准备启动资金、组建核心团队，建议先积累行业经验再创业。商业模式画布是梳理思路的好工具，要验证市场需求后再all in。启动资金至少预留18个月运营费用，团队核心成员最好有互补的技能背景。', isEssence: true, isLiked: false },
    { id: 204, title: '自由职业入门指南：灵活工作的新选择', subtitle: '', avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=100&h=100&fit=crop', username: '自由职业者小美', userTitle: '独立设计师', likes: 1234, comments: 67, content: '自由职业需要自律和时间管理能力，建议先从副业开始，积累客户资源后再全职转型。常见自由职业方向：设计、写作、编程、翻译、咨询等。要建立个人作品集，通过社交媒体和平台获取客户。收入波动大，需要做好财务规划。', isEssence: true, isLiked: true },
    { id: 205, title: '转行攻略：零基础如何进入互联网大厂', subtitle: '', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', username: '转行成功者阿强', userTitle: '前传统行业从业者', likes: 4567, comments: 234, content: '从传统行业转行互联网并非遥不可及。关键步骤：1. 确定目标岗位（运营、产品、设计等）2. 系统学习相关技能（可通过线上课程）3. 做作品集或项目实战 4. 通过内推降低简历筛选门槛。我原本是制造业工程师，通过6个月学习成功转型产品经理。', isEssence: true, isLiked: false },
    { id: 206, title: '副业变现指南：下班后也能月入过万', subtitle: '', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', username: '副业达人小晴', userTitle: '多平台内容创作者', likes: 3890, comments: 178, content: '副业不是一夜暴富的捷径，而是技能变现的积累过程。推荐几个靠谱的副业方向：知识付费、短视频带货、自由撰稿、在线辅导。关键是选择自己擅长且可持续的领域，前期投入时间建立口碑，后期才能稳定变现。切忌盲目跟风做自己不熟悉的项目。', isEssence: false, isLiked: false },
    { id: 207, title: '职场35岁危机：提前规划才能从容应对', subtitle: '', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop', username: 'HR总监老周', userTitle: '15年人力资源经验', likes: 5678, comments: 345, content: '35岁危机的本质是能力单一化和性价比下降。应对策略：1. 持续学习，保持技能更新 2. 培养管理能力和商业思维 3. 建立个人品牌和行业影响力 4. 提前规划第二曲线。不要等到30岁才开始焦虑，25岁就应该有危机意识。', isEssence: false, isLiked: true },
    { id: 208, title: '出国留学 vs 国内读研：哪个更适合你', subtitle: '', avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=100&h=100&fit=crop', username: '留学顾问林老师', userTitle: '海外教育咨询专家', likes: 2156, comments: 123, content: '出国留学和国内读研各有优劣。出国适合：想体验不同文化、家庭经济条件较好、目标是国际化职业路径。国内读研适合：想在国内发展、想进体制内、需要导师资源。建议综合考虑费用、时间、职业规划三个因素，不要只看学校排名。', isEssence: false, isLiked: false },
  ],
  state: [
    { id: 301, title: '国企求职全解析：稳定与发展的平衡之道', subtitle: '', avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop', username: '国企HR张女士', userTitle: '人力资源总监', likes: 987, comments: 45, content: '国企招聘注重综合素质，笔试面试都有特定要求，提前了解企业文化很重要。国企校招流程通常包括网申、笔试、面试、体检、政审五个环节。笔试内容以行测为主，部分央企会考英语和专业课。面试多为结构化面试，注重考察应聘者的政治素养和稳定性。', isEssence: true, isLiked: false },
    { id: 302, title: '央企与国企的区别：一文读懂两者差异', subtitle: '', avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop', username: '企业管理专家赵老师', userTitle: '企业研究学者', likes: 1456, comments: 78, content: '央企由中央直接管理，规模更大；地方国企由地方政府管理，两者在待遇和发展上各有特点。央企通常集中在关系国家安全和经济命脉的行业，如能源、电信、金融等。地方国企则更多服务于地方经济发展，竞争压力相对较小。', isEssence: true, isLiked: true },
    { id: 303, title: '国企笔试备考要点：行测申论复习全攻略', subtitle: '', avatar: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=100&h=100&fit=crop', username: '考试辅导刘老师', userTitle: '国企考试培训', likes: 2134, comments: 156, content: '国企笔试类似公务员考试，重点复习行测、申论，部分企业有专业科目考试。行测包含言语理解、数量关系、判断推理、资料分析四大模块。建议先系统学习各模块解题方法，再通过真题训练提升速度。目标是在90分钟内完成100道题。', isEssence: true, isLiked: false },
    { id: 304, title: '国企面试注意事项：结构化面试应对技巧', subtitle: '', avatar: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=100&h=100&fit=crop', username: '国企面试官王经理', userTitle: '央企HR经理', likes: 1678, comments: 98, content: '国企面试注重政治素养和稳定性，回答问题要稳重务实，展现团队合作精神。常见问题包括：自我介绍、为什么选择国企、对加班的看法、职业规划等。回答时要体现家国情怀和社会责任感，避免过于强调个人利益。', isEssence: true, isLiked: false },
    { id: 305, title: '国企福利待遇大揭秘：你真的了解五险一金吗', subtitle: '', avatar: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=100&h=100&fit=crop', username: '薪酬福利专员小李', userTitle: '央企薪酬主管', likes: 3456, comments: 189, content: '国企的福利体系非常完善，除了常规的五险一金，还有企业年金、补充医疗保险、住房补贴、交通补贴、餐补等。很多央企还提供宿舍或人才公寓。公积金缴纳比例通常是12%，远高于私企的5%-8%。年终奖普遍在2-6个月工资之间。', isEssence: true, isLiked: true },
    { id: 306, title: '国企晋升路径解析：从新人到管理层的成长地图', subtitle: '', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', username: '国企中层领导马哥', userTitle: '央企部门经理', likes: 2345, comments: 134, content: '国企晋升体系通常分为管理序列和专业序列两条路径。管理序列：科员→副科→正科→副处→正处。专业序列：助理工程师→工程师→高级工程师→教授级高工。晋升周期较长，但稳定性高。建议新人前几年专注积累专业能力和项目经验。', isEssence: false, isLiked: false },
    { id: 307, title: '国企社招经验分享：社会人员如何进入体制内', subtitle: '', avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=100&h=100&fit=crop', username: '社招上岸者阿伟', userTitle: '前互联网产品经理', likes: 1890, comments: 112, content: '社招进入国企的难度比校招大很多，但并非没有机会。关键途径：1. 关注国资委官网和各央企招聘平台 2. 通过猎头推荐 3. 行业会议结识内部人士获取内推机会。社招更看重过往项目经验和行业资源，学历要求相对宽松。', isEssence: false, isLiked: false },
    { id: 308, title: '国企与私企怎么选：一份理性的对比分析', subtitle: '', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', username: '职业规划师周老师', userTitle: '职业咨询顾问', likes: 4567, comments: 267, content: '国企和私企各有优劣，选择要根据个人性格和职业目标。适合国企的人：追求稳定、注重工作生活平衡、擅长体制内沟通方式。适合私企的人：追求快速成长、抗压能力强、渴望高薪和股权激励。没有绝对的好坏，只有适合与否。', isEssence: false, isLiked: true },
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

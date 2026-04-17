/**
 * src/data/assessment.ts
 * 霍兰德测评题目数据
 */
import type { Question } from '@/types'

export const questions: Question[] = [
  { id: 1, text: '我喜欢使用工具、机器，特别是操作大型机械。', type: 'R' },
  { id: 2, text: '我喜欢修理汽车、自行车或家用电器。', type: 'R' },
  { id: 3, text: '我喜欢饲养小动物或种植花草。', type: 'R' },
  { id: 4, text: '我喜欢从事需要户外活动的工作。', type: 'R' },
  { id: 5, text: '我喜欢在实验室里做科学实验。', type: 'I' },
  { id: 6, text: '我喜欢阅读科学、技术方面的书籍或杂志。', type: 'I' },
  { id: 7, text: '我喜欢了解新的科技发现或发明。', type: 'I' },
  { id: 8, text: '我喜欢独立思考、解决复杂的数学或物理问题。', type: 'I' },
  { id: 9, text: '我喜欢绘画、素描或书法。', type: 'A' },
  { id: 10, text: '我喜欢听音乐会、看戏剧或美术展览。', type: 'A' },
  { id: 11, text: '我喜欢帮助别人解决困难或烦恼。', type: 'S' },
  { id: 12, text: '我喜欢参加社区服务或志愿者活动。', type: 'S' },
  { id: 13, text: '我喜欢结交新朋友，并与他们深入交流。', type: 'S' },
  { id: 14, text: '我喜欢当老师或辅导员，给别人传授知识。', type: 'S' },
  { id: 15, text: '我喜欢在人群中发表自己的意见或演讲。', type: 'E' },
  { id: 16, text: '我喜欢担任领导角色，指挥或管理别人。', type: 'E' },
  { id: 17, text: '我喜欢整理文件、档案或数据。', type: 'C' },
  { id: 18, text: '我喜欢严格按照计划或步骤办事。', type: 'C' },
  { id: 19, text: '我喜欢处理具体的行政事务，如打字、记账。', type: 'C' },
  { id: 20, text: '我喜欢做详细、精确的工作，不喜欢模糊不清。', type: 'C' },
]

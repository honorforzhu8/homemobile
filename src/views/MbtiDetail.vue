<template>
  <div class="mbti-detail-page">
    <!-- 顶部导航 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>
      <span class="nav-title"></span>
      <div style="width: 32px"></div>
    </div>

    <!-- 主内容 -->
    <div class="detail-content">
      <!-- 副标题 -->
      <p class="sub-title">ta的测试结果是</p>

      <!-- 头部信息区 -->
      <div class="header-section">
        <div class="type-info">
          <h1 class="type-name">{{ mbtiData.name }}</h1>
          <h2 class="type-code">{{ mbtiData.type }}</h2>
        </div>
        <div class="type-avatar-area">
          <img :src="user.avatar" class="type-avatar" alt="" />
        </div>
      </div>

      <!-- 引言 -->
      <p class="intro-quote">"{{ mbtiData.quote }}"</p>

      <!-- 特征标签 -->
      <div class="trait-tags">
        <span v-for="(tag, i) in mbtiData.traits" :key="i" class="trait-tag">{{ tag }}</span>
      </div>

      <!-- 详细描述卡片 -->
      <div class="desc-card">
        <p class="desc-text">{{ mbtiData.description }}</p>
      </div>

      <!-- 恋爱风格 -->
      <div class="love-style-section">
        <div class="love-header">
          <span class="love-title">恋爱风格</span>
          <svg width="60" height="20" viewBox="0 0 80 20" fill="none">
            <path d="M5 15 Q15 2, 25 12 T45 10 T65 14 T78 8" stroke="#a8e6cf" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>

        <div class="love-sub-section">
          <div class="sub-label-row">
            <span class="sub-dot"></span>
            <span class="sub-label">{{ mbtiData.loveStyle.title }}</span>
          </div>
          <p class="sub-desc">{{ mbtiData.loveStyle.description }}</p>
        </div>

        <div class="love-sub-section" v-if="mbtiData.loveStyle2">
          <div class="sub-label-row">
            <span class="sub-dot"></span>
            <span class="sub-label">{{ mbtiData.loveStyle2.title }}</span>
          </div>
          <p class="sub-desc">{{ mbtiData.loveStyle2.description }}</p>
        </div>
      </div>

      <!-- 底部按钮区 -->
      <div class="bottom-actions">
        <button class="action-btn share-btn" @click="handleShare">
          分享到家园
        </button>
        <button class="action-btn match-btn" @click="findMatch">
          <span class="match-mini-avatars">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=28&h=28&fit=crop" alt="" />
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=28&h=28&fit=crop" alt="" />
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=28&h=28&fit=crop" alt="" />
          </span>
          <span>寻找合拍的人</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usersData } from '@/data/user-profile'

const router = useRouter()
const route = useRoute()

const userId = Number(route.query.uid) || 42
const user = computed(() => usersData[userId] || usersData[1])

// 可选的主题覆盖：允许从 query 参数指定展示哪个MBTI类型
const overrideType = (route.query.theme as string) || ''

// MBTI 类型数据映射
const mbtiMap: Record<string, {
  name: string; type: string; quote: string;
  traits: string[]; description: string
  loveStyle: { title: string; description: string }
  loveStyle2?: { title: string; description: string }
}> = {
  ESFJ: {
    name: '执政官', type: 'ESFJ',
    quote: '美好的恋爱，是相互宠爱',
    traits: ['道德感强', '喜欢帮助他人', '受欢迎程度高'],
    description: 'ESFJ拥有卓越的社交智慧、同理心和维系和谐氛围的才能，渴望被需要、被认可，并致力于在服务他人和履行责任中找到个人意义。ESFJ在恋爱中是关怀备至、忠诚可靠且注重实际的伴侣，需要伴侣认可其付出、尊重其价值观并提供情感上的回应与稳定感。',
    loveStyle: {
      title: '情感支持者',
      description: 'ESFJ表达爱的核心是无微不至的照顾和热烈的情感支持，ta能迅速察觉伴侣情绪，并主动提供安慰、赞美和帮助，是伴侣坚定的"啦啦队长"和"生活管家"。ESFJ是天生的和谐维护者，会主动创造积极、充满爱意的关系氛围，避免冲突和不愉快。ta希望和被爱与尊重系统，倾向于用回馈和实际行动表达关心。'
    },
    loveStyle2: {
      title: '传统浪漫型',
      description: '重视仪式感和共同回忆，喜欢通过精心策划的约会、节日惊喜和日常小举动来表达爱意。'
    }
  },
  INTJ: {
    name: '建筑师', type: 'INTJ',
    quote: '被爱的双方可以不断变得更好',
    traits: ['独立思考', '追求效率', '战略眼光'],
    description: 'INTJ是罕见的独立思考者，以理性和战略思维著称。他们善于分析复杂系统、制定长远计划。INTJ在感情中追求深度连接和智力共鸣，看重能力与成长，对肤浅的社交缺乏兴趣。',
    loveStyle: {
      title: '深度连接型',
      description: 'INTJ在恋爱中寻求智力与灵魂层面的深度共鸣，他们用行动而非言语表达爱意，会为伴侣规划未来、解决实际困难，是可靠的长期伙伴。'
    }
  },
  INFP: {
    name: '调停者', type: 'INFP',
    quote: '理想主义者的温柔守护',
    traits: ['富有想象力', '真诚善良', '追求意义'],
    description: 'INFP是理想主义的梦想家，拥有丰富的内心世界和强烈的价值观。他们渴望理解与被理解，在感情中追求真实的情感连接和精神契合。',
    loveStyle: {
      title: '浪漫理想主义者',
      description: 'INFP将爱情视为一场精神之旅，他们用心感受伴侣的情绪变化，用诗意的语言和细腻的行动表达爱意，是温柔而深情的伴侣。'
    }
  },
  ENFP: {
    name: '竞选者', type: 'ENFP',
    quote: '热爱生活的人终将相遇',
    traits: ['热情洋溢', '创造力强', '善于启发他人'],
    description: 'ENFP是充满激情和想象力的自由灵魂，天生具备感染力和同理心。他们对世界充满好奇，总能发现生活中的美好与可能性。ENFP在感情中是热情、真诚且有创造力的伴侣，渴望深层次的情感交流和精神共鸣，同时给予伴侣充分的自由和支持。他们相信爱情应该让彼此成为更好的自己。',
    loveStyle: {
      title: '热情探索型',
      description: 'ENFP将恋爱视为一场充满惊喜的冒险，他们会用心策划浪漫的约会、写诗般的情话和出其不意的惊喜。他们是天生的鼓励者，总能让伴侣感受到被欣赏和被理解。'
    },
    loveStyle2: {
      title: '精神伙伴',
      description: '追求灵魂层面的契合，享受深夜长谈和共同成长的过程，视伴侣为人生旅途中最珍贵的同行者。'
    }
  }
}

const mbtiType = computed(() => overrideType || user.value.mbti || 'ESFJ')
const mbtiData = computed(() => mbtiMap[mbtiType.value] || mbtiMap['ESFJ'])

const goBack = () => router.back()
const handleShare = () => console.log('[MbtiDetail] 分享到家园')
const findMatch = () => router.push('/compatibility')
</script>

<style scoped>
.mbti-detail-page {
  min-height: 100vh;
  background: #fafafa;
}

.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #fff;
}
.back-btn {
  width: 36px; height: 36px; border-radius: 50%;
  border: none; background: #f5f5f5;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.nav-title { font-size: 17px; font-weight: 600; color: #333; }

.detail-content { padding: 4px 20px 40px; }

.sub-title {
  font-size: 15px; color: #666; margin: 16px 0 12px;
}

/* 头部 */
.header-section {
  display: flex; align-items: flex-end; justify-content: space-between;
  margin-bottom: 8px;
}
.type-name {
  font-size: 34px; font-weight: 800; color: #222; margin: 0; line-height: 1.1;
}
.type-code {
  font-size: 38px; font-weight: 900; color: #7c9dd7; margin: 4px 0 0; line-height: 1.1;
}
.type-avatar-area {
  position: relative;
}
.type-avatar {
  width: 90px; height: 90px; border-radius: 50%;
  object-fit: cover; border: 3px solid #e8f0fc;
}

/* 引言 */
.intro-quote {
  font-size: 16px; color: #444; font-weight: 500;
  margin: 12px 0 18px; line-height: 1.5;
}

/* 特征标签 */
.trait-tags {
  display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px;
}
.trait-tag {
  padding: 7px 16px; border: 1.5px solid #ddd; border-radius: 20px;
  font-size: 13.5px; color: #555; background: white;
}

/* 描述卡片 */
.desc-card {
  background: white; border-radius: 16px; padding: 20px 18px;
  margin-bottom: 24px; box-shadow: 0 1px 6px rgba(0,0,0,0.04);
}
.desc-text {
  font-size: 14.5px; color: #444; line-height: 1.85; margin: 0;
  text-align: justify;
}

/* 恋爱风格 */
.love-style-section {
  background: white; border-radius: 16px; padding: 22px 18px 26px;
  box-shadow: 0 1px 6px rgba(0,0,0,0.04);
}
.love-header {
  display: flex; align-items: center; gap: 8px; margin-bottom: 20px;
}
.love-title {
  font-size: 19px; font-weight: 800; color: #333;
  letter-spacing: 3px;
}
.love-sub-section { margin-bottom: 20px; }
.love-sub-section:last-child { margin-bottom: 0; }
.sub-label-row {
  display: flex; align-items: center; gap: 8px; margin-bottom: 10px;
}
.sub-dot {
  width: 8px; height: 8px; border-radius: 50%; background: #a8e6cf; flex-shrink: 0;
}
.sub-label {
  font-size: 16px; font-weight: 600; color: #333;
}
.sub-desc {
  font-size: 14px; color: #666; line-height: 1.85; margin: 0;
  text-align: justify; padding-left: 16px;
}

/* 底部按钮 */
.bottom-actions {
  display: flex; gap: 12px; margin-top: 28px;
}
.action-btn {
  flex: 1; padding: 13px 0; border: none; border-radius: 24px;
  font-size: 14.5px; font-weight: 600; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.share-btn {
  background: #dce8f5; color: #4a7ab0;
}
.match-btn {
  background: #3a3a3a; color: white;
}
.match-mini-avatars {
  display: flex;
}
.match-mini-avatars img {
  width: 20px; height: 20px; border-radius: 50%;
  border: 1.5px solid #3a3a3a; margin-left: -6px;
}
.match-mini-avatars img:first-child { margin-left: 0; }
</style>

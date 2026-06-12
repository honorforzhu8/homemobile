<template>
  <div class="assessment-detail">
    <!-- 引导页 -->
    <div v-if="currentPage === 'intro'" class="page intro-page">
      <div class="sticky-header transparent">
        <div class="header-top">
          <button class="back-btn" @click="goBack">
            <v-icon>mdi-arrow-left</v-icon>
          </button>
          <div class="page-title">测评说明</div>
          <div class="header-placeholder"></div>
        </div>
      </div>
      
      <div class="scroll-content">
        <div class="intro-card">
          <h3 class="intro-title">霍兰德职业兴趣测试</h3>
          <p class="intro-p">本测评基于霍兰德职业兴趣理论，共{{ questions.length }}题，分为{{ totalPages }}页显示。</p>
          <p class="intro-p"><strong>答题规则：</strong></p>
          <p class="intro-p">1. 每页显示{{ questionsPerPage }}道题目。</p>
          <p class="intro-p">2. 题目逐个解锁，请按顺序作答。</p>
          <p class="intro-p">3. 选项：A 是 / B 不是。</p>
        </div>

        <div class="intro-card practice-box">
          <span class="practice-badge">练习题 (不计分)</span>
          <div class="q-title">示例：我喜欢组装电脑或修理电子产品。</div>
          <div class="q-options">
            <div 
              class="q-opt-btn" 
              :class="{ selected: practiceAnswer === 'A' }"
              @click="selectPractice('A')"
            >
              A 是
            </div>
            <div 
              class="q-opt-btn" 
              :class="{ selected: practiceAnswer === 'B' }"
              @click="selectPractice('B')"
            >
              B 不是
            </div>
          </div>
        </div>
      </div>
      
      <div class="bottom-bar">
        <v-btn 
          class="btn-primary" 
          :disabled="!practiceAnswer"
          @click="startQuiz"
          block
        >
          <v-icon start>mdi-play</v-icon>
          开始测评
        </v-btn>
      </div>
    </div>

    <!-- 测评页 -->
    <div v-else-if="currentPage === 'quiz'" class="page quiz-page">
      <div class="sticky-header">
        <div class="header-top">
          <div class="page-title">正在测试</div>
          <div class="page-subtitle">第 {{ quizPageIndex + 1 }} / {{ totalPages }} 页</div>
        </div>
        <div class="progress-wrapper">
          <div class="progress-bar" :style="{ width: progressPercent + '%' }"></div>
        </div>
      </div>
      
      <div class="scroll-content" ref="quizScrollRef">
        <div class="questions-container">
          <div 
            v-for="(q, index) in currentPageQuestions" 
            :key="q.id"
            :ref="el => setQuestionRef(el, getGlobalIndex(index))"
            class="question-card"
            :class="{ unlocked: isUnlocked(getGlobalIndex(index)) }"
          >
            <div class="mask-layer">
              <v-icon color="grey-lighten-1">mdi-lock</v-icon>
            </div>
            <div class="q-title">{{ getGlobalIndex(index) + 1 }}. {{ q.text }}</div>
            <div class="q-options">
              <div 
                class="q-opt-btn" 
                :class="{ selected: answers[q.id] === 'A' }"
                @click="handleAnswer(q.id, 'A', getGlobalIndex(index))"
              >
                A 是
              </div>
              <div 
                class="q-opt-btn" 
                :class="{ selected: answers[q.id] === 'B' }"
                @click="handleAnswer(q.id, 'B', getGlobalIndex(index))"
              >
                B 不是
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bottom-bar">
        <v-btn 
          v-if="quizPageIndex > 0"
          class="btn-secondary" 
          @click="prevPage"
        >
          上一页
        </v-btn>
        <v-btn 
          class="btn-primary" 
          @click="nextPage"
          :style="{ flex: quizPageIndex === 0 ? 1 : undefined }"
        >
          {{ quizPageIndex === totalPages - 1 ? '提交' : '下一页' }}
        </v-btn>
      </div>
    </div>

    <!-- 未完成提示弹窗 -->
    <v-dialog v-model="showAlertModal" max-width="320">
      <v-card class="modal-card">
        <div class="modal-icon">⚠️</div>
        <div class="modal-title">还有题目未完成</div>
        <div class="modal-msg">{{ alertMessage }}</div>
        <v-btn color="primary" @click="showAlertModal = false" block>
          知道了
        </v-btn>
      </v-card>
    </v-dialog>

    <!-- 提交成功弹窗 -->
    <v-dialog v-model="showSuccessModal" max-width="320">
      <v-card class="modal-card success">
        <div class="modal-icon">🎉</div>
        <div class="modal-title">提交成功</div>
        <div class="modal-msg">您的测评结果已保存，即将返回测评列表</div>
        <v-btn color="success" @click="onConfirmSuccess" block>
          确定
        </v-btn>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { questions } from '@/data/assessment'
import type { Question } from '@/types'

const router = useRouter()
const route = useRoute()

const questionsPerPage = 10
const totalPages = Math.ceil(questions.length / questionsPerPage)

// 状态
const currentPage = ref<'intro' | 'quiz'>('intro')
const quizPageIndex = ref(0)
const answers = ref<Record<number, string>>({})
const practiceAnswer = ref<string | null>(null)
const unlockedIndexes = ref<Set<number>>(new Set())

// 题目卡片 DOM 引用映射
const questionRefs = ref<Map<number, HTMLElement>>(new Map())
const quizScrollRef = ref<HTMLElement | null>(null)

function setQuestionRef(el: any, index: number) {
  if (el && el instanceof HTMLElement) {
    questionRefs.value.set(index, el)
  }
}

// 反应时记录（毫秒）
const reactionTimes = ref<Record<number, number>>({})
const questionStartTimes = ref<Record<number, number>>({})

const showAlertModal = ref(false)
const showSuccessModal = ref(false)
const alertMessage = ref('')

// 当前页的题目
const currentPageQuestions = computed(() => {
  const start = quizPageIndex.value * questionsPerPage
  const end = Math.min(start + questionsPerPage, questions.length)
  return questions.slice(start, end)
})

// 计算属性：总体进度
const progressPercent = computed(() => {
  const answeredCount = Object.keys(answers.value).length
  return (answeredCount / questions.length) * 100
})

// 初始化：检查是否是继续测评模式
onMounted(() => {
  const isContinue = route.query.continue === 'true'
  if (isContinue) {
    continueQuiz()
  }
})

// 获取全局索引
function getGlobalIndex(localIndex: number): number {
  return quizPageIndex.value * questionsPerPage + localIndex
}

// 方法
function selectPractice(val: string) {
  practiceAnswer.value = val
}

function isUnlocked(globalIndex: number): boolean {
  return unlockedIndexes.value.has(globalIndex)
}

function startQuiz() {
  currentPage.value = 'quiz'
  quizPageIndex.value = 0
  answers.value = {}
  reactionTimes.value = {}
  questionStartTimes.value = {}
  // 解锁第一题并开始计时（创建新Set触发响应式）
  unlockedIndexes.value = new Set([0])
  questionStartTimes.value = { 0: Date.now() }
}

function handleAnswer(questionId: number, value: string, globalIndex: number) {
  if (!isUnlocked(globalIndex)) return
  
  // 记录反应时
  const startTime = questionStartTimes.value[globalIndex]
  if (startTime && !reactionTimes.value[questionId]) {
    reactionTimes.value[questionId] = Date.now() - startTime
    console.log(`第${globalIndex + 1}题反应时: ${reactionTimes.value[questionId]}ms`)
  }
  
  answers.value[questionId] = value
  
  // 解锁下一题
  const nextIndex = globalIndex + 1
  if (nextIndex < questions.length && !unlockedIndexes.value.has(nextIndex)) {
    // 创建新Set触发响应式更新
    unlockedIndexes.value = new Set([...unlockedIndexes.value, nextIndex])
    questionStartTimes.value = { ...questionStartTimes.value, [nextIndex]: Date.now() }
    console.log(`已解锁第${nextIndex + 1}题`)
  }
}

function continueQuiz() {
  currentPage.value = 'quiz'
  // 1-4题预填答案A
  answers.value = { 1: 'A', 2: 'A', 3: 'A', 4: 'A' }
  // 解锁1-5题，第5题等待答题
  unlockedIndexes.value = new Set([0, 1, 2, 3, 4])
  // 第5题开始计时
  questionStartTimes.value = { 4: Date.now() }
  // 重置反应时记录
  reactionTimes.value = {}
}

function getUnansweredQuestionsInPage(): number[] {
  const start = quizPageIndex.value * questionsPerPage
  const end = Math.min(start + questionsPerPage, questions.length)
  const unanswered: number[] = []
  
  for (let i = start; i < end; i++) {
    if (!answers.value[questions[i].id]) {
      unanswered.push(i + 1) // 显示用题号 (1-based)
    }
  }
  return unanswered
}

function checkAndAlert(): boolean {
  const unanswered = getUnansweredQuestionsInPage()
  if (unanswered.length > 0) {
    alertMessage.value = `请完成第 ${unanswered.join(', ')} 号题目`
    showAlertModal.value = true
    return false
  }
  return true
}

function nextPage() {
  if (!checkAndAlert()) return
  
  if (quizPageIndex.value < totalPages - 1) {
    quizPageIndex.value++
    // 新页面的第一题解锁并开始计时
    const firstIndex = quizPageIndex.value * questionsPerPage
    if (!unlockedIndexes.value.has(firstIndex)) {
      // 创建新Set触发响应式更新
      unlockedIndexes.value = new Set([...unlockedIndexes.value, firstIndex])
      questionStartTimes.value = { ...questionStartTimes.value, [firstIndex]: Date.now() }
    }
    // 滚动到第一题位置
    nextTick(() => {
      const firstQuestionEl = questionRefs.value.get(firstIndex)
      if (firstQuestionEl) {
        firstQuestionEl.scrollIntoView({ behavior: 'instant', block: 'start' })
      }
    })
  } else {
    submitQuiz()
  }
}

function prevPage() {
  if (quizPageIndex.value > 0) {
    quizPageIndex.value--
  }
}

function submitQuiz() {
  // 输出所有反应时
  console.log('=== 测评结果 ===')
  console.log('答案:', answers.value)
  console.log('反应时:', reactionTimes.value)
  
  // 计算各类型得分
  const scores: Record<string, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
  questions.forEach(q => {
    if (answers.value[q.id] === 'A') {
      scores[q.type]++
    }
  })
  console.log('各类型得分:', scores)
  
  showSuccessModal.value = true
}

function onConfirmSuccess() {
  showSuccessModal.value = false
  const from = route.query.from as string | undefined
  if (from === 'xinyin') {
    router.push('/?tab=search&subMenu=soulTest')
  } else if (from) {
    router.push(`/assessment?from=${from}`)
  } else {
    router.push('/assessment')
  }
}

function goBack() {
  if (showSuccessModal.value) {
    showSuccessModal.value = false
  }
  const from = route.query.from as string | undefined
  if (from === 'career') {
    router.push('/community?topTab=career&careerSubTab=part-time')
  } else if (from === 'mizhiyin') {
    router.push('/community?topTab=friends&activeFriendsSubTab=mizhiyin')
  } else if (from === 'xinyin') {
    router.push('/')
  } else if (from === 'home') {
    router.push('/')
  } else {
    router.push('/assessment')
  }
}
</script>

<style scoped lang="scss">
.assessment-detail {
  height: 100%;
  background-color: #f2f4f8;
}

.page {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.sticky-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(242, 244, 248, 0.95);
  backdrop-filter: blur(10px);
  padding: 16px 20px 12px;
  border-bottom: 1px solid rgba(0,0,0,0.05);
  z-index: 100;

  &.transparent {
    background: transparent;
    border-bottom: none;
  }
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.back-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border: none;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.back-btn:active {
  opacity: 0.8;
}

.header-placeholder {
  width: 40px;
}

.page-title {
  font-size: 18px;
  font-weight: 800;
  color: #2c3e50;
}

.page-subtitle {
  font-size: 13px;
  color: #7f8c8d;
}

.progress-wrapper {
  width: 100%;
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
  margin-top: 8px;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  transition: width 0.4s ease-out;
}

.scroll-content {
  flex: 1;
  overflow-y: auto;
  padding-top: 80px;
  padding: 80px 20px 20px;
  -webkit-overflow-scrolling: touch;
}

.intro-card {
  background: #fff;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  margin-bottom: 20px;
}

.intro-title {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
  font-size: 18px;
}

.intro-p {
  color: #7f8c8d;
  font-size: 14px;
  line-height: 1.8;
  margin-bottom: 8px;
}

.practice-box {
  border-top: 1px dashed #ddd;
  margin-top: 20px;
  padding-top: 20px;
}

.practice-badge {
  background: #fff3cd;
  color: #856404;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 4px;
  margin-bottom: 10px;
  display: inline-block;
}

.q-title {
  font-size: 15px;
  font-weight: 600;
  color: #2c3e50;
  line-height: 1.5;
  margin-bottom: 15px;
}

.q-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.q-opt-btn {
  flex: 1;
  padding: 12px;
  border: 2px solid #e1e8ed;
  border-radius: 10px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #7f8c8d;
  cursor: pointer;
  transition: all 0.2s;

  &.selected {
    border-color: #4facfe;
    color: #4facfe;
    background: rgba(79, 172, 254, 0.05);
  }
}

.questions-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.question-card {
  background: #fff;
  border-radius: 16px;
  padding: 18px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0,0,0,0.03);
  border: 1px solid rgba(0,0,0,0.02);

  .q-title, .q-options {
    position: relative;
    z-index: 2;
  }
}

.mask-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.question-card.unlocked .mask-layer {
  transform: translateY(-100%);
}

.bottom-bar {
  background: #fff;
  border-top: 1px solid #eee;
  padding: 12px 20px calc(12px + env(safe-area-inset-bottom));
  display: flex;
  gap: 15px;

  .btn-primary {
    flex: 1;
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%) !important;
    border-radius: 12px;
    font-weight: 600;
    text-transform: none;
  }

  .btn-secondary {
    flex: 1;
    border-radius: 12px;
    font-weight: 600;
    text-transform: none;
  }
}

.modal-card {
  padding: 24px;
  text-align: center;
  border-radius: 20px !important;

  &.success {
    .modal-icon {
      background: linear-gradient(135deg, #34C759, #30D158);
      -webkit-background-clip: text;
      background-clip: text;
    }
  }
}

.modal-icon {
  font-size: 40px;
  margin-bottom: 15px;
}

.modal-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 10px;
}

.modal-msg {
  font-size: 14px;
  color: #666;
  margin-bottom: 25px;
  line-height: 1.5;
}
</style>

<template>
  <div class="search-page">
    <!-- 搜索栏 -->
    <div class="search-header">
      <div class="back-btn" @click="router.back()">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m15 18-6-6 6-6"/>
        </svg>
      </div>
      <!-- 最近看过我的页面 -->
      <div v-if="isRecentViewers" class="page-title">
        最近看过我的
      </div>
      <!-- 搜索页面 -->
      <div v-else class="search-input-box">
        <input 
          type="text" 
          placeholder="搜索用户标签或兴趣爱好" 
          v-model="searchQuery"
        />
        <div v-if="searchQuery" class="clear-icon" @click="searchQuery = ''">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </div>
      </div>
      <div v-if="!isRecentViewers" class="search-text-btn" @click="handleSearch">
        搜索
      </div>
    </div>

    <!-- 最近看过我的内容 -->
    <div v-if="isRecentViewers" class="recent-viewers-content">
      <div class="viewers-list">
        <div 
          v-for="viewer in recentViewers" 
          :key="viewer.id" 
          class="viewer-card"
        >
          <div class="viewer-avatar-wrapper">
            <img :src="viewer.avatar" class="viewer-avatar blurred-avatar" />
            <span v-if="viewer.isNew" class="new-badge">NEW!</span>
          </div>
          <div class="viewer-info">
            <div class="viewer-online">{{ viewer.onlineTime }}在线</div>
            <div class="viewer-visit">
              访问了你<span class="visit-count">{{ viewer.visitCount }}</span>次
            </div>
          </div>
          <button class="unlock-btn" @click="unlockUser(viewer.id)">
            解锁 >
          </button>
        </div>
      </div>
    </div>

    <!-- 筛选栏（搜索页面） -->
    <div v-else class="filter-bar">
      <div class="filter-item" @click="openCityModal">
        <span>{{ selectedCity }}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
      <div class="filter-item" @click="openAgeModal">
        <span>年龄 {{ ageRange[0] }}-{{ ageRange[1] }}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
      <div class="filter-item" @click="openHeightModal">
        <span>身高 {{ heightRange[0] }}-{{ heightRange[1] }}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </div>

    <!-- 搜索结果 -->
    <div v-if="!isRecentViewers" class="search-results">
      <div class="results-title">
        <span class="title-highlight">精准匹配</span>
        <span class="title-sub">TOP20</span>
      </div>
      
      <!-- 用户列表 -->
      <div class="user-list">
        <div 
          v-for="user in searchResults" 
          :key="user.id" 
          class="user-card"
        >
          <div class="card-content">
            <div class="user-avatar">
              <img :src="user.avatar" :alt="user.nickname" class="blurred-avatar" />
            </div>
            <div class="user-info">
              <div class="info-row">
                <span class="user-meta">{{ user.city }} · {{ user.age }}岁 · {{ user.degree }}</span>
              </div>
              <div class="info-row">
                <span class="user-school">{{ user.school }} · {{ user.houseStatus }}</span>
              </div>
              <div class="info-row">
                <span class="user-active">刚刚活跃</span>
              </div>
              <div class="user-tag">
                <span class="tag">{{ user.tags[0] }}</span>
              </div>
            </div>
          </div>
          <div class="card-footer">
            <span class="user-desc">{{ user.description }}</span>
            <span class="unlock-btn" @click="unlockUser(user.id)">
              解锁ta >
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- 年龄选择弹窗 -->
    <div v-if="showAgeModal" class="modal-overlay" @click="closeAgeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <span class="modal-cancel" @click="closeAgeModal">取消</span>
          <span class="modal-title">选择年龄</span>
          <span class="modal-confirm" @click="confirmAge">确定</span>
        </div>
        <div class="modal-body">
          <div class="range-display">
            <span class="range-label">年龄</span>
            <span class="range-value">{{ tempAgeRange[0] }} - {{ tempAgeRange[1] }}</span>
          </div>
          <div class="range-slider">
            <div class="slider-track">
              <div class="slider-fill" :style="ageFillStyle"></div>
            </div>
            <div class="slider-thumb left" :style="{ left: ageLeftThumb + '%' }" @touchstart="startDragAge($event, 'min')" @mousedown="startDragAge($event, 'min')"></div>
            <div class="slider-thumb right" :style="{ left: ageRightThumb + '%' }" @touchstart="startDragAge($event, 'max')" @mousedown="startDragAge($event, 'max')"></div>
          </div>
          <div class="range-tips">
            <span>18</span>
            <span>60</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 身高选择弹窗 -->
    <div v-if="showHeightModal" class="modal-overlay" @click="closeHeightModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <span class="modal-cancel" @click="closeHeightModal">取消</span>
          <span class="modal-title">选择身高</span>
          <span class="modal-confirm" @click="confirmHeight">确定</span>
        </div>
        <div class="modal-body">
          <div class="range-display">
            <span class="range-label">身高</span>
            <span class="range-value">{{ tempHeightRange[0] }} - {{ tempHeightRange[1] }}</span>
          </div>
          <div class="range-slider">
            <div class="slider-track">
              <div class="slider-fill" :style="heightFillStyle"></div>
            </div>
            <div class="slider-thumb left" :style="{ left: heightLeftThumb + '%' }" @touchstart="startDragHeight($event, 'min')" @mousedown="startDragHeight($event, 'min')"></div>
            <div class="slider-thumb right" :style="{ left: heightRightThumb + '%' }" @touchstart="startDragHeight($event, 'max')" @mousedown="startDragHeight($event, 'max')"></div>
          </div>
          <div class="range-tips">
            <span>140cm</span>
            <span>220cm</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 城市选择弹窗 -->
    <CitySelector
      v-model="showCityModal"
      :default-province="selectedProvince"
      :default-city="selectedCity"
      @confirm="onCityConfirm"
    />

    <!-- 充值弹窗 -->
    <div v-if="showRechargeModal" class="modal-overlay recharge-overlay" @click="closeRechargeModal">
      <div class="recharge-modal-content" @click.stop>
        <!-- 关闭按钮 -->
        <button class="recharge-close-btn" @click="closeRechargeModal">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <!-- 标题 -->
        <div class="recharge-modal-header">
          <h3 class="recharge-modal-title">充值家园币</h3>
          <svg class="recharge-help-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>

        <!-- 消费信息 -->
        <div class="recharge-cost-info">
          <div class="recharge-cost-item">
            <span class="recharge-cost-label">本次消耗</span>
            <span class="recharge-cost-value">200</span>
            <span class="recharge-coin-icon">🪙</span>
          </div>
          <div class="recharge-balance-item">
            <span class="recharge-balance-label">余额</span>
            <span class="recharge-balance-value">4</span>
            <span class="recharge-coin-icon">🪙</span>
          </div>
        </div>

        <!-- 目标用户信息 -->
        <div class="recharge-target-user-card">
          <div class="recharge-target-avatar">
            <img :src="selectedUser?.avatar" class="recharge-avatar-img" />
            <div class="recharge-blur-mask"></div>
          </div>
          <div class="recharge-target-info">
            <div class="recharge-target-tags">{{ selectedUser?.tags?.[0] || '独生子女' }}</div>
            <div class="recharge-target-desc">立即解锁理想型，高效遇见对的人</div>
          </div>
        </div>

        <!-- 充值套餐 -->
        <div class="recharge-plans">
          <div 
            v-for="pkg in rechargePackages" 
            :key="pkg.id"
            class="recharge-plan-card"
            :class="{ 
              'recharge-plan-active': selectedPackage === pkg.id,
              'recharge-plan-hot': pkg.hot
            }"
            @click="selectedPackage = pkg.id"
          >
            <div v-if="pkg.tag" class="recharge-plan-badge" :class="pkg.hot ? 'badge-hot' : (pkg.new ? 'badge-new' : 'badge-default')">{{ pkg.tag }}</div>
            <div class="recharge-plan-amount">
              <span class="recharge-coin-icon-small">🪙</span>
              <span class="recharge-amount-num">{{ pkg.coins }}</span>
            </div>
            <div v-if="pkg.gift" class="recharge-plan-gift">{{ pkg.gift }}</div>
            <div v-if="pkg.discount" class="recharge-plan-discount">{{ pkg.discount }}</div>
            <div class="recharge-plan-price">¥{{ pkg.price }}</div>
          </div>
        </div>

        <!-- 立即充值按钮 -->
        <button class="recharge-submit-btn" @click="handleRecharge">
          立即充值
        </button>

        <!-- 服务协议 -->
        <div class="recharge-agreement" @click="agreeTerms = !agreeTerms">
          <div class="recharge-checkbox" :class="{ 'recharge-checkbox-checked': agreeTerms }">
            <svg v-if="agreeTerms" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <span class="recharge-agreement-text">同意《成家币充值服务协议》</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from '@/utils/toast'
import CitySelector from '@/components/CitySelector.vue'

const router = useRouter()
const route = useRoute()
const { showToast } = useToast()

// 获取子菜单类型
const subMenu = computed(() => route.query.subMenu as string || '')
const isRecentViewers = computed(() => subMenu.value === 'recentViewers')

// 搜索相关
const searchQuery = ref('')

// 页面加载时读取URL参数中的keyword
onMounted(() => {
  const keywordParam = route.query.keyword as string
  if (keywordParam) {
    searchQuery.value = keywordParam
  }
})

// 筛选状态
const selectedCity = ref('上海')
const selectedProvince = ref('上海')
const ageRange = ref([26, 35])
const heightRange = ref([170, 180])

// 弹窗显示状态
const showAgeModal = ref(false)
const showHeightModal = ref(false)
const showCityModal = ref(false)
const showRechargeModal = ref(false)

// 充值相关
const selectedUser = ref<any>(null)
const selectedPackage = ref(3)
const agreeTerms = ref(false)

// 充值套餐
const rechargePackages = [
  { id: 1, coins: 500, price: 52, tag: '低价特惠', hot: false, new: false },
  { id: 2, coins: 1000, price: 99, tag: '尝新首选', gift: '=5个理想型', hot: false, new: true },
  { id: 3, coins: 3000, price: 268, tag: '最多人选', discount: '8.9折', hot: true, new: false }
]

// 临时值
const tempAgeRange = ref([26, 35])
const tempHeightRange = ref([170, 180])

// 年龄滑块计算
const ageMin = 18
const ageMax = 60
const ageLeftThumb = computed(() => ((tempAgeRange.value[0] - ageMin) / (ageMax - ageMin)) * 100)
const ageRightThumb = computed(() => ((tempAgeRange.value[1] - ageMin) / (ageMax - ageMin)) * 100)
const ageFillStyle = computed(() => ({
  left: ageLeftThumb.value + '%',
  width: (ageRightThumb.value - ageLeftThumb.value) + '%'
}))

// 身高滑块计算
const heightMin = 140
const heightMax = 220
const heightLeftThumb = computed(() => ((tempHeightRange.value[0] - heightMin) / (heightMax - heightMin)) * 100)
const heightRightThumb = computed(() => ((tempHeightRange.value[1] - heightMin) / (heightMax - heightMin)) * 100)
const heightFillStyle = computed(() => ({
  left: heightLeftThumb.value + '%',
  width: (heightRightThumb.value - heightLeftThumb.value) + '%'
}))

// 打开弹窗
const openAgeModal = () => {
  tempAgeRange.value = [...ageRange.value]
  showAgeModal.value = true
}

const openHeightModal = () => {
  tempHeightRange.value = [...heightRange.value]
  showHeightModal.value = true
}

const openCityModal = () => {
  showCityModal.value = true
}

// 城市选择确认
const onCityConfirm = (data: { province: string; city: string }) => {
  selectedProvince.value = data.province
  selectedCity.value = data.city
}

// 关闭弹窗
const closeAgeModal = () => {
  showAgeModal.value = false
}

const closeHeightModal = () => {
  showHeightModal.value = false
}

// 确认选择
const confirmAge = () => {
  ageRange.value = [...tempAgeRange.value]
  closeAgeModal()
}

const confirmHeight = () => {
  heightRange.value = [...tempHeightRange.value]
  closeHeightModal()
}

// 拖拽处理 - 年龄
const startDragAge = (e: MouseEvent | TouchEvent, type: 'min' | 'max') => {
  e.preventDefault()
  const isTouch = e.type === 'touchstart'
  const slider = (e.currentTarget as HTMLElement).parentElement as HTMLElement
  const track = slider.querySelector('.slider-track') as HTMLElement
  
  const handleMove = (moveEvent: MouseEvent | TouchEvent) => {
    const clientX = isTouch 
      ? (moveEvent as TouchEvent).touches[0].clientX 
      : (moveEvent as MouseEvent).clientX
    const rect = track.getBoundingClientRect()
    const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const value = Math.round(ageMin + percent * (ageMax - ageMin))
    
    if (type === 'min') {
      tempAgeRange.value[0] = Math.min(value, tempAgeRange.value[1] - 1)
    } else {
      tempAgeRange.value[1] = Math.max(value, tempAgeRange.value[0] + 1)
    }
  }
  
  const handleEnd = () => {
    document.removeEventListener(isTouch ? 'touchmove' : 'mousemove', handleMove)
    document.removeEventListener(isTouch ? 'touchend' : 'mouseup', handleEnd)
  }
  
  document.addEventListener(isTouch ? 'touchmove' : 'mousemove', handleMove)
  document.addEventListener(isTouch ? 'touchend' : 'mouseup', handleEnd)
}

// 拖拽处理 - 身高
const startDragHeight = (e: MouseEvent | TouchEvent, type: 'min' | 'max') => {
  e.preventDefault()
  const isTouch = e.type === 'touchstart'
  const slider = (e.currentTarget as HTMLElement).parentElement as HTMLElement
  const track = slider.querySelector('.slider-track') as HTMLElement
  
  const handleMove = (moveEvent: MouseEvent | TouchEvent) => {
    const clientX = isTouch 
      ? (moveEvent as TouchEvent).touches[0].clientX 
      : (moveEvent as MouseEvent).clientX
    const rect = track.getBoundingClientRect()
    const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const value = Math.round(heightMin + percent * (heightMax - heightMin))
    
    if (type === 'min') {
      tempHeightRange.value[0] = Math.min(value, tempHeightRange.value[1] - 1)
    } else {
      tempHeightRange.value[1] = Math.max(value, tempHeightRange.value[0] + 1)
    }
  }
  
  const handleEnd = () => {
    document.removeEventListener(isTouch ? 'touchmove' : 'mousemove', handleMove)
    document.removeEventListener(isTouch ? 'touchend' : 'mouseup', handleEnd)
  }
  
  document.addEventListener(isTouch ? 'touchmove' : 'mousemove', handleMove)
  document.addEventListener(isTouch ? 'touchend' : 'mouseup', handleEnd)
}

// 最近看过我的用户数据
const recentViewers = ref([
  {
    id: 2001,
    nickname: '小美',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    isNew: true,
    onlineTime: '4分钟前',
    visitCount: 2
  },
  {
    id: 2002,
    nickname: '阳光女孩',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
    isNew: false,
    onlineTime: '2小时前',
    visitCount: 5
  },
  {
    id: 2003,
    nickname: '温柔妹',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
    isNew: true,
    onlineTime: '刚刚',
    visitCount: 1
  }
])

// 模拟女性用户数据
const mockUsers = [
  {
    id: 1001,
    nickname: '樱花小丸子',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    age: 30,
    city: '上海',
    school: '中国人民大学',
    degree: '硕士',
    tags: ['独生子女'],
    description: '能懂你，很贴心',
    houseStatus: '已购房',
    isOnline: true
  },
  {
    id: 1002,
    nickname: '阳光女孩',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
    age: 27,
    city: '上海',
    school: '香港大学',
    degree: '硕士',
    tags: ['独生子女'],
    description: '能懂你，很贴心',
    houseStatus: '已购房',
    isOnline: true
  },
  {
    id: 1003,
    nickname: '知性女士',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
    age: 27,
    city: '上海',
    school: '天津大学',
    degree: '博士',
    tags: ['独生子女'],
    description: '你喜欢的样子，她都有',
    houseStatus: '兴趣相投',
    isOnline: true
  },
  {
    id: 1004,
    nickname: '温柔如水',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    age: 32,
    city: '上海',
    school: '复旦大学',
    degree: '硕士',
    tags: ['独生子女'],
    description: '性格开朗，热爱生活',
    houseStatus: '已购车',
    isOnline: false
  },
  {
    id: 1005,
    nickname: '快乐天使',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    age: 29,
    city: '上海',
    school: '上海交通大学',
    degree: '硕士',
    tags: ['独生子女'],
    description: '真诚善良，积极向上',
    houseStatus: '已购房',
    isOnline: true
  },
  {
    id: 1006,
    nickname: '优雅小姐',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face',
    age: 28,
    city: '上海',
    school: '华东师范大学',
    degree: '硕士',
    tags: ['独生子女'],
    description: '温柔体贴，善解人意',
    houseStatus: '已购房',
    isOnline: true
  }
]

// 搜索结果
const searchResults = computed(() => {
  if (!searchQuery.value.trim()) return mockUsers
  
  const query = searchQuery.value.toLowerCase()
  return mockUsers.filter(user => {
    return user.tags.some(tag => tag.toLowerCase().includes(query))
  })
})

// 处理搜索
const handleSearch = () => {
  if (!searchQuery.value.trim()) {
    showToast('请输入搜索关键词')
    return
  }
}

// 解锁用户
const unlockUser = (userId: number) => {
  const user = mockUsers.find(u => u.id === userId)
  if (user) {
    selectedUser.value = user
    selectedPackage.value = 3
    agreeTerms.value = false
    showRechargeModal.value = true
  }
}

// 关闭充值弹窗
const closeRechargeModal = () => {
  showRechargeModal.value = false
  selectedUser.value = null
}

// 处理充值
const handleRecharge = () => {
  if (!agreeTerms.value) {
    showToast('请先同意服务协议')
    return
  }
  const pkg = rechargePackages.find(p => p.id === selectedPackage.value)
  if (pkg) {
    showToast(`成功充值 ${pkg.coins} 成家币`)
    closeRechargeModal()
  }
}
</script>

<style scoped>
.search-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fff8f5 0%, #fff0eb 100%);
}

/* 搜索栏 */
.search-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #fff;
  gap: 12px;
}

.back-btn {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #333;
  flex-shrink: 0;
}

.search-input-box {
  flex: 1;
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 20px;
  padding: 8px 12px;
  gap: 8px;
}

.search-input-box input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 14px;
  color: #333;
}

.search-input-box input::placeholder {
  color: #999;
}

.clear-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #999;
}

.search-text-btn {
  font-size: 15px;
  color: #333;
  font-weight: 500;
  cursor: pointer;
  flex-shrink: 0;
}

.page-title {
  flex: 1;
  font-size: 17px;
  font-weight: 600;
  color: #333;
  text-align: center;
  margin-right: 40px;
}

/* 最近看过我的内容 */
.recent-viewers-content {
  padding: 16px;
}

.viewers-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.viewer-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 12px;
  padding: 12px 16px;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.viewer-avatar-wrapper {
  position: relative;
  flex-shrink: 0;
}

.viewer-avatar {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  object-fit: cover;
}

.new-badge {
  position: absolute;
  top: -6px;
  left: -6px;
  background: linear-gradient(135deg, #ff6b6b, #ff4757);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 6px;
}

.viewer-info {
  flex: 1;
  min-width: 0;
}

.viewer-online {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-bottom: 4px;
}

.viewer-visit {
  font-size: 13px;
}

.visit-count {
  color: #07c160;
  font-weight: 600;
}

.unlock-btn {
  padding: 6px 12px;
  background: #f5f5f5;
  border: none;
  border-radius: 16px;
  font-size: 13px;
  color: #333;
  cursor: pointer;
}

/* 筛选栏 */
.filter-bar {
  display: flex;
  gap: 12px;
  padding: 12px 16px;
  background: #fff;
  overflow-x: auto;
}

.filter-bar::-webkit-scrollbar {
  display: none;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 16px;
  font-size: 13px;
  color: #333;
  cursor: pointer;
  white-space: nowrap;
}

/* 搜索结果 */
.search-results {
  padding: 16px;
}

.results-title {
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-highlight {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.title-sub {
  font-size: 14px;
  color: #999;
}

/* 用户列表 */
.user-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-card {
  background: linear-gradient(135deg, #ffeee8 0%, #ffe8e0 100%);
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-content {
  display: flex;
  gap: 12px;
}

.user-avatar {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.blurred-avatar {
  filter: blur(6px);
  -webkit-filter: blur(6px);
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-row {
  line-height: 1.4;
}

.user-meta {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.user-school {
  font-size: 13px;
  color: #666;
}

.user-active {
  font-size: 12px;
  color: #999;
}

.user-tag {
  margin-top: 4px;
}

.tag {
  display: inline-block;
  padding: 4px 12px;
  background: #fff;
  border-radius: 12px;
  font-size: 12px;
  color: #333;
  border: 1px solid #f0d5c8;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-desc {
  font-size: 13px;
  color: #999;
}

.unlock-btn {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  cursor: pointer;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: #fff;
  width: 100%;
  max-width: 430px;
  border-radius: 20px 20px 0 0;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-cancel {
  font-size: 15px;
  color: #999;
  cursor: pointer;
}

.modal-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.modal-confirm {
  font-size: 15px;
  color: #4CAF50;
  cursor: pointer;
  font-weight: 500;
}

.modal-body {
  padding: 24px 20px 40px;
}

.range-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.range-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.range-value {
  font-size: 16px;
  color: #333;
}

.range-slider {
  position: relative;
  height: 40px;
  margin: 0 10px;
}

.slider-track {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  transform: translateY(-50%);
}

.slider-fill {
  position: absolute;
  top: 0;
  height: 100%;
  background: #4CAF50;
  border-radius: 2px;
}

.slider-thumb {
  position: absolute;
  top: 50%;
  width: 24px;
  height: 24px;
  background: #fff;
  border: 2px solid #4CAF50;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  z-index: 2;
}

.range-tips {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  padding: 0 10px;
  font-size: 12px;
  color: #999;
}

/* 充值弹窗样式 */
.recharge-overlay {
  align-items: flex-end;
  background: rgba(0, 0, 0, 0.6);
}

.recharge-modal-content {
  background: #fff;
  width: 100%;
  max-width: 430px;
  border-radius: 20px 20px 0 0;
  padding: 20px;
  padding-bottom: 30px;
  animation: slideUp 0.3s ease;
  position: relative;
}

.recharge-close-btn {
  position: absolute;
  top: 16px;
  left: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #666;
  z-index: 10;
}

.recharge-modal-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-bottom: 20px;
  padding-top: 8px;
}

.recharge-modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.recharge-help-icon {
  color: #999;
  cursor: pointer;
}

/* 消费信息 */
.recharge-cost-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}

.recharge-cost-item,
.recharge-balance-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.recharge-cost-label,
.recharge-balance-label {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.recharge-cost-value {
  font-size: 20px;
  font-weight: 600;
  color: #ff9500;
}

.recharge-balance-value {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.recharge-coin-icon {
  font-size: 16px;
}

/* 目标用户信息 */
.recharge-target-user-card {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 12px;
  margin-bottom: 20px;
}

.recharge-target-avatar {
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.recharge-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(4px);
}

.recharge-blur-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  backdrop-filter: blur(2px);
  background: rgba(255, 255, 255, 0.1);
}

.recharge-target-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.recharge-target-tags {
  font-size: 15px;
  color: #333;
  font-weight: 600;
  margin-bottom: 4px;
}

.recharge-target-desc {
  font-size: 13px;
  color: #999;
}

/* 充值套餐 */
.recharge-plans {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  overflow-x: auto;
}

.recharge-plans::-webkit-scrollbar {
  display: none;
}

.recharge-plan-card {
  flex: 1;
  min-width: 100px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 12px 8px;
  text-align: center;
  position: relative;
  background: #fff;
  cursor: pointer;
  transition: all 0.2s;
}

.recharge-plan-active {
  border-color: #ff6b35;
  background: #fff5f2;
}

.recharge-plan-hot {
  border-color: #ff6b35;
  background: #fff8f6;
}

.recharge-plan-badge {
  position: absolute;
  top: -1px;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 10px;
  font-size: 11px;
  border-radius: 0 0 8px 8px;
  white-space: nowrap;
}

.badge-default {
  background: #e8f5e9;
  color: #4caf50;
}

.badge-new {
  background: #fff3e0;
  color: #ff9800;
}

.badge-hot {
  background: #ff5722;
  color: #fff;
}

.recharge-plan-amount {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  margin-top: 16px;
  margin-bottom: 4px;
}

.recharge-coin-icon-small {
  font-size: 14px;
}

.recharge-amount-num {
  font-size: 22px;
  font-weight: 700;
  color: #333;
}

.recharge-plan-gift {
  font-size: 12px;
  color: #ff5722;
  margin-bottom: 4px;
  font-weight: 500;
}

.recharge-plan-discount {
  font-size: 13px;
  color: #ff5722;
  font-weight: 500;
  margin-bottom: 4px;
}

.recharge-plan-price {
  font-size: 14px;
  color: #666;
}

/* 立即充值按钮 */
.recharge-submit-btn {
  width: 100%;
  padding: 16px;
  background: #1a1a2e;
  color: #fff;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 16px;
  transition: opacity 0.2s;
}

.recharge-submit-btn:active {
  opacity: 0.9;
}

/* 服务协议 */
.recharge-agreement {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
}

.recharge-checkbox {
  width: 16px;
  height: 16px;
  border: 2px solid #ddd;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  flex-shrink: 0;
}

.recharge-checkbox-checked {
  background: #4CAF50;
  border-color: #4CAF50;
  color: #fff;
}

.recharge-agreement-text {
  font-size: 13px;
  color: #999;
}
</style>

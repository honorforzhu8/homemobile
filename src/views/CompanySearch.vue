<template>
  <div class="company-search-view">
    <!-- 顶部导航 -->
    <div class="nav-header">
      <v-btn icon="mdi-arrow-left" variant="text" @click="goBack" />
      <div class="step-indicators">
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot active"></span>
      </div>
      <v-btn variant="text" class="skip-btn" @click="skip">跳过</v-btn>
    </div>

    <!-- 标题 -->
    <h1 class="page-title">你的公司是？</h1>

    <!-- 搜索框 -->
    <div class="search-container">
      <div class="search-box">
        <input
          v-model="searchText"
          type="text"
          placeholder="搜索我的公司"
          class="search-input"
          @input="onSearch"
        >
        <v-btn
          :color="searchText ? 'grey-darken-1' : 'grey-lighten-1'"
          variant="flat"
          rounded="pill"
          size="small"
          class="search-btn"
          :disabled="!searchText"
          @click="doSearch"
        >
          搜索
        </v-btn>
      </div>
    </div>

    <!-- 搜索结果 -->
    <div v-if="hasSearched" class="search-results">
      <div v-if="filteredCompanies.length > 0" class="result-list">
        <div
          v-for="(item, index) in filteredCompanies"
          :key="index"
          :class="['result-item', { active: selected?.name === item.name }]"
          @click="selectCompany(item)"
        >
          <div class="company-name">{{ item.name }}</div>
          <div class="company-address">{{ item.address }}</div>
        </div>
      </div>
      <div v-else class="empty-result">
        <v-icon size="48" color="grey-lighten-1">mdi-office-building-outline</v-icon>
        <p class="text-grey mt-2">未找到相关公司</p>
        <p class="text-caption text-grey">请尝试其他关键词</p>
      </div>
    </div>

    <!-- 热门推荐 -->
    <div v-else class="hot-section">
      <div class="section-title">热门公司</div>
      <div class="hot-list">
        <div
          v-for="(item, index) in hotCompanies"
          :key="index"
          :class="['hot-item', { active: selected?.name === item.name }]"
          @click="selectCompany(item)"
        >
          <div class="company-name">{{ item.name }}</div>
          <div class="company-address">{{ item.address }}</div>
        </div>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-button">
      <v-btn
        :color="selected ? 'success' : 'grey-lighten-2'"
        rounded="pill"
        size="large"
        block
        :disabled="!selected"
        @click="confirm"
      >
        完成
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const searchText = ref('')
const hasSearched = ref(false)
const selected = ref<{ name: string; address: string } | null>(null)

// 公司数据库
const companies = [
  { name: '腾讯', address: '深圳市南山区科技园' },
  { name: '阿里巴巴', address: '杭州市余杭区文一西路' },
  { name: '字节跳动', address: '北京市海淀区中关村' },
  { name: '美团', address: '北京市朝阳区望京东路' },
  { name: '京东', address: '北京市亦庄经济开发区' },
  { name: '百度', address: '北京市海淀区上地' },
  { name: '华为', address: '深圳市龙岗区坂田' },
  { name: '小米', address: '北京市海淀区上地' },
  { name: '网易', address: '杭州市滨江区长河街道' },
  { name: '拼多多', address: '上海市长宁区娄山关路' },
  { name: '滴滴出行', address: '北京市海淀区东北旺路' },
  { name: '快手', address: '北京市海淀区上地' },
  { name: '哔哩哔哩', address: '上海市杨浦区政立路' },
  { name: '携程', address: '上海市长宁区金钟路' },
  { name: '小红书', address: '上海市黄浦区马当路' },
  { name: '知乎', address: '北京市海淀区学院路' },
  { name: '蚂蚁集团', address: '杭州市西湖区西溪路' },
  { name: '网易游戏', address: '广州市天河区科韵路' },
  { name: 'OPPO', address: '东莞市长安镇' },
  { name: 'vivo', address: '东莞市长安镇' },
  { name: '蔚来汽车', address: '上海市嘉定区安亭镇' },
  { name: '理想汽车', address: '北京市顺义区高丽营镇' },
  { name: '小鹏汽车', address: '广州市天河区岑村' },
  { name: '大疆创新', address: '深圳市南山区西丽' },
  { name: '商汤科技', address: '上海市徐汇区虹梅路' },
  { name: '科大讯飞', address: '合肥市蜀山区望江西路' },
  { name: '平安科技', address: '深圳市福田区益田路' },
  { name: '招商银行', address: '深圳市福田区深南大道' },
  { name: '中金公司', address: '北京市朝阳区建国门外大街' },
  { name: '中信证券', address: '深圳市福田区中心三路' },
]

// 热门公司
const hotCompanies = companies.slice(0, 8)

const filteredCompanies = computed(() => {
  if (!searchText.value) return []
  return companies.filter(company =>
    company.name.toLowerCase().includes(searchText.value.toLowerCase()) ||
    company.address.toLowerCase().includes(searchText.value.toLowerCase())
  )
})

const onSearch = () => {
  hasSearched.value = false
  selected.value = null
}

const doSearch = () => {
  hasSearched.value = true
}

const selectCompany = (item: { name: string; address: string }) => {
  selected.value = item
}

const confirm = () => {
  if (selected.value) {
    sessionStorage.setItem('selectedCompany', selected.value.name)
    router.back()
  }
}

const skip = () => {
  router.back()
}

const goBack = () => {
  router.back()
}
</script>

<style scoped lang="scss">
.company-search-view {
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
}

.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px 0;

  .skip-btn {
    font-size: 14px;
    color: #666;
  }
}

.step-indicators {
  display: flex;
  gap: 8px;

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #e0e0e0;

    &.active {
      background: #4caf50;
    }
  }
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #191919;
  margin: 32px 24px 24px;
}

.search-container {
  padding: 0 24px 16px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px;
  background: #f5f5f5;
  border-radius: 24px;

  .search-input {
    flex: 1;
    padding: 12px 16px;
    border: none;
    background: transparent;
    font-size: 15px;
    outline: none;

    &::placeholder {
      color: #999;
    }
  }

  .search-btn {
    min-width: 64px;
    height: 36px;
  }
}

.search-results {
  flex: 1;
  padding: 0 24px;
  overflow-y: auto;
}

.result-list {
  .result-item {
    padding: 16px;
    border-radius: 12px;
    margin-bottom: 8px;
    background: #f8f8f8;
    cursor: pointer;
    transition: all 0.2s;

    &:active {
      background: #e8f5e9;
    }

    &.active {
      background: #e8f5e9;
      border: 1px solid #4caf50;
    }

    .company-name {
      font-size: 16px;
      font-weight: 500;
      color: #191919;
      margin-bottom: 4px;
    }

    .company-address {
      font-size: 13px;
      color: #999;
    }
  }
}

.empty-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.hot-section {
  flex: 1;
  padding: 0 24px;
  overflow-y: auto;

  .section-title {
    font-size: 14px;
    color: #999;
    margin-bottom: 12px;
  }

  .hot-list {
    .hot-item {
      padding: 16px;
      border-radius: 12px;
      margin-bottom: 8px;
      background: #f8f8f8;
      cursor: pointer;
      transition: all 0.2s;

      &:active {
        background: #e8f5e9;
      }

      &.active {
        background: #e8f5e9;
        border: 1px solid #4caf50;
      }

      .company-name {
        font-size: 16px;
        font-weight: 500;
        color: #191919;
        margin-bottom: 4px;
      }

      .company-address {
        font-size: 13px;
        color: #999;
      }
    }
  }
}

.bottom-button {
  padding: 16px 24px 32px;

  .v-btn {
    height: 48px;
    font-size: 16px;
  }
}
</style>

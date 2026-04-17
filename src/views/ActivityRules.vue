<template>
  <div class="activity-rules-page">
    <!-- 顶部导航栏 -->
    <div class="nav-header">
      <button class="back-btn" @click="goBack">
        <v-icon size="24" color="#333">mdi-chevron-left</v-icon>
      </button>
      <span class="page-title">活动规则</span>
      <div class="placeholder"></div>
    </div>

    <!-- 内容区域 -->
    <div class="content-area">
      <!-- 奖励规则说明 -->
      <section class="rules-section">
        <div class="section-title">
          <span class="title-dot"></span>
          <span class="title-text">奖励规则说明</span>
        </div>

        <div class="rule-item">
          <div class="rule-number">1.</div>
          <div class="rule-content">
            <p>每成功邀请一位新用户完成注册并通过资料审核可获得永久成家币奖励。奖励由两部分组成：资料通过奖励和认证成功奖励</p>
            
            <ul class="sub-list">
              <li>
                <span class="dot">•</span>
                <span>资料通过奖励：您邀请的好友通过资料审核后，可获得10成家币。</span>
              </li>
              <li>
                <span class="dot">•</span>
                <span>认证通过奖励：您邀请的好友通过认证后，可获得剩余的成家币。</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="rule-item">
          <div class="rule-number">2.</div>
          <div class="rule-content">
            <p>邀请越多，奖励越多。我们会根据您累计邀请成功的人数发放对应的奖励，具体规则如下。</p>
            
            <ul class="sub-list">
              <li>
                <span class="dot">•</span>
                <span>成功邀请0～2人：105币/人</span>
              </li>
              <li>
                <span class="dot">•</span>
                <span>成功邀请3～8人：145币/人</span>
              </li>
              <li>
                <span class="dot">•</span>
                <span>成功邀请9～20人：190币/人</span>
              </li>
              <li>
                <span class="dot">•</span>
                <span>单日邀请获奖人次上限为5人次，当日更多邀请将不再计发奖励</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 更多 -->
      <section class="rules-section">
        <div class="section-title">
          <span class="title-dot"></span>
          <span class="title-text">更多</span>
        </div>

        <ul class="sub-list">
          <li>
            <span class="dot">•</span>
            <span>邀请的好友需要通过邀请链接注册，才可算作您的邀请。</span>
          </li>
          <li>
            <span class="dot">•</span>
            <span>邀请的好友需要是从未注册过的用户，已经注册过的用户不算作您邀请的好友。</span>
          </li>
        </ul>
      </section>

      <!-- 底部客服链接 -->
      <div class="footer-link">
        <span>· 如有疑问请</span>
        <a href="#" @click.prevent="contactService">联系客服</a>
        <span>·</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useToast } from '@/utils/toast'

const appStore = useAppStore()
const router = useRouter()
const { showToast } = useToast()

const goBack = () => {
  router.back()
}

const contactService = () => {
  // 联系客服功能
  showToast('客服功能即将上线')
}

onMounted(() => {
  appStore.setPageTitle('活动规则')
})
</script>

<script lang="ts">
export default {
  name: 'ActivityRulesView'
}
</script>

<style scoped lang="scss">
.activity-rules-page {
  min-height: 100vh;
  background-color: #fff;
}

/* 顶部导航栏 */
.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
}

.page-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.placeholder {
  width: 40px;
}

/* 内容区域 */
.content-area {
  padding: 20px 16px;
}

/* 规则区块 */
.rules-section {
  margin-bottom: 28px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.title-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #4caf50;
}

.title-text {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

/* 规则条目 */
.rule-item {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.rule-number {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  flex-shrink: 0;
}

.rule-content {
  flex: 1;

  p {
    font-size: 15px;
    color: #333;
    line-height: 1.7;
    margin: 0 0 12px 0;
  }
}

/* 子列表 */
.sub-list {
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    display: flex;
    gap: 8px;
    font-size: 15px;
    color: #333;
    line-height: 1.7;
    margin-bottom: 10px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .dot {
    color: #4caf50;
    font-weight: bold;
    flex-shrink: 0;
  }
}

/* 底部链接 */
.footer-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-top: 40px;
  font-size: 14px;
  color: #999;

  a {
    color: #4caf50;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>

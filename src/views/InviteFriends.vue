<template>
  <div class="invite-friends-view">
    <!-- 顶部导航 -->
    <div class="app-bar">
      <v-btn icon variant="text" @click="goBack">
        <v-icon>mdi-chevron-left</v-icon>
      </v-btn>
      <span class="app-bar-title">推荐给好友</span>
      <v-btn variant="text" class="rules-btn" size="small" @click="goToRules">
        活动规则
      </v-btn>
    </div>

    <!-- Banner 区域 -->
    <div class="banner-section">
      <div class="banner-content">
        <div class="banner-text">
          <div class="banner-title">邀好友</div>
          <div class="banner-subtitle">得成家币</div>
          <div class="banner-desc">邀请你身边的朋友来成家吧</div>
        </div>
        <div class="banner-image">
          <div class="gift-box">
            <v-icon size="48" color="#FFD700">mdi-gift</v-icon>
            <div class="coins">
              <span class="coin">🪙</span>
              <span class="coin">🪙</span>
              <span class="coin">🪙</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 成家币用途 -->
    <div class="usage-section">
      <div class="section-title">成家币能干嘛</div>
      <div class="usage-grid">
        <div class="usage-item">
          <div class="usage-icon orange">
            <v-icon color="white">mdi-send</v-icon>
          </div>
          <div class="usage-name">悄悄话</div>
          <div class="usage-desc">配对率大幅提升</div>
        </div>
        <div class="usage-item">
          <div class="usage-icon orange">
            <v-icon color="white">mdi-lock-open</v-icon>
          </div>
          <div class="usage-name">匿名解锁</div>
          <div class="usage-desc">解锁匿名动态身份</div>
        </div>
        <div class="usage-item">
          <div class="usage-icon orange">
            <v-icon color="white">mdi-lightning-bolt</v-icon>
          </div>
          <div class="usage-name">海量曝光</div>
          <div class="usage-desc">助获海量访客与喜欢</div>
        </div>
        <div class="usage-item">
          <div class="usage-icon orange">
            <v-icon color="white">mdi-star</v-icon>
          </div>
          <div class="usage-name">推荐嘉宾</div>
          <div class="usage-desc">获得更多机会</div>
        </div>
        <div class="usage-item">
          <div class="usage-icon orange">
            <v-icon color="white">mdi-account-card</v-icon>
          </div>
          <div class="usage-name">身份卡</div>
          <div class="usage-desc">解锁谁喜欢我、访客等</div>
        </div>
        <div class="usage-item placeholder"></div>
      </div>
    </div>

    <!-- 邀请进度 -->
    <div class="progress-section">
      <div class="section-title">邀请越多，奖励越多</div>
      <div class="invite-count">
        当前已邀请 <span class="highlight">{{ invitedCount }}人</span>
      </div>
      <div class="progress-bar">
        <div class="progress-track">
          <div
            class="progress-fill"
            :style="{ width: progressPercent + '%' }"
          ></div>
        </div>
        <div class="progress-steps">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="step"
            :class="{
              active: invitedCount >= step.count,
              current: invitedCount >= step.count && (index === steps.length - 1 || invitedCount < steps[index + 1].count)
            }"
          >
            <div class="step-dot"></div>
            <div class="step-count">{{ step.count }}人</div>
            <div class="step-reward">{{ step.reward }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 邀请奖励 -->
    <div class="rewards-section">
      <div class="section-title">邀请奖励</div>
      <div class="reward-list">
        <div v-for="(reward, index) in rewards" :key="index" class="reward-item">
          <div class="reward-icon">
            <v-icon color="#FF6B9D">mdi-trophy</v-icon>
          </div>
          <div class="reward-info">
            <div class="reward-title">{{ reward.title }}</div>
            <div class="reward-desc">{{ reward.desc }}</div>
          </div>
          <div class="reward-coins">+{{ reward.coins }}</div>
        </div>
      </div>
    </div>

    <!-- 底部分享按钮 -->
    <div class="bottom-action">
      <v-btn
        block
        color="#FF6B4A"
        height="48"
        rounded="lg"
        class="share-btn"
        @click="shareToWechat"
      >
        <v-icon start>mdi-wechat</v-icon>
        分享给微信好友或群聊({{ currentReward }}币/人)
      </v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

const router = useRouter()
const { showToast } = useToast()

// 已邀请人数
const invitedCount = ref(0)

// 进度阶梯
const steps = [
  { count: 0, reward: '105币/人' },
  { count: 2, reward: '145币/人' },
  { count: 8, reward: '190币/人' },
  { count: 20, reward: '暂未开放' },
]

// 计算当前进度百分比
const progressPercent = computed(() => {
  if (invitedCount.value >= 20) return 100
  if (invitedCount.value >= 8) return 75
  if (invitedCount.value >= 2) return 50
  return (invitedCount.value / 2) * 25
})

// 当前奖励
const currentReward = computed(() => {
  if (invitedCount.value >= 20) return '???'
  if (invitedCount.value >= 8) return '190'
  if (invitedCount.value >= 2) return '145'
  return '105'
})

// 奖励列表
const rewards = [
  { title: '首次邀请奖励', desc: '成功邀请1位好友', coins: 100 },
  { title: '累计邀请奖励', desc: '累计邀请3位好友', coins: 200 },
  { title: '超级邀请奖励', desc: '累计邀请10位好友', coins: 500 },
]

// 返回上一页
const goBack = () => {
  router.back()
}

// 跳转到活动规则页面
const goToRules = () => {
  router.push('/activity-rules')
}

// 分享到微信
const shareToWechat = () => {
  showToast('请使用微信分享功能')
}
</script>

<style scoped lang="scss">
.invite-friends-view {
  min-height: 100vh;
  background: linear-gradient(180deg, #FF8A65 0%, #FFCCBC 30%, #F5F5F5 50%);
  padding-bottom: 80px;
}

// 顶部导航
.app-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 4px;
  color: white;

  .app-bar-title {
    font-size: 18px;
    font-weight: 600;
  }

  .rules-btn {
    color: white;
    font-size: 14px;
  }
}

// Banner 区域
.banner-section {
  padding: 20px 16px;

  .banner-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .banner-text {
    color: white;

    .banner-title {
      font-size: 36px;
      font-weight: 800;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
    }

    .banner-subtitle {
      font-size: 36px;
      font-weight: 800;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
      margin-bottom: 8px;
    }

    .banner-desc {
      font-size: 14px;
      opacity: 0.9;
      background: rgba(255, 255, 255, 0.2);
      padding: 4px 12px;
      border-radius: 12px;
      display: inline-block;
    }
  }

  .banner-image {
    .gift-box {
      position: relative;
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #FFD54F 0%, #FFB300 100%);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 24px rgba(255, 179, 0, 0.4);

      .coins {
        position: absolute;
        top: -10px;
        right: -10px;

        .coin {
          font-size: 20px;
          margin-left: -8px;
        }
      }
    }
  }
}

// 成家币用途
.usage-section {
  margin: 0 16px 16px;
  background: white;
  border-radius: 16px;
  padding: 16px;

  .section-title {
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 16px;
  }

  .usage-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px 8px;
  }

  .usage-item {
    text-align: center;

    &.placeholder {
      visibility: hidden;
    }

    .usage-icon {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 8px;

      &.orange {
        background: linear-gradient(135deg, #FF8A65 0%, #FF7043 100%);
      }
    }

    .usage-name {
      font-size: 14px;
      font-weight: 600;
      color: #333;
      margin-bottom: 4px;
    }

    .usage-desc {
      font-size: 12px;
      color: #999;
    }
  }
}

// 邀请进度
.progress-section {
  margin: 0 16px 16px;
  background: white;
  border-radius: 16px;
  padding: 16px;

  .section-title {
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 16px;
  }

  .invite-count {
    text-align: center;
    font-size: 16px;
    color: #666;
    margin-bottom: 24px;

    .highlight {
      color: #FF6B4A;
      font-weight: 700;
      font-size: 20px;
    }
  }

  .progress-bar {
    position: relative;

    .progress-track {
      height: 4px;
      background: #E0E0E0;
      border-radius: 2px;
      position: relative;
      margin-bottom: 12px;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #FF8A65 0%, #FF6B4A 100%);
      border-radius: 2px;
      transition: width 0.3s ease;
    }

    .progress-steps {
      display: flex;
      justify-content: space-between;
      position: relative;

      .step {
        text-align: center;
        flex: 1;
        position: relative;

        .step-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #E0E0E0;
          margin: 0 auto 8px;
          position: relative;
          top: -20px;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .step-count {
          font-size: 12px;
          color: #999;
          margin-bottom: 4px;
        }

        .step-reward {
          font-size: 12px;
          color: #FF8A65;
          font-weight: 600;
        }

        &.active {
          .step-dot {
            background: #FF8A65;
          }

          .step-count {
            color: #333;
          }
        }

        &.current {
          .step-dot {
            background: #FF6B4A;
            box-shadow: 0 0 0 4px rgba(255, 107, 74, 0.2);
          }
        }
      }
    }
  }
}

// 邀请奖励
.rewards-section {
  margin: 0 16px 16px;
  background: white;
  border-radius: 16px;
  padding: 16px;

  .section-title {
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin-bottom: 16px;
  }

  .reward-list {
    .reward-item {
      display: flex;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #F0F0F0;

      &:last-child {
        border-bottom: none;
      }

      .reward-icon {
        width: 40px;
        height: 40px;
        background: #FFF3F0;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 12px;
      }

      .reward-info {
        flex: 1;

        .reward-title {
          font-size: 14px;
          font-weight: 600;
          color: #333;
          margin-bottom: 4px;
        }

        .reward-desc {
          font-size: 12px;
          color: #999;
        }
      }

      .reward-coins {
        font-size: 16px;
        font-weight: 700;
        color: #FF6B4A;
      }
    }
  }
}

// 底部操作
.bottom-action {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: white;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);

  .share-btn {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0;
  }
}
</style>

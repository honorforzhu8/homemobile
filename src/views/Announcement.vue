<template>
  <div class="announcement-view">
    <!-- 顶部返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">公告栏</span>
    </div>

    <!-- 公告列表 -->
    <div class="announcement-list pa-4">
      <!-- 置顶公告 -->
      <v-card class="mb-4 announcement-card pinned" flat @click="showDetail(pinnedAnnouncement)">
        <v-card-text class="pa-4">
          <div class="d-flex align-center mb-2">
            <v-chip color="error" size="small" class="mr-2">置顶</v-chip>
            <span class="text-caption text-grey">{{ pinnedAnnouncement.date }}</span>
          </div>
          <h3 class="text-subtitle-1 font-weight-bold mb-2">{{ pinnedAnnouncement.title }}</h3>
          <p class="text-body-2 text-grey-darken-1 text-truncate-2">{{ pinnedAnnouncement.summary }}</p>
        </v-card-text>
      </v-card>

      <!-- 普通公告列表 -->
      <v-card
        v-for="(item, index) in announcementList"
        :key="index"
        class="mb-3 announcement-card"
        flat
        @click="showDetail(item)"
      >
        <v-card-text class="pa-4">
          <div class="d-flex align-center mb-2">
            <span class="text-caption text-grey">{{ item.date }}</span>
            <v-spacer />
            <v-chip v-if="item.isNew" color="success" size="small">最新</v-chip>
          </div>
          <h3 class="text-subtitle-1 font-weight-medium mb-2">{{ item.title }}</h3>
          <p class="text-body-2 text-grey-darken-1 text-truncate-2">{{ item.summary }}</p>
        </v-card-text>
      </v-card>
    </div>

    <!-- 公告详情对话框 -->
    <v-dialog v-model="detailDialog" max-width="500">
      <v-card v-if="selectedAnnouncement">
        <v-card-title class="text-h6 font-weight-bold pa-4">
          {{ selectedAnnouncement.title }}
          <v-btn icon variant="text" size="small" class="float-right" @click="detailDialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="text-caption text-grey mb-3">{{ selectedAnnouncement.date }}</div>
          <div class="text-body-2 text-grey-darken-1" style="white-space: pre-line;">
            {{ selectedAnnouncement.content }}
          </div>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-btn color="primary" block @click="detailDialog = false">知道了</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

const detailDialog = ref(false)
const selectedAnnouncement = ref<AnnouncementItem | null>(null)

interface AnnouncementItem {
  title: string
  date: string
  summary: string
  content: string
  isNew?: boolean
}

// 置顶公告
const pinnedAnnouncement: AnnouncementItem = {
  title: '关于平台加强用户身份认证的通知',
  date: '2025-03-10',
  summary: '为保障用户权益，提升平台安全性，我们将进一步加强用户身份认证审核，请各位用户配合完成实名认证。',
  content: `尊敬的用户：

为保障平台用户的合法权益，提升婚恋交友环境的安全性和真实性，成家立业平台将于近期加强用户身份认证审核工作。

具体要求如下：

1. 所有新注册用户需完成实名认证后方可使用核心功能；
2. 已有用户请在30日内补充完善身份认证信息；
3. 认证信息包括：身份证认证、人脸识别、学历认证等；
4. 未在规定时间内完成认证的用户，部分功能将受到限制。

我们将严格保护您的个人信息安全，认证信息仅用于身份核验，不会对外公开。

感谢您的理解与支持！

成家立业平台
2025年3月10日`
}

// 公告列表
const announcementList: AnnouncementItem[] = [
  {
    title: '2025年春节放假安排通知',
    date: '2025-01-20',
    summary: '成家立业平台客服团队春节放假时间安排，假期期间部分服务可能有所延迟，敬请谅解。',
    content: `尊敬的用户：

2025年春节即将来临，成家立业平台客服团队放假安排如下：

放假时间：2025年1月28日（除夕）至2月4日（初七）
恢复时间：2025年2月5日（初八）正常上班

放假期间注意事项：
1. 平台正常使用不受影响，可正常浏览、匹配、聊天；
2. 客服咨询服务时间调整为10:00-16:00，响应可能有所延迟；
3. 线下相亲活动暂停，2月5日起恢复正常；
4. 如有紧急问题，请发送邮件至 chengjialiye@bjlgroup.com。

祝您新春快乐，阖家幸福，早日找到心仪的另一半！

成家立业平台
2025年1月20日`,
    isNew: true
  },
  {
    title: '关于严厉打击虚假信息的公告',
    date: '2025-01-15',
    summary: '平台将加大对虚假资料、诈骗行为的打击力度，一经发现将永久封禁账号并保留追究法律责任的权利。',
    content: `尊敬的用户：

近期平台发现个别用户存在发布虚假信息、冒用他人身份等违规行为，严重损害了其他用户的合法权益和平台的良好环境。

为营造真实、安全、诚信的婚恋交友环境，平台决定：

1. 加大对虚假资料的审核力度，采用人工+AI双重审核；
2. 建立用户举报快速响应机制，24小时内处理举报；
3. 对发布虚假信息的账号实施永久封禁，并公示处理结果；
4. 涉嫌诈骗等违法犯罪行为的，将移交公安机关处理；
5. 鼓励广大用户积极举报违规行为，共同维护平台环境。

请各位用户自觉遵守平台规则，提供真实资料，诚信交友。

成家立业平台
2025年1月15日`
  },
  {
    title: '新功能上线：情感测评系统',
    date: '2024-12-20',
    summary: '全新情感测评功能正式上线，包括性格测试、恋爱观测试、价值观测试等，帮助您更好地了解自己。',
    content: `亲爱的用户：

好消息！成家立业平台全新功能——情感测评系统正式上线啦！

测评内容包括：
1. 霍兰德职业兴趣测试 - 了解您的职业倾向；
2. MBTI性格测试 - 探索您的性格特质；
3. 恋爱观测试 - 了解您的恋爱态度和期待；
4. 价值观测试 - 探索您的人生观和价值观；
5. 情感需求测试 - 了解您的情感需求和表达风格。

测评亮点：
- 专业心理学量表，结果科学可靠；
- 详细的测评报告，帮助您深度了解自己；
- 测评结果可用于优化匹配推荐；
- 支持与心仪对象的测评结果对比。

立即体验路径：
首页 → 更多 → 情感测评

祝您测评愉快，更好地认识自己！

成家立业平台
2024年12月20日`
  },
  {
    title: '关于会员服务升级的通知',
    date: '2024-12-01',
    summary: '成家会员服务全面升级，新增更多特权功能，包括无限喜欢、查看访客、优先推荐等权益。',
    content: `尊敬的用户：

为给广大用户提供更优质的服务体验，成家立业平台对会员服务进行了全面升级！

成家会员特权升级内容：

1. 无限喜欢 - 取消每日喜欢次数限制，喜欢不再等待；
2. 访客查看 - 可查看谁浏览了您的资料，不错过任何缘分；
3. 优先推荐 - 会员用户在推荐列表中优先展示；
4. 专属标识 - 专属会员标识，展示您的诚意；
5. 已读回执 - 消息已读状态实时查看；
6. 专属客服 - 7×24小时专属客服通道；
7. 线下活动 - 免费参加线下相亲活动。

升级期间优惠：
- 年卡会员限时8折优惠；
- 首次开通赠送相亲币100枚；
- 老用户续费享额外折扣。

活动时间：2024年12月1日-12月31日

成家立业平台
2024年12月1日`
  },
  {
    title: '平台社区公约发布',
    date: '2024-11-15',
    summary: '为维护良好的社区氛围，营造文明友善的交流环境，特制定本社区公约，请广大用户共同遵守。',
    content: `亲爱的用户：

欢迎加入成家立业社区！为营造文明、友善、真实的社区氛围，特制定以下社区公约：

一、尊重他人
- 尊重每一位用户，友善交流，文明用语；
- 不发表歧视、侮辱、攻击他人的言论；
- 保护他人隐私，不泄露他人个人信息。

二、真实诚信
- 发布真实个人资料和照片；
- 真诚交友，不以欺骗为目的；
- 不进行虚假宣传和商业推广。

三、安全交友
- 谨慎对待金钱往来，防范诈骗；
- 初次见面选择公共场所，注意人身安全；
- 遇到问题及时向平台举报。

四、文明互动
- 积极参与话题讨论，分享正能量；
- 不发布违法违规、低俗色情内容；
- 不恶意刷屏、刷赞、刷评论。

让我们共同维护一个温暖、真诚的社区环境！

成家立业平台
2024年11月15日`
  },
  {
    title: '关于清理长期不活跃账号的公告',
    date: '2024-11-01',
    summary: '为优化平台资源配置，提升用户体验，将对长期不活跃账号进行清理，请及时登录账号保持活跃。',
    content: `尊敬的用户：

为优化平台服务器资源配置，提升整体用户体验，成家立业平台将定期清理长期不活跃账号。

清理规则如下：

1. 连续180天未登录的账号，将被标记为休眠账号；
2. 连续365天未登录的账号，将被永久注销；
3. 账号注销前，我们会通过短信/邮件方式提前通知；
4. 如有特殊情况需要保留账号，请联系客服说明。

温馨提示：
- 定期登录账号，保持活跃状态；
- 完善个人资料，提高匹配成功率；
- 积极参与平台活动，结识更多朋友。

如有疑问，请联系客服：chengjialiye@bjlgroup.com

成家立业平台
2024年11月1日`
  },
  {
    title: '成家立业平台正式上线公告',
    date: '2024-10-01',
    summary: '成家立业婚恋交友平台正式上线，致力于为以结婚为目的的单身人士提供优质服务。',
    content: `亲爱的朋友们：

在这个金秋十月，成家立业婚恋交友平台正式上线啦！

关于我们：
成家立业是一个专注于婚恋交友的服务平台，致力于帮助以结婚为目的的单身人士找到理想的另一半。我们相信，每个人都值得拥有一段美好的姻缘。

平台特色：
1. 真实认证 - 实名认证+人脸识别，确保用户真实可靠；
2. 精准匹配 - 智能算法推荐，找到最适合的TA；
3. 线下活动 - 定期举办相亲活动，创造面对面交流机会；
4. 安全保障 - 严格的信息审核和安全防护措施；
5. 专业服务 - 提供情感咨询、恋爱指导等增值服务。

服务承诺：
- 严格保护用户隐私；
- 7×24小时客服支持；
- 持续优化产品体验；
- 打造真实交友环境。

感谢大家的关注与支持，让我们一起开启幸福之旅！

成家立业平台
2024年10月1日`
  }
]

function goBack() {
  router.back()
}

function showDetail(item: AnnouncementItem) {
  selectedAnnouncement.value = item
  detailDialog.value = true
}

onMounted(() => {
  appStore.setPageTitle('公告栏')
})
</script>

<script lang="ts">
export default {
  name: 'AnnouncementView',
}
</script>

<style scoped lang="scss">
.announcement-view {
  min-height: 100%;
  background-color: #f5f5f5;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.announcement-list {
  padding-bottom: 24px;
}

.announcement-card {
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: scale(0.98);
  }

  &.pinned {
    border-left: 4px solid #f44336;
  }
}

.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>

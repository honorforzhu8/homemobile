<template>
  <div class="platform-rules-view">
    <!-- 顶部返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">平台信息管理规范</span>
    </div>

    <!-- 规范内容 -->
    <div class="rules-content pa-4">
      <p class="text-body-2 text-grey-darken-1 mb-4">
        为维护良好的平台环境，保障用户合法权益，成家立业平台（以下简称"平台"）制定本信息管理规范。所有用户在使用平台服务时，应当遵守本规范及相关法律法规的规定。
      </p>

      <!-- 一、总则 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">一、总则</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          1.1 本规范适用于所有使用成家立业平台服务的用户，包括但不限于信息发布、互动交流、线下活动参与等行为。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          1.2 平台致力于为用户提供真实、安全、健康的婚恋交友环境，对违反本规范的行为将依法依规进行处理。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          1.3 用户发布的信息应当遵守法律法规，尊重社会公德，不得损害国家利益、公共利益和他人合法权益。
        </p>
        <p class="text-body-2 text-grey-darken-1">
          1.4 平台有权根据法律法规变化及运营需要，适时修订本规范，修订后的规范将在平台显著位置公告。
        </p>
      </section>

      <!-- 二、信息发布规范 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">二、信息发布规范</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>2.1 真实身份要求</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4 mb-3">
          <li class="mb-1">用户应当使用本人真实身份信息注册账号，不得冒用、盗用他人身份；</li>
          <li class="mb-1">用户上传的头像、照片应当为本人真实照片，不得使用他人照片、明星照片或虚假图片；</li>
          <li class="mb-1">用户填写的个人资料（年龄、身高、学历、职业、收入等）应当真实准确，不得虚假宣传；</li>
          <li>已婚人士不得以单身身份注册使用平台服务。</li>
        </ul>

        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>2.2 禁止发布的内容</strong>
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          用户不得发布、传播含有以下内容的信息：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4 mb-3">
          <li class="mb-1">反对宪法所确定的基本原则的；</li>
          <li class="mb-1">危害国家安全，泄露国家秘密，颠覆国家政权，破坏国家统一的；</li>
          <li class="mb-1">损害国家荣誉和利益的；</li>
          <li class="mb-1">煽动民族仇恨、民族歧视，破坏民族团结的；</li>
          <li class="mb-1">破坏国家宗教政策，宣扬邪教和封建迷信的；</li>
          <li class="mb-1">散布谣言，扰乱社会秩序，破坏社会稳定的；</li>
          <li class="mb-1">散布淫秽、色情、赌博、暴力、凶杀、恐怖或者教唆犯罪的；</li>
          <li class="mb-1">侮辱或者诽谤他人，侵害他人合法权益的；</li>
          <li>含有法律、行政法规禁止的其他内容的。</li>
        </ul>

        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>2.3 骚扰与不当行为</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4 mb-3">
          <li class="mb-1">不得对用户进行言语骚扰、性骚扰或发送淫秽信息；</li>
          <li class="mb-1">不得恶意骚扰、威胁、辱骂其他用户；</li>
          <li class="mb-1">不得多次发送重复或相似信息干扰他人；</li>
          <li class="mb-1">不得泄露他人隐私信息（真实姓名、住址、工作单位、联系方式等）；</li>
          <li>不得冒充平台工作人员或其他用户进行欺诈行为。</li>
        </ul>

        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>2.4 广告与商业行为</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4 mb-3">
          <li class="mb-1">未经平台许可，不得发布商业广告、推销商品或服务；</li>
          <li class="mb-1">不得发布传销、直销、金融理财等涉嫌违法违规的信息；</li>
          <li class="mb-1">不得利用平台进行流量引流至其他平台或私域；</li>
          <li>不得从事婚介服务、情感咨询等商业活动（经平台认证的合作方除外）。</li>
        </ul>

        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>2.5 虚假信息</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-1">不得发布虚假的个人资料、学历、收入、房产、车辆等信息；</li>
          <li class="mb-1">不得发布伪造的证件、证书、照片等证明材料；</li>
          <li class="mb-1">不得编造虚假的婚恋经历、家庭背景等信息；</li>
          <li>不得以欺骗为目的与平台其他用户进行交往。</li>
        </ul>
      </section>

      <!-- 三、用户行为规范 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">三、用户行为规范</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>3.1 账号使用规范</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4 mb-3">
          <li class="mb-1">用户应当妥善保管账号密码，不得将账号转让、出租、出借给他人使用；</li>
          <li class="mb-1">不得批量注册账号、使用自动化程序访问平台；</li>
          <li class="mb-1">不得盗用他人账号或恶意尝试破解他人账号；</li>
          <li>注册账号所使用的手机号、微信号等应当为用户本人所有或经授权使用。</li>
        </ul>

        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>3.2 互动交流规范</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4 mb-3">
          <li class="mb-1">用户之间的交流应当文明礼貌，尊重他人；</li>
          <li class="mb-1">不得利用平台进行诈骗、敲诈、勒索等违法活动；</li>
          <li class="mb-1">不得诱导、强迫他人进行金钱交易或转账；</li>
          <li>线下见面应当选择公共场所，注意人身和财产安全。</li>
        </ul>

        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>3.3 内容版权规范</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-1">用户发布的内容应当为其原创或已获得合法授权；</li>
          <li class="mb-1">不得侵犯他人的知识产权、肖像权、名誉权等合法权益；</li>
          <li class="mb-1">转载他人内容应当注明出处，不得侵犯原作者权益；</li>
          <li>用户授权平台对其发布的内容进行展示、传播和使用。</li>
        </ul>
      </section>

      <!-- 四、平台管理措施 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">四、平台管理措施</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>4.1 内容审核</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4 mb-3">
          <li class="mb-1">平台有权对用户注册信息、发布内容、聊天内容进行审核；</li>
          <li class="mb-1">对于涉嫌违规的内容，平台有权进行屏蔽、删除或限制传播；</li>
          <li>用户应当配合平台的审核工作，提供必要的证明材料。</li>
        </ul>

        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>4.2 违规处理措施</strong>
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          对于违反本规范的用户，平台有权采取以下措施：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4 mb-3">
          <li class="mb-1"><strong>警告：</strong>对轻微违规行为进行提醒和警告；</li>
          <li class="mb-1"><strong>限制功能：</strong>限制部分功能使用，如禁止发送消息、禁止发布动态等；</li>
          <li class="mb-1"><strong>临时封禁：</strong>对违规账号进行短期封禁（7天、30天等）；</li>
          <li class="mb-1"><strong>永久封禁：</strong>对严重违规行为进行永久封号处理；</li>
          <li class="mb-1"><strong>公示曝光：</strong>对典型违规行为进行公示（隐去个人敏感信息）；</li>
          <li><strong>移交处理：</strong>涉嫌违法犯罪的，移交公安机关处理。</li>
        </ul>

        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>4.3 申诉渠道</strong>
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-1">用户对处理结果有异议的，可通过平台客服渠道进行申诉；</li>
          <li class="mb-1">申诉应当提供真实有效的证据材料；</li>
          <li>平台将在收到申诉后7个工作日内进行复核并回复。</li>
        </ul>
      </section>

      <!-- 五、举报与投诉 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">五、举报与投诉</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          5.1 用户发现其他用户存在违规行为的，可以通过平台举报功能进行举报。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          5.2 举报人应当提供真实有效的举报信息和证据，不得恶意举报或诬告陷害他人。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          5.3 平台将对举报内容进行核实，根据核实结果采取相应处理措施。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          5.4 平台对举报人信息严格保密，保护举报人合法权益。
        </p>
        <p class="text-body-2 text-grey-darken-1">
          5.5 对恶意举报、虚假举报的用户，平台有权采取限制举报功能、封号等措施。
        </p>
      </section>

      <!-- 六、免责声明 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">六、免责声明</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          6.1 平台对用户发布内容的真实性、合法性、准确性不做任何明示或暗示的保证，用户需自行判断信息的可信度。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          6.2 用户应当自行承担与其他用户交流、线下见面等行为可能产生的风险，平台不对用户之间的纠纷承担责任。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          6.3 因不可抗力或第三方原因导致平台服务中断、信息丢失的，平台不承担责任。
        </p>
        <p class="text-body-2 text-grey-darken-1">
          6.4 用户违反本规范造成自身或他人损失的，由用户自行承担全部责任。
        </p>
      </section>

      <!-- 七、附则 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">七、附则</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          7.1 本规范自发布之日起生效。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          7.2 本规范未尽事宜，按照国家相关法律法规及《成家立业用户协议》执行。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          7.3 本规范的最终解释权归成家立业平台所有。
        </p>
        <p class="text-body-2 text-grey-darken-1">
          7.4 如有任何疑问或建议，请联系平台客服：chengjialiye@bjlgroup.com
        </p>
      </section>

      <!-- 生效日期 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">生效日期</h2>
        <p class="text-body-2 text-grey-darken-1">
          本平台信息管理规范自2025年1月1日起生效。
        </p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

function goBack() {
  router.back()
}

onMounted(() => {
  appStore.setPageTitle('平台信息管理规范')
})
</script>

<script lang="ts">
export default {
  name: 'PlatformRulesView',
}
</script>

<style scoped lang="scss">
.platform-rules-view {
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

.rules-content {
  background-color: white;
  min-height: calc(100vh - 60px);

  section {
    h2 {
      color: #333;
    }

    p {
      line-height: 1.6;
    }

    ul {
      li {
        margin-bottom: 8px;
        line-height: 1.6;

        strong {
          color: #333;
          font-weight: 600;
        }
      }
    }
  }
}
</style>

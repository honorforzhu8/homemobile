<template>
  <div class="user-agreement-view">
    <!-- 顶部返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">用户协议</span>
    </div>

    <!-- 协议内容 -->
    <div class="agreement-content pa-4">
      <p class="text-body-2 text-grey-darken-1 mb-4">
        本协议是您（成家立业平台）之间关于使用"成家立业"产品服务的法律合同。"成家立业"作为集征婚交友、线下约会、相亲活动、情感咨询等服务于一体的婚恋交友平台，致力于为以结婚为目的的单身人士提供优质服务，使用本平台服务前，请务必仔细阅读本协议。
      </p>

      <!-- 一、核心注册条件 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">一、核心注册条件</h2>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>年龄与身份：</strong>您必须年满18周岁，且是具有中国国籍的单身人士（包括未婚、离异或丧偶），具备完全民事行为能力；若您为替子女注册，需确保已取得子女的明确授权同意，并保证所提供子女信息真实有效。
          </li>
          <li class="mb-2">
            <strong>使用目的：</strong>您必须保证以真诚的婚恋、组建家庭为目的使用本服务，不得利用平台从事非婚恋相关的违法违规活动，契合平台服务于真诚以结婚为目的单身人群的定位。
          </li>
          <li>
            <strong>账号专属：</strong>账号仅限您本人使用（替子女注册的账号仅限用于子女婚恋交友），禁止赠与、借用、租用、转让或售卖。平台有权处置非初始注册人使用的账号，以保障平台服务的真实性和安全性。
          </li>
        </ul>
      </section>

      <!-- 二、重要条款提示 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">二、重要条款提示</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          以下是协议中以黑体、加粗等方式显著标识，需要您着重阅读的条款：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>协议的修改：</strong>平台有权根据法律法规要求、服务升级需求或运营情况修改本协议，修改后的协议会在App首页显著位置公告。您继续使用平台服务，即视为接受修改后的协议内容。
          </li>
          <li class="mb-2">
            <strong>用户责任：</strong>您需对账号下的所有行为负责（包括但不限于发布内容、参与线下活动、与其他用户互动等）。如因违反本协议、平台规则或法律法规，给平台或第三方造成损失，您需要承担全部赔偿责任（包括但不限于律师费、诉讼费、交通费、名誉损失费等）。
          </li>
          <li class="mb-2">
            <strong>服务的中止与终止：</strong>平台有权在不经通知的情况下，对违反协议、提供虚假信息、从事违规行为的用户，采取信息审查、删除违规内容、封禁账号、注销账号等措施；对于线下相亲活动中违反活动规则、扰乱活动秩序的用户，有权拒绝其参与后续活动。
          </li>
          <li class="mb-2">
            <strong>数据的储存：</strong>平台对用户数据的删除或储存失败不承担责任（非平台故意或重大过失导致）。平台有权根据运营需求，决定用户数据的最长储存期限，服务终止后，无义务向用户返还任何数据（但会依据法律法规要求通过匿名化等方式保护用户信息）。
          </li>
          <li class="mb-2">
            <strong>免责条款：</strong>平台对服务的及时性、安全性、准确性不作明示或默示保证；对用户上传内容（个人资料、照片、言论等）的真实性、合法性、完整性不作保证；用户需独立判断其他用户信息的真实性，自行承担婚恋交友、线下见面等行为可能产生的一切后果，平台不承担连带责任。
          </li>
          <li>
            <strong>管辖法院：</strong>若您与平台之间发生纠纷，且双方协商不成，您同意将争议提交至福建省厦门市有管辖权的人民法院诉讼解决（结合平台科研技术中心所在地设定）。
          </li>
        </ul>
      </section>

      <!-- 三、付费服务特别说明 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">三、付费服务特别说明</h2>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>虚拟商品，概不退款：</strong>您购买的付费增值服务（如成家会员、相亲币、线下活动报名费等）属于数字化商品或服务类产品，购买后不得要求修改、退还或转让，除非服务存在重大瑕疵导致完全无法使用，且经平台核实确认。
          </li>
          <li>
            <strong>自动续费规则：</strong>开通付费会员自动续费服务，即视为授权平台在会员期届满时，从您绑定的支付账户（微信、支付宝、iOS/Android系统支付等）自动扣款续费。扣款前5日，平台会通过短信、应用内消息等方式通知您；您可通过对应支付渠道（微信支付、支付宝、手机系统设置）关闭自动续费。在注销账号前，务必先退订自动续费服务，否则平台不承担任何退款责任。
          </li>
        </ul>
      </section>

      <!-- 四、您的权利与义务 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">四、您的权利与义务</h2>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>提供真实信息：</strong>您需要向平台提供真实、准确、完整、最新的个人资料（或子女资料），包括但不限于姓名、年龄、婚姻状况、联系方式、学历、职业等，若信息发生变更（如婚姻状况、联系方式变更），需及时更新，不得提供虚假信息或冒用他人身份信息。
          </li>
          <li class="mb-2">
            <strong>遵守内容规范：</strong>您在平台发布的内容（包括文字、图片、视频、言论等）必须合法合规、积极健康，禁止发布违法、色情、暴力、骚扰、低俗、虚假广告、恶意诋毁等不良信息，不得泄露他人隐私。
          </li>
          <li class="mb-2">
            <strong>保护账号安全：</strong>您有责任妥善保管账号和密码，定期修改密码，避免账号信息泄露；若发现账号被非法登录、盗用，需及时通知平台，否则需承担账号被盗用产生的相关责任。
          </li>
          <li>
            <strong>自主行为负责：</strong>您需以自己的独立判断进行婚恋交友、线下见面等活动，谨慎核实对方信息，自行防范交友风险，独立承担可能产生的不利后果和法律责任；线下相亲活动中，需遵守活动规则，尊重他人，文明参与。
          </li>
        </ul>
      </section>

      <!-- 五、平台的权利与义务 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">五、平台的权利与义务</h2>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>审核与监督：</strong>平台有权对您提供的个人信息、发布的内容进行审查、核实，建立严格的身份认证机制，对线下相亲活动进行全程监督；发现违规信息、虚假信息或违规行为，有权采取删除、屏蔽、警告、封禁账号等措施，情节严重的将移交相关部门处理。
          </li>
          <li class="mb-2">
            <strong>用户信息的使用：</strong>平台会依据《成家立业隐私政策》收集、使用您的个人信息，用于提供婚恋匹配、线下活动组织、安全维护、服务优化、内部研究等用途。在某些特定情况下（如法律法规要求、行政部门调查、提供服务必需、保护平台或第三方合法权益），平台可能会在未经您事先同意的情况下，依法使用或提供您的相关信息。
          </li>
          <li>
            <strong>服务的变更与终止：</strong>平台保留随时变更、暂停、终止部分或全部服务的权利（包括但不限于线上匹配、线下活动等），若服务内容发生重大变更，会提前在平台公告；若平台终止运营，会按照国家相关法律法规要求，妥善处理用户数据、未使用的付费服务等相关事宜，并及时通知用户。
          </li>
        </ul>
      </section>

      <!-- 六、其他关键信息 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">六、其他关键信息</h2>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>知识产权：</strong>平台提供的服务内容（包括但不限于App界面、功能设计、文字、图片、logo、线下活动策划方案等，除用户自行发布的内容外）的知识产权归平台所有。未经平台书面许可，您不得擅自使用、复制、传播、修改平台内容，不得对平台进行反向工程、破解等操作。
          </li>
          <li class="mb-2">
            <strong>补充协议：</strong>您使用平台服务，即视为您也同意《成家立业隐私政策》、《成家立业平台信息内容管理规范》、《线下相亲活动安全须知》等相关补充协议，补充协议与本协议具有同等法律效力。
          </li>
          <li>
            <strong>联系方式：</strong>如您有疑问、建议、投诉或申诉，可通过平台官方邮箱 chengjialiye@bjlgroup.com 联系平台，平台将在合理期限内予以回复和处理。
          </li>
        </ul>
      </section>

      <!-- 总结 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">总结</h2>
        <p class="text-body-2 text-grey-darken-1">
          作为用户，您需要确保自己（或所代理的子女）符合注册条件，提供真实、准确的信息，严格遵守平台规则和内容规范，妥善保护账号安全，并对自己的婚恋交友行为和账号相关行为负责。在购买付费服务（包括线上会员、线下活动报名）前，请特别留意其"虚拟商品/服务，不可退款"的性质和自动续费规则，避免产生不必要的纠纷。平台在为您提供婚恋交友、线下相亲等服务的同时，也通过协议条款明确了自身的责任边界、审核监督义务和处理违规行为的权利，共同维护安全、真诚、健康的平台环境，助力您实现成家立业的美好愿景。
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
  appStore.setPageTitle('用户协议')
})
</script>

<script lang="ts">
export default {
  name: 'UserAgreementView',
}
</script>

<style scoped lang="scss">
.user-agreement-view {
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

.agreement-content {
  background-color: white;
  min-height: calc(100vh - 60px);

  section {
    h2 {
      color: #333;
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

<template>
  <div class="privacy-policy-view">
    <!-- 顶部返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">隐私政策</span>
    </div>

    <!-- 隐私政策内容 -->
    <div class="policy-content pa-4">
      <p class="text-body-2 text-grey-darken-1 mb-4">
        成家立业（以下简称"我们"或"平台"）深知个人信息对您的重要性，会尽力保护您的个人信息安全。我们致力于维持您对我们的信任，恪守以下原则保护您的个人信息：权责一致原则、目的明确原则、选择同意原则、最小必要原则、确保安全原则、主体参与原则、公开透明原则。同时，我们承诺，我们将按业界成熟的安全标准，采取相应的安全保护措施来保护您的个人信息。
      </p>
      <p class="text-body-2 text-grey-darken-1 mb-4">
        请在使用我们的产品或服务前，仔细阅读并了解本《隐私政策》，以便您更好地了解我们收集、使用、存储和共享您的个人信息的情况，以及您享有的相关权利。
      </p>

      <!-- 一、信息收集范围 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">一、我们收集哪些信息</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          为了向您提供婚恋交友服务，我们可能会收集以下类型的信息：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>基本信息：</strong>包括您的昵称、性别、出生日期、身高、体重、籍贯、现居地、学历、职业、收入、婚姻状况等个人资料信息。
          </li>
          <li class="mb-2">
            <strong>联系信息：</strong>手机号码、微信号、电子邮箱等用于账号注册、登录及安全验证的联系方式。
          </li>
          <li class="mb-2">
            <strong>身份认证信息：</strong>身份证信息、人脸识别数据、学历证明、房产证明、车辆证明、婚姻证明等用于身份核验的资料。
          </li>
          <li class="mb-2">
            <strong>设备信息：</strong>设备型号、操作系统版本、设备标识符（IMEI、MAC地址、Android ID等）、IP地址、网络类型等。
          </li>
          <li class="mb-2">
            <strong>位置信息：</strong>经您授权后收集的精准定位信息或大致位置信息，用于推荐附近的用户或线下活动。
          </li>
          <li class="mb-2">
            <strong>使用记录：</strong>您在平台上的浏览记录、搜索记录、点赞记录、聊天记录、互动行为等使用数据。
          </li>
          <li>
            <strong>相册与媒体：</strong>您主动上传的照片、视频等多媒体资料。
          </li>
        </ul>
      </section>

      <!-- 二、信息使用方式 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">二、我们如何使用您的信息</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们收集您的个人信息主要用于以下目的：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>提供核心服务：</strong>为您展示匹配的婚恋对象、推荐线下相亲活动、提供情感咨询服务等。
          </li>
          <li class="mb-2">
            <strong>身份核验：</strong>通过实名认证、学历认证、人脸识别等方式验证您的真实身份，保障平台安全。
          </li>
          <li class="mb-2">
            <strong>个性化推荐：</strong>根据您的择偶条件、兴趣爱好、行为习惯，为您推荐更符合需求的用户和内容。
          </li>
          <li class="mb-2">
            <strong>安全保障：</strong>监测异常行为、防范欺诈、保护账号安全、处理投诉举报等。
          </li>
          <li class="mb-2">
            <strong>服务优化：</strong>分析用户行为数据，改进产品功能、优化用户体验、进行内部研究。
          </li>
          <li class="mb-2">
            <strong>通讯联系：</strong>向您发送服务通知、活动提醒、安全警告、营销信息（经您同意）等。
          </li>
          <li>
            <strong>合规需求：</strong>响应法律法规要求、配合政府部门调查、履行法定报告义务等。
          </li>
        </ul>
      </section>

      <!-- 三、信息共享与披露 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">三、我们如何共享、转让、公开披露您的信息</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>3.1 信息共享</strong>
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们不会与成家立业平台以外的任何公司、组织和个人共享您的个人信息，但以下情形除外：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">获得您的明确同意或授权后，向第三方共享；</li>
          <li class="mb-2">为提供服务所必需的合作伙伴（如支付机构、云存储服务商、短信服务商等）；</li>
          <li class="mb-2">根据法律法规规定、行政或司法机构的要求进行提供；</li>
          <li>在合并、收购、资产转让等交易中，您的个人信息可能作为交易标的转移。</li>
        </ul>
        <p class="text-body-2 text-grey-darken-1 mb-2 mt-2">
          <strong>3.2 信息披露</strong>
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们仅会在以下情况下，公开披露您的个人信息：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">获得您明确同意或基于您的主动选择；</li>
          <li class="mb-2">根据法律、法规的要求、强制性的行政执法或司法要求所必须提供您个人信息的情况下；</li>
          <li>其他依据法律规定或平台规则需要披露的情形。</li>
        </ul>
      </section>

      <!-- 四、信息存储与保护 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">四、信息存储与保护</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>4.1 存储期限</strong>
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们仅在为实现本政策所述目的所必需的期限内保留您的个人信息。在您使用我们的服务期间，我们会持续保存您的信息。当您注销账号后，我们会在法律法规要求的期限内删除或匿名化处理您的个人信息。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>4.2 存储地点</strong>
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          您的个人信息将存储于中华人民共和国境内。如需跨境传输，我们会严格按照法律法规的要求执行，并确保您的个人信息得到充分保护。
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          <strong>4.3 安全措施</strong>
        </p>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们采取多种安全措施保护您的个人信息：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">采用加密技术对敏感信息进行加密存储和传输；</li>
          <li class="mb-2">建立严格的访问控制机制，限制内部人员访问权限；</li>
          <li class="mb-2">定期进行安全风险评估和漏洞扫描；</li>
          <li>制定完善的应急预案，及时响应安全事件。</li>
        </ul>
      </section>

      <!-- 五、用户权利 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">五、您的权利</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          根据相关法律法规，您对您的个人信息享有以下权利：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">
            <strong>访问权：</strong>您有权访问您的个人信息，并了解我们如何使用这些信息。
          </li>
          <li class="mb-2">
            <strong>更正权：</strong>如果您的个人信息有误，您有权要求我们进行更正。
          </li>
          <li class="mb-2">
            <strong>删除权：</strong>在特定情况下，您有权要求我们删除您的个人信息。
          </li>
          <li class="mb-2">
            <strong>撤回同意权：</strong>您有权随时撤回您对我们处理个人信息的同意。
          </li>
          <li class="mb-2">
            <strong>限制处理权：</strong>在特定情况下，您有权要求我们限制对您个人信息的处理。
          </li>
          <li class="mb-2">
            <strong>数据可携带权：</strong>您有权获得您提供给我们的个人信息副本，并将其转移到其他服务提供商。
          </li>
          <li>
            <strong>注销账号权：</strong>您有权随时注销您的账号，注销后我们将删除或匿名化您的个人信息。
          </li>
        </ul>
        <p class="text-body-2 text-grey-darken-1 mt-2">
          如需行使上述权利，请通过本政策末尾的联系方式与我们联系。
        </p>
      </section>

      <!-- 六、Cookie和类似技术 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">六、Cookie和类似技术</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们可能使用Cookie、本地存储等类似技术来收集和存储信息，以便：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">记住您的登录状态，避免重复登录；</li>
          <li class="mb-2">了解您的使用偏好，提供个性化服务；</li>
          <li class="mb-2">分析平台使用情况，优化产品功能；</li>
          <li>保障账号安全，防范欺诈行为。</li>
        </ul>
        <p class="text-body-2 text-grey-darken-1 mt-2">
          您可以通过浏览器设置拒绝或管理Cookie。但请注意，禁用Cookie可能影响您正常使用我们的部分功能。
        </p>
      </section>

      <!-- 七、未成年人保护 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">七、未成年人保护</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们的服务仅面向年满18周岁的成年人。我们不会故意收集未成年人的个人信息。如果我们发现自己收集了未成年人的个人信息，我们会尽快删除相关信息。
        </p>
        <p class="text-body-2 text-grey-darken-1">
          如果您是未成年人的监护人，发现未成年人向我们提供了个人信息，请通过本政策末尾的联系方式与我们联系，我们将尽快删除相关信息。
        </p>
      </section>

      <!-- 八、第三方服务 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">八、第三方服务</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们的服务可能包含指向第三方网站、应用程序或服务的链接。这些第三方有自己的隐私政策，我们不对其内容或隐私保护措施负责。我们建议您在使用这些第三方服务前仔细阅读其隐私政策。
        </p>
      </section>

      <!-- 九、政策更新 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">九、本政策的更新</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          我们可能会根据业务发展和法律法规的变化，适时更新本隐私政策。更新后的政策将在平台显著位置公告，并在生效前通过适当方式通知您。
        </p>
        <p class="text-body-2 text-grey-darken-1">
          请您定期查阅本政策的最新版本。如您继续使用我们的服务，即视为您同意接受更新后的隐私政策。
        </p>
      </section>

      <!-- 十、联系方式 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">十、如何联系我们</h2>
        <p class="text-body-2 text-grey-darken-1 mb-2">
          如果您对本隐私政策有任何疑问、意见或建议，或者您希望行使您的权利，请通过以下方式与我们联系：
        </p>
        <ul class="text-body-2 text-grey-darken-1 pl-4">
          <li class="mb-2">官方邮箱：chengjialiye@bjlgroup.com</li>
          <li>客服电话：400-XXX-XXXX（工作日 9:00-18:00）</li>
        </ul>
        <p class="text-body-2 text-grey-darken-1 mt-2">
          我们将在收到您的反馈后，在法律法规规定的期限内予以回复。
        </p>
      </section>

      <!-- 生效日期 -->
      <section class="mb-4">
        <h2 class="text-subtitle-1 font-weight-bold mb-2">生效日期</h2>
        <p class="text-body-2 text-grey-darken-1">
          本隐私政策自2025年1月1日起生效。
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
  appStore.setPageTitle('隐私政策')
})
</script>

<script lang="ts">
export default {
  name: 'PrivacyPolicyView',
}
</script>

<style scoped lang="scss">
.privacy-policy-view {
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

.policy-content {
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

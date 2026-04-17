<template>
  <div class="third-party-info-view">
    <!-- 顶部返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn icon variant="text" size="small" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">第三方信息共享清单</span>
    </div>

    <!-- 说明文字 -->
    <div class="intro-section pa-4">
      <p class="text-body-2 text-grey-darken-1">
        为保障成家立业平台相关功能的实现与应用的稳定运行，我们可能会接入由第三方提供的软件开发包（SDK）或调用第三方API接口。我们会尽到审慎义务，对第三方获取信息的SDK或API进行严格的安全监测，以保护数据安全。
      </p>
      <p class="text-body-2 text-grey-darken-1 mt-2">
        我们接入的第三方服务商主要包括以下几类：
      </p>
    </div>

    <!-- 第三方列表 -->
    <div class="third-party-list">
      <!-- 1. 支付类 -->
      <v-card class="mb-3 mx-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3">
          <v-icon color="primary" class="mr-2">mdi-cash-multiple</v-icon>
          支付类
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="third-party-item mb-4">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">微信支付</span>
              <span class="text-caption text-grey">深圳市腾讯计算机系统有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于用户购买付费会员、相亲币等增值服务时进行支付
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>设备信息、网络信息、支付金额、订单信息
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://www.tenpay.com/v3/helpcenter/low/privacy.shtml
            </p>
          </div>

          <v-divider class="my-3" />

          <div class="third-party-item">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">支付宝</span>
              <span class="text-caption text-grey">支付宝（中国）网络技术有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于用户购买付费会员、相亲币等增值服务时进行支付
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>设备信息、网络信息、支付金额、订单信息
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://render.alipay.com/p/yuyan/180020010001196791/preview.html
            </p>
          </div>
        </v-card-text>
      </v-card>

      <!-- 2. 推送类 -->
      <v-card class="mb-3 mx-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3">
          <v-icon color="primary" class="mr-2">mdi-bell-ring</v-icon>
          推送类
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="third-party-item mb-4">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">极光推送</span>
              <span class="text-caption text-grey">深圳市和讯华谷信息技术有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于向用户推送消息通知，包括匹配提醒、聊天消息、活动通知等
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>设备信息（IMEI、MAC地址、Android ID）、网络信息、应用列表信息
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://www.jiguang.cn/license/privacy
            </p>
          </div>

          <v-divider class="my-3" />

          <div class="third-party-item">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">华为推送</span>
              <span class="text-caption text-grey">华为软件技术有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于向华为设备用户推送消息通知
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>设备信息（OAID、设备型号）、应用基本信息
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://developer.huawei.com/consumer/cn/doc/development/HMSCore-Guides/privacy-statement-0000001050042021
            </p>
          </div>
        </v-card-text>
      </v-card>

      <!-- 3. 统计类 -->
      <v-card class="mb-3 mx-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3">
          <v-icon color="primary" class="mr-2">mdi-chart-bar</v-icon>
          统计类
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="third-party-item">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">友盟+</span>
              <span class="text-caption text-grey">友盟同欣（北京）科技有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于统计分析用户行为数据，优化产品功能和服务体验
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>设备信息（IMEI、MAC地址、Android ID）、网络信息、应用使用数据
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://www.umeng.com/page/policy
            </p>
          </div>
        </v-card-text>
      </v-card>

      <!-- 4. 身份认证类 -->
      <v-card class="mb-3 mx-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3">
          <v-icon color="primary" class="mr-2">mdi-account-check</v-icon>
          身份认证类
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="third-party-item mb-4">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">阿里云实人认证</span>
              <span class="text-caption text-grey">阿里云计算有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于用户实名认证、人脸识别等身份核验服务
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>身份证信息、人脸图像、设备信息
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://www.aliyun.com/product/cloudauth
            </p>
          </div>

          <v-divider class="my-3" />

          <div class="third-party-item">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">学信网</span>
              <span class="text-caption text-grey">教育部学生服务与素质发展中心</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于用户学历认证，验证学历信息的真实性
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>姓名、身份证号、学历信息
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://www.chsi.com.cn/help/privacy.jspx
            </p>
          </div>
        </v-card-text>
      </v-card>

      <!-- 5. 地图定位类 -->
      <v-card class="mb-3 mx-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3">
          <v-icon color="primary" class="mr-2">mdi-map-marker</v-icon>
          地图定位类
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="third-party-item">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">高德地图</span>
              <span class="text-caption text-grey">高德软件有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于获取用户位置信息，推荐附近的用户和线下活动地点
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>位置信息（GPS、WiFi）、设备信息
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://lbs.amap.com/pages/privacy/
            </p>
          </div>
        </v-card-text>
      </v-card>

      <!-- 6. 云存储类 -->
      <v-card class="mb-3 mx-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3">
          <v-icon color="primary" class="mr-2">mdi-cloud-upload</v-icon>
          云存储类
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="third-party-item">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">阿里云OSS</span>
              <span class="text-caption text-grey">阿里云计算有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于存储用户上传的照片、视频等多媒体文件
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>用户上传的图片、视频文件
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://www.aliyun.com/product/oss
            </p>
          </div>
        </v-card-text>
      </v-card>

      <!-- 7. 即时通讯类 -->
      <v-card class="mb-3 mx-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3">
          <v-icon color="primary" class="mr-2">mdi-message-text</v-icon>
          即时通讯类
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="third-party-item">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">融云即时通讯</span>
              <span class="text-caption text-grey">北京云中融信网络科技有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于提供用户之间的即时聊天功能
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>用户ID、设备信息、聊天内容
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://www.rongcloud.cn/privacy
            </p>
          </div>
        </v-card-text>
      </v-card>

      <!-- 8. 安全风控类 -->
      <v-card class="mb-3 mx-4" flat>
        <v-card-title class="text-subtitle-1 font-weight-bold py-3">
          <v-icon color="primary" class="mr-2">mdi-shield-check</v-icon>
          安全风控类
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-4">
          <div class="third-party-item">
            <div class="d-flex justify-space-between align-center mb-2">
              <span class="text-body-1 font-weight-medium">阿里云安全</span>
              <span class="text-caption text-grey">阿里云计算有限公司</span>
            </div>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>使用目的：</strong>用于识别欺诈行为、防范账号风险、保障平台安全
            </p>
            <p class="text-caption text-grey-darken-1 mb-2">
              <strong>收集信息：</strong>设备信息、网络信息、用户行为数据
            </p>
            <p class="text-caption text-grey-darken-1">
              <strong>隐私政策：</strong>https://www.aliyun.com/product/security
            </p>
          </div>
        </v-card-text>
      </v-card>
    </div>

    <!-- 底部说明 -->
    <div class="footer-section pa-4 text-center">
      <p class="text-caption text-grey">
        以上第三方服务商可能会根据其隐私政策收集和使用相关信息。建议您在使用相关服务前，仔细阅读其隐私政策。
      </p>
      <p class="text-caption text-grey mt-2">
        本清单会根据业务发展适时更新，如有疑问请联系客服。
      </p>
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
  appStore.setPageTitle('第三方信息共享清单')
})
</script>

<script lang="ts">
export default {
  name: 'ThirdPartyInfoView',
}
</script>

<style scoped lang="scss">
.third-party-info-view {
  min-height: 100%;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.back-header {
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.intro-section {
  background-color: white;
  margin-bottom: 12px;
}

.third-party-list {
  .v-card {
    border-radius: 8px;
  }
}

.third-party-item {
  &:last-child {
    margin-bottom: 0;
  }
}

.footer-section {
  background-color: transparent;
}
</style>

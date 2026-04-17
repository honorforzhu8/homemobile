<template>
  <div class="personal-info-collection-view">
    <!-- 返回按钮 -->
    <div class="back-header px-4 py-3 d-flex align-center">
      <v-btn
        icon
        variant="text"
        size="small"
        @click="goBack"
      >
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <span class="text-h6 font-weight-medium ml-2">个人信息收集清单</span>
    </div>

    <!-- 内容区域 -->
    <div class="content-area pa-4">
      <h1 class="text-h5 font-weight-bold mb-4">《成家》个人信息收集清单</h1>

      <v-card class="mb-4" flat>
        <v-table class="info-table">
          <thead>
            <tr>
              <th class="text-left" style="width: 25%;">场景/业务功能</th>
              <th class="text-left" style="width: 35%;">个人信息种类</th>
              <th class="text-left" style="width: 40%;">目的</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowspan="2">注册登录</td>
              <td>手机号码</td>
              <td>用于注册创建账号和登录</td>
            </tr>
            <tr>
              <td>头像、昵称</td>
              <td>用于完善网络身份标识</td>
            </tr>
            <tr>
              <td rowspan="2">第三方账号登录</td>
              <td>第三方账号</td>
              <td>用于使用第三方账号授权登录的情形</td>
            </tr>
            <tr>
              <td>头像、昵称、性别、地区</td>
              <td>用于完善网络身份标识</td>
            </tr>
            <tr>
              <td>实名认证</td>
              <td>姓名、身份证号码、手机号、人脸对比信息</td>
              <td>用于实名认证核验时会涉及人脸识别信息，届时将会依法取得单独授权</td>
            </tr>
            <tr>
              <td>学历自动认证</td>
              <td>学历证明文件</td>
              <td>用于学历认证，届时将会依法取得单独授权</td>
            </tr>
            <tr>
              <td>学历人工认证</td>
              <td>学历人工查询信息（中国大陆地区：学信网在线报告验证码、毕业证书照片及毕业证书编号；港澳台或海外：学位学历认证书编号）或学历人工审核信息（学生证/成绩单/录取通知书/毕业证书，任选两种提供）</td>
              <td>用于学历认证，届时将会依法取得单独授权</td>
            </tr>
            <tr>
              <td>交友信息</td>
              <td>身高、学校、收入、职业、个人介绍、兴趣爱好、位置</td>
              <td>交友匹配与同城服务</td>
            </tr>
            <tr>
              <td rowspan="2">使用过程中</td>
              <td>设备信息（唯一设备标识符、国际移动设备身份码IMEI、网络设备硬件MAC地址、广告标识符IDFA、设备机型、操作系统及版本、设备安装软件列表、应用包名、客户端版本、设备分辨率、设备设置、CPU信息、内存信息、电池使用情况、IP地址、GPS位置以及能够提供相关信息的WLAN接入点、蓝牙和基站传感器信息）</td>
              <td>用于安全保障</td>
            </tr>
            <tr>
              <td>日志信息（登录账号、IP地址、运营商信息、网络环境、WIFI状态信息）</td>
              <td>用于安全保障</td>
            </tr>
            <tr>
              <td>上传和发布信息</td>
              <td>昵称、头像和发布信息（含图片/视频）</td>
              <td>用于展示用户发布的信息</td>
            </tr>
            <tr>
              <td>充值</td>
              <td>充值记录、消费记录</td>
              <td>统计用户账户的充值记录、消费记录</td>
            </tr>
            <tr>
              <td>客服响应</td>
              <td>用户联系方式、通信/通话记录和内容、其他客服解决问题所必要的信息</td>
              <td>用于客服服务及争议处理</td>
            </tr>
            <tr>
              <td>个性化推荐</td>
              <td>用户使用服务过程中产生的关注、搜索、浏览偏好、反馈、发布、评论、地理位置</td>
              <td>提供个性化内容推荐、展示或推送用户可能感兴趣的其他用户或者推送更合适用户的特定功能或服务</td>
            </tr>
            <tr>
              <td>相关权限</td>
              <td>相机、位置、存储、麦克风、日历、应用列表、通知</td>
              <td>相机：扫码、拍照、上传图片<br>位置：显示附近的人<br>存储：存储APP内图片资源<br>麦克风：语音聊天<br>日历：用户向日历中添加提醒<br>应用列表：安全风控<br>通知：及时收到系统或好友发送消息的通知<br>上述权限仅在特定场景下用户使用相关功能时才会申请访问，用户拒绝不影响用户使用其他功能。</td>
            </tr>
          </tbody>
        </v-table>
      </v-card>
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
  appStore.setPageTitle('个人信息收集清单')
})
</script>

<script lang="ts">
export default {
  name: 'PersonalInfoCollectionView',
}
</script>

<style scoped lang="scss">
.personal-info-collection-view {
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

.content-area {
  max-width: 100%;
  overflow-x: auto;
}

.info-table {
  font-size: 13px;

  th {
    background-color: #f5f5f5;
    font-weight: 600;
    padding: 12px 8px;
    border-bottom: 1px solid #e0e0e0;
  }

  td {
    padding: 12px 8px;
    border-bottom: 1px solid #f0f0f0;
    vertical-align: top;
    line-height: 1.6;
  }

  tr:last-child td {
    border-bottom: none;
  }
}
</style>

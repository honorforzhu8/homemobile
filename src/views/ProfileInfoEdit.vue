<template>
  <div class="profile-info-edit-view">
    <!-- 顶部导航栏 -->
    <v-app-bar elevation="0" color="white" height="56" class="app-bar">
      <template #prepend>
        <v-btn icon="mdi-arrow-left" variant="text" @click="goBack" />
      </template>
      <template #title>
        <span class="page-title">编辑资料</span>
      </template>
    </v-app-bar>

    <!-- 基本信息区域 -->
    <div class="info-section">
      <div class="info-item" @click="openNicknameDialog">
        <span class="info-label">昵称</span>
        <div class="info-value-with-arrow">
          <span class="info-value">{{ profile.nickname || '春雪化风' }}</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openGenderDialog">
        <span class="info-label">性别</span>
        <div class="info-value-with-arrow">
          <span class="info-value text-grey">{{ profile.gender }}</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openBirthdayDialog">
        <span class="info-label">生日</span>
        <div class="info-value-with-arrow">
          <span class="info-value">{{ profile.birthday }}</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openHeightDialog">
        <span class="info-label">身高</span>
        <div class="info-value-with-arrow">
          <span class="info-value">172cm</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openLocationDialog">
        <span class="info-label">居住地</span>
        <div class="info-value-with-arrow">
          <span class="info-value text-grey">上海 松江区</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openHometownDialog">
        <span class="info-label">家乡</span>
        <div class="info-value-with-arrow">
          <span class="info-value">湖北 武汉</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openResidenceDialog">
        <span class="info-label">户口所在地</span>
        <div class="info-value-with-arrow">
          <span class="info-value">湖北 武汉</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openMarriageDialog">
        <span class="info-label">婚姻状况</span>
        <div class="info-value-with-arrow">
          <span class="info-value text-grey">{{ profile.marriage }}</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openGoalDialog">
        <span class="info-label">脱单目标</span>
        <div class="info-value-with-arrow">
          <span class="info-value">时机成熟就结婚</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openStatusDialog">
        <span class="info-label">感情状态</span>
        <div class="info-value-with-arrow">
          <span class="info-value">正在寻觅</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
    </div>

    <!-- 个人信息标题 -->
    <div class="section-title">个人信息</div>

    <!-- 个人信息区域 -->
    <div class="info-section">
      <div class="info-item" @click="openSchoolDialog">
        <span class="info-label">所属院校</span>
        <div class="info-value-with-arrow">
          <span :class="['info-value', { 'text-grey': !profile.school }]">
            {{ profile.school || '请输入就读学校（全称）' }}
          </span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openMajorDialog">
        <span class="info-label">专业</span>
        <div class="info-value-with-arrow">
          <span :class="['info-value', { 'text-grey': !profile.major }]">
            {{ profile.major || '请输入专业名称' }}
          </span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openEducationDialog">
        <span class="info-label">最高学历</span>
        <div class="info-value-with-arrow">
          <span class="info-value"></span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openIndustryDialog">
        <span class="info-label">行业</span>
        <div class="info-value-with-arrow">
          <span class="info-value">IT/互联网</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openJobDialog">
        <span class="info-label">职业</span>
        <div class="info-value-with-arrow">
          <span class="info-value">研发</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openCompanyDialog">
        <span class="info-label">公司</span>
        <div class="info-value-with-arrow">
          <span :class="['info-value', { 'text-grey': !profile.company }]">
            {{ profile.company || '请选择公司地址' }}
          </span>
          <span v-if="!profile.company" class="required-dot"></span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
      <div class="info-item" @click="openSalaryDialog">
        <span class="info-label">年薪</span>
        <div class="info-value-with-arrow">
          <span class="info-value">保密</span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
    </div>

    <!-- 微信号区域 -->
    <div class="info-section">
      <div class="info-item" @click="openWechatDialog">
        <span class="info-label">微信号</span>
        <div class="info-value-with-arrow">
          <span :class="['info-value', { 'text-grey text-small': !profile.wechat }]">
            {{ profile.wechat || '仅作为紧急联系方式，不会暴露给用户' }}
          </span>
          <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
        </div>
      </div>
    </div>

    <!-- 底部保存按钮 -->
    <div class="bottom-actions">
      <v-btn
        color="success"
        block
        rounded
        size="large"
        @click="saveProfile"
      >
        保存
      </v-btn>
    </div>

    <!-- 身高选择弹窗 -->
    <v-dialog v-model="heightDialog" max-width="300">
      <v-card>
        <v-card-title class="text-h6 pa-4">选择身高</v-card-title>
        <v-card-text class="pa-4">
          <v-slider
            v-model="profile.height"
            :min="140"
            :max="220"
            :step="1"
            thumb-label
            show-ticks
          />
          <div class="text-center text-h6 mt-4">{{ profile.height }}cm</div>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="heightDialog = false">取消</v-btn>
          <v-btn color="primary" @click="confirmHeight">确定</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 生日选择弹窗 -->
    <v-dialog v-model="birthdayDialog" max-width="320">
      <v-card>
        <v-card-title class="text-h6 pa-4">选择生日</v-card-title>
        <v-card-text class="pa-4">
          <v-date-picker
            v-model="birthdayDate"
            :max="maxBirthday"
            :min="minBirthday"
            show-adjacent-months
            hide-header
            color="primary"
          />
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="birthdayDialog = false">取消</v-btn>
          <v-btn color="primary" @click="confirmBirthday">确定</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 选择弹窗通用组件 -->
    <v-dialog v-model="selectDialog.show" max-width="300">
      <v-card>
        <v-card-title class="text-h6 pa-4">{{ selectDialog.title }}</v-card-title>
        <v-list>
          <v-list-item
            v-for="item in selectDialog.options"
            :key="item"
            link
            @click="confirmSelect(item)"
          >
            <v-list-item-title>{{ item }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-card>
    </v-dialog>

    <!-- 输入弹窗通用组件 -->
    <v-dialog v-model="inputDialog.show" max-width="300">
      <v-card>
        <v-card-title class="text-h6 pa-4">{{ inputDialog.title }}</v-card-title>
        <v-card-text class="pa-4">
          <v-text-field
            v-model="inputDialog.value"
            :label="inputDialog.label"
            variant="outlined"
            hide-details
          />
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="inputDialog.show = false">取消</v-btn>
          <v-btn color="primary" @click="confirmInput">确定</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 院校输入弹窗 -->
    <v-dialog v-model="schoolDialog.show" max-width="320">
      <v-card>
        <v-card-title class="text-h6 pa-4">填写所在的院校</v-card-title>
        <v-card-text class="pa-4">
          <v-radio-group v-model="schoolDialog.status" row class="mb-4">
            <v-radio label="在校" value="在校"></v-radio>
            <v-radio label="已毕业" value="已毕业"></v-radio>
          </v-radio-group>
          <v-text-field
            v-model="schoolDialog.value"
            label="请输入院校名称"
            variant="outlined"
            hide-details
          />
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="schoolDialog.show = false">取消</v-btn>
          <v-btn color="primary" @click="confirmSchoolInput">确定</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 地理位置选择弹窗 -->
    <v-dialog v-model="locationDialog.show" max-width="360" scrollable>
      <v-card>
        <v-card-title class="text-h6 pa-4">
          {{ locationDialog.step === 'province' ? '选择省份' : '选择城市' }}
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-0 location-list">
          <!-- 省份列表 -->
          <v-list v-if="locationDialog.step === 'province'" density="compact">
            <v-list-item
              v-for="province in provinces"
              :key="province.name"
              link
              @click="selectProvince(province)"
            >
              <v-list-item-title>{{ province.name }}</v-list-item-title>
              <template #append>
                <v-icon size="small" color="grey">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
          </v-list>
          <!-- 城市列表 -->
          <v-list v-else density="compact">
            <v-list-item
              v-for="city in currentCities"
              :key="city"
              link
              @click="selectCity(city)"
            >
              <v-list-item-title>{{ city }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card-text>
        <v-divider />
        <v-card-actions class="pa-4">
          <v-btn
            v-if="locationDialog.step === 'city'"
            variant="text"
            @click="locationDialog.step = 'province'"
          >
            返回省份
          </v-btn>
          <v-spacer />
          <v-btn variant="text" @click="locationDialog.show = false">取消</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>


  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 页面挂载时检查sessionStorage中的选择结果
onMounted(() => {
  // 检查行业选择
  const selectedIndustry = sessionStorage.getItem('selectedIndustry')
  if (selectedIndustry) {
    profile.industry = selectedIndustry
    sessionStorage.removeItem('selectedIndustry')
  }
  // 检查职业选择
  const selectedJob = sessionStorage.getItem('selectedJob')
  if (selectedJob) {
    profile.job = selectedJob
    sessionStorage.removeItem('selectedJob')
  }
  // 检查公司选择
  const selectedCompany = sessionStorage.getItem('selectedCompany')
  if (selectedCompany) {
    profile.company = selectedCompany
    sessionStorage.removeItem('selectedCompany')
  }
  // 检查婚姻状态选择
  const selectedMarriage = sessionStorage.getItem('selectedMarriage')
  if (selectedMarriage) {
    profile.marriage = selectedMarriage
    sessionStorage.removeItem('selectedMarriage')
  }
})

// 用户资料数据
const profile = reactive({
  nickname: '春雪化风',
  gender: '男',
  birthday: '1990-11-01',
  height: 172,
  location: '上海 松江区',
  hometown: '湖北 武汉',
  residence: '湖北 武汉',
  marriage: '未婚',
  goal: '时机成熟就结婚',
  status: '正在寻觅',
  school: '',
  major: '',
  education: '',
  industry: 'IT/互联网',
  job: '研发',
  company: '',
  salary: '保密',
  wechat: '',
})

// 弹窗状态
const heightDialog = ref(false)
const birthdayDialog = ref(false)
const birthdayDate = ref<Date>(new Date('1990-11-01'))

// 生日范围限制（18-70岁）
const today = new Date()
const maxBirthday = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())
const minBirthday = new Date(today.getFullYear() - 70, today.getMonth(), today.getDate())

const selectDialog = reactive({
  show: false,
  title: '',
  options: [] as string[],
  field: '',
})

const inputDialog = reactive({
  show: false,
  title: '',
  label: '',
  value: '',
  field: ''
})

// 院校弹窗状态
const schoolDialog = reactive({
  show: false,
  status: '在校',
  value: ''
})

// 地理位置选择弹窗状态
const locationDialog = ref({
  show: false,
  step: 'province' as 'province' | 'city',
  field: '' as 'hometown' | 'residence' | 'location',
  selectedProvince: '',
})



// 当前显示的城市列表
const currentCities = ref<string[]>([])

// 中国省份城市数据
const provinces = [
  {
    name: '北京',
    cities: ['北京市']
  },
  {
    name: '天津',
    cities: ['天津市']
  },
  {
    name: '河北',
    cities: ['石家庄', '唐山', '秦皇岛', '邯郸', '邢台', '保定', '张家口', '承德', '沧州', '廊坊', '衡水']
  },
  {
    name: '山西',
    cities: ['太原', '大同', '阳泉', '长治', '晋城', '朔州', '晋中', '运城', '忻州', '临汾', '吕梁']
  },
  {
    name: '内蒙古',
    cities: ['呼和浩特', '包头', '乌海', '赤峰', '通辽', '鄂尔多斯', '呼伦贝尔', '巴彦淖尔', '乌兰察布', '兴安', '锡林郭勒', '阿拉善']
  },
  {
    name: '辽宁',
    cities: ['沈阳', '大连', '鞍山', '抚顺', '本溪', '丹东', '锦州', '营口', '阜新', '辽阳', '盘锦', '铁岭', '朝阳', '葫芦岛']
  },
  {
    name: '吉林',
    cities: ['长春', '吉林', '四平', '辽源', '通化', '白山', '松原', '白城', '延边']
  },
  {
    name: '黑龙江',
    cities: ['哈尔滨', '齐齐哈尔', '鸡西', '鹤岗', '双鸭山', '大庆', '伊春', '佳木斯', '七台河', '牡丹江', '黑河', '绥化', '大兴安岭']
  },
  {
    name: '上海',
    cities: ['上海市']
  },
  {
    name: '江苏',
    cities: ['南京', '无锡', '徐州', '常州', '苏州', '南通', '连云港', '淮安', '盐城', '扬州', '镇江', '泰州', '宿迁']
  },
  {
    name: '浙江',
    cities: ['杭州', '宁波', '温州', '嘉兴', '湖州', '绍兴', '金华', '衢州', '舟山', '台州', '丽水']
  },
  {
    name: '安徽',
    cities: ['合肥', '芜湖', '蚌埠', '淮南', '马鞍山', '淮北', '铜陵', '安庆', '黄山', '滁州', '阜阳', '宿州', '六安', '亳州', '池州', '宣城']
  },
  {
    name: '福建',
    cities: ['福州', '厦门', '莆田', '三明', '泉州', '漳州', '南平', '龙岩', '宁德']
  },
  {
    name: '江西',
    cities: ['南昌', '景德镇', '萍乡', '九江', '新余', '鹰潭', '赣州', '吉安', '宜春', '抚州', '上饶']
  },
  {
    name: '山东',
    cities: ['济南', '青岛', '淄博', '枣庄', '东营', '烟台', '潍坊', '济宁', '泰安', '威海', '日照', '莱芜', '临沂', '德州', '聊城', '滨州', '菏泽']
  },
  {
    name: '河南',
    cities: ['郑州', '开封', '洛阳', '平顶山', '安阳', '鹤壁', '新乡', '焦作', '濮阳', '许昌', '漯河', '三门峡', '南阳', '商丘', '信阳', '周口', '驻马店']
  },
  {
    name: '湖北',
    cities: ['武汉', '黄石', '十堰', '宜昌', '襄阳', '鄂州', '荆门', '孝感', '荆州', '黄冈', '咸宁', '随州', '恩施', '仙桃', '潜江', '天门', '神农架']
  },
  {
    name: '湖南',
    cities: ['长沙', '株洲', '湘潭', '衡阳', '邵阳', '岳阳', '常德', '张家界', '益阳', '郴州', '永州', '怀化', '娄底', '湘西']
  },
  {
    name: '广东',
    cities: ['广州', '韶关', '深圳', '珠海', '汕头', '佛山', '江门', '湛江', '茂名', '肇庆', '惠州', '梅州', '汕尾', '河源', '阳江', '清远', '东莞', '中山', '潮州', '揭阳', '云浮']
  },
  {
    name: '广西',
    cities: ['南宁', '柳州', '桂林', '梧州', '北海', '防城港', '钦州', '贵港', '玉林', '百色', '贺州', '河池', '来宾', '崇左']
  },
  {
    name: '海南',
    cities: ['海口', '三亚', '三沙', '儋州', '五指山', '琼海', '文昌', '万宁', '东方', '定安', '屯昌', '澄迈', '临高', '白沙', '昌江', '乐东', '陵水', '保亭', '琼中']
  },
  {
    name: '重庆',
    cities: ['重庆市']
  },
  {
    name: '四川',
    cities: ['成都', '自贡', '攀枝花', '泸州', '德阳', '绵阳', '广元', '遂宁', '内江', '乐山', '南充', '眉山', '宜宾', '广安', '达州', '雅安', '巴中', '资阳', '阿坝', '甘孜', '凉山']
  },
  {
    name: '贵州',
    cities: ['贵阳', '六盘水', '遵义', '安顺', '毕节', '铜仁', '黔西南', '黔东南', '黔南']
  },
  {
    name: '云南',
    cities: ['昆明', '曲靖', '玉溪', '保山', '昭通', '丽江', '普洱', '临沧', '楚雄', '红河', '文山', '西双版纳', '大理', '德宏', '怒江', '迪庆']
  },
  {
    name: '西藏',
    cities: ['拉萨', '日喀则', '昌都', '林芝', '山南', '那曲', '阿里']
  },
  {
    name: '陕西',
    cities: ['西安', '铜川', '宝鸡', '咸阳', '渭南', '延安', '汉中', '榆林', '安康', '商洛']
  },
  {
    name: '甘肃',
    cities: ['兰州', '嘉峪关', '金昌', '白银', '天水', '武威', '张掖', '平凉', '酒泉', '庆阳', '定西', '陇南', '临夏', '甘南']
  },
  {
    name: '青海',
    cities: ['西宁', '海东', '海北', '黄南', '海南', '果洛', '玉树', '海西']
  },
  {
    name: '宁夏',
    cities: ['银川', '石嘴山', '吴忠', '固原', '中卫']
  },
  {
    name: '新疆',
    cities: ['乌鲁木齐', '克拉玛依', '吐鲁番', '哈密', '昌吉', '博尔塔拉', '巴音郭楞', '阿克苏', '克孜勒苏', '喀什', '和田', '伊犁', '塔城', '阿勒泰', '石河子', '阿拉尔', '图木舒克', '五家渠', '北屯', '铁门关', '双河', '可克达拉', '昆玉', '胡杨河', '新星']
  },
  {
    name: '台湾',
    cities: ['台北', '高雄', '台中', '台南', '基隆', '新竹', '嘉义']
  },
  {
    name: '香港',
    cities: ['香港特别行政区']
  },
  {
    name: '澳门',
    cities: ['澳门特别行政区']
  }
]

// 选项数据
const genderOptions = ['男', '女']
const marriageOptions = ['未婚', '离异', '丧偶']
const goalOptions = ['时机成熟就结婚', '1-2年内结婚', '3-5年内结婚', '想恋爱但不想结婚']
const statusOptions = ['正在寻觅', '佛系交友', '暂时不找']
const educationOptions = ['高中及以下', '大专', '本科', '硕士', '博士']
const industryOptions = ['IT/互联网', '金融', '教育', '医疗', '制造业', '房地产', '服务业', '公务员', '其他']
const jobOptions = ['研发', '产品', '运营', '市场', '销售', '设计', '人力资源', '财务', '行政', '其他']
const salaryOptions = ['保密', '10万以下', '10-20万', '20-30万', '30-50万', '50-100万', '100万以上']

// 打开弹窗方法
const openHeightDialog = () => {
  heightDialog.value = true
}

const confirmHeight = () => {
  heightDialog.value = false
}

const openGenderDialog = () => {
  selectDialog.title = '选择性别'
  selectDialog.options = genderOptions
  selectDialog.field = 'gender'
  selectDialog.show = true
}

const openMarriageDialog = () => {
  // 跳转到婚姻认证页面
  router.push({
    path: '/marriage-verify',
    query: { current: profile.marriage }
  })
}

const openBirthdayDialog = () => {
  // 解析当前生日
  if (profile.birthday) {
    birthdayDate.value = new Date(profile.birthday)
  }
  birthdayDialog.value = true
}

const confirmBirthday = () => {
  if (birthdayDate.value) {
    const year = birthdayDate.value.getFullYear()
    const month = String(birthdayDate.value.getMonth() + 1).padStart(2, '0')
    const day = String(birthdayDate.value.getDate()).padStart(2, '0')
    profile.birthday = `${year}-${month}-${day}`
  }
  birthdayDialog.value = false
}

const openGoalDialog = () => {
  selectDialog.title = '选择脱单目标'
  selectDialog.options = goalOptions
  selectDialog.field = 'goal'
  selectDialog.show = true
}

const openStatusDialog = () => {
  selectDialog.title = '选择感情状态'
  selectDialog.options = statusOptions
  selectDialog.field = 'status'
  selectDialog.show = true
}

const openEducationDialog = () => {
  selectDialog.title = '选择最高学历'
  selectDialog.options = educationOptions
  selectDialog.field = 'education'
  selectDialog.show = true
}

const openIndustryDialog = () => {
  // 跳转到行业选择页面
  router.push({
    path: '/industry-select',
    query: { current: profile.industry }
  })
}

const openJobDialog = () => {
  // 跳转到职业选择页面
  router.push({
    path: '/job-select',
    query: { current: profile.job }
  })
}

const openSalaryDialog = () => {
  selectDialog.title = '选择年薪'
  selectDialog.options = salaryOptions
  selectDialog.field = 'salary'
  selectDialog.show = true
}

const openCompanyDialog = () => {
  // 跳转到公司搜索页面
  router.push('/company-search')
}

const openSchoolDialog = () => {
  inputDialog.title = '填写毕业院校'
  inputDialog.label = '请输入就读学校（全称）'
  inputDialog.value = profile.school
  inputDialog.field = 'school'
  inputDialog.show = true
}

const openMajorDialog = () => {
  inputDialog.title = '填写专业'
  inputDialog.label = '请输入专业名称'
  inputDialog.value = profile.major
  inputDialog.field = 'major'
  inputDialog.show = true
}

const openWechatDialog = () => {
  inputDialog.title = '填写微信号'
  inputDialog.label = '微信号'
  inputDialog.value = profile.wechat
  inputDialog.field = 'wechat'
  inputDialog.show = true
}

const openLocationDialog = () => {
  locationDialog.value.field = 'location'
  locationDialog.value.step = 'province'
  locationDialog.value.selectedProvince = ''
  locationDialog.value.show = true
}

const openHometownDialog = () => {
  locationDialog.value.field = 'hometown'
  locationDialog.value.step = 'province'
  locationDialog.value.selectedProvince = ''
  locationDialog.value.show = true
}

const openResidenceDialog = () => {
  locationDialog.value.field = 'residence'
  locationDialog.value.step = 'province'
  locationDialog.value.selectedProvince = ''
  locationDialog.value.show = true
}

// 选择省份
const selectProvince = (province: { name: string; cities: string[] }) => {
  locationDialog.value.selectedProvince = province.name
  currentCities.value = province.cities
  locationDialog.value.step = 'city'
}

// 选择城市
const selectCity = (city: string) => {
  const fullLocation = `${locationDialog.value.selectedProvince} ${city}`
  const field = locationDialog.value.field
  profile[field] = fullLocation
  locationDialog.value.show = false
}

// 确认选择
const confirmSelect = (value: string) => {
  const field = selectDialog.field as keyof typeof profile
  profile[field] = value
  selectDialog.show = false
}

// 确认输入
const confirmInput = () => {
  const field = inputDialog.field as keyof typeof profile
  profile[field] = inputDialog.value
  inputDialog.show = false
}

// 确认院校信息输入
const confirmSchoolInput = () => {
  // 可以在这里处理院校和状态信息
  // profile.schoolStatus = schoolDialog.status
  profile.school = schoolDialog.value
  schoolDialog.show = false
}

// 返回
const goBack = () => {
  router.back()
}

// 保存
const saveProfile = () => {
  console.log('保存资料:', profile)
  // TODO: 调用API保存资料
  router.back()
}
</script>

<style scoped lang="scss">
.profile-info-edit-view {
  min-height: 100%;
  background: #f5f5f5;
  padding-bottom: 80px;
}

.app-bar {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);

  .page-title {
    font-size: 18px;
    font-weight: 600;
    color: #191919;
  }
}

.info-section {
  background: #fff;
  margin-bottom: 12px;
  padding-top: 44px; /* 标题栏高度占位，防止内容被遮挡 */
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: #f5f5f5;
  }

  .info-label {
    font-size: 15px;
    color: #191919;
  }

  .info-value {
    font-size: 15px;
    color: #191919;

    &.text-grey {
      color: #999;
    }

    &.text-small {
      font-size: 13px;
    }
  }

  .info-value-with-arrow {
    display: flex;
    align-items: center;
    gap: 4px;

    .required-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      background: #ff4d4f;
      border-radius: 50%;
      margin-left: 4px;
    }
  }
}

.section-title {
  padding: 12px 16px;
  font-size: 16px;
  font-weight: 600;
  color: #191919;
  background: #f5f5f5;
}

.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: #fff;
  border-top: 1px solid #e0e0e0;
}

// 地理位置选择弹窗样式
.location-list {
  max-height: 400px;
  overflow-y: auto;

  .v-list-item {
    min-height: 48px;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    &:active {
      background: #f5f5f5;
    }
  }
}
</style>

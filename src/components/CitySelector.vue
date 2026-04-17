<template>
  <div v-if="modelValue" class="city-selector-overlay" @click.self="close">
    <div class="city-selector-modal">
      <!-- 顶部导航 -->
      <div class="city-selector-header">
        <span class="cancel-btn" @click="close">取消</span>
        <span class="title">选择城市</span>
        <span class="confirm-btn" @click="confirm">确定</span>
      </div>

      <!-- 内容区域 - 左右分栏 -->
      <div class="city-selector-body">
        <!-- 左侧省份列表 -->
        <div class="province-list">
          <div
            v-for="province in provinceList"
            :key="province"
            class="province-item"
            :class="{ active: selectedProvince === province }"
            @click="selectProvince(province)"
          >
            {{ province }}
          </div>
        </div>
        <!-- 右侧城市列表 -->
        <div class="city-list">
          <div
            v-for="city in currentCities"
            :key="city"
            class="city-item"
            :class="{ active: selectedCity === city }"
            @click="selectCity(city)"
          >
            {{ city }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  modelValue: boolean
  defaultCity?: string
  defaultProvince?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  defaultCity: '',
  defaultProvince: ''
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: [data: { province: string; city: string }]
}>()

// 中国省份数据
const provinceData: Record<string, string[]> = {
  '北京': ['北京'],
  '上海': ['上海'],
  '广东': ['广州', '深圳', '珠海', '汕头', '佛山', '韶关', '湛江', '肇庆', '江门', '茂名', '惠州', '梅州', '汕尾', '河源', '阳江', '清远', '东莞', '中山', '潮州', '揭阳', '云浮'],
  '湖北': ['武汉', '黄石', '十堰', '宜昌', '襄阳', '鄂州', '荆门', '孝感', '荆州', '黄冈', '咸宁', '随州', '恩施', '仙桃', '潜江', '天门', '神农架'],
  '浙江': ['杭州', '宁波', '温州', '嘉兴', '湖州', '绍兴', '金华', '衢州', '舟山', '台州', '丽水'],
  '江苏': ['南京', '无锡', '徐州', '常州', '苏州', '南通', '连云港', '淮安', '盐城', '扬州', '镇江', '泰州', '宿迁'],
  '四川': ['成都', '自贡', '攀枝花', '泸州', '德阳', '绵阳', '广元', '遂宁', '内江', '乐山', '南充', '眉山', '宜宾', '广安', '达州', '雅安', '巴中', '资阳', '阿坝', '甘孜', '凉山'],
  '山东': ['济南', '青岛', '淄博', '枣庄', '东营', '烟台', '潍坊', '济宁', '泰安', '威海', '日照', '临沂', '德州', '聊城', '滨州', '菏泽'],
  '河南': ['郑州', '开封', '洛阳', '平顶山', '安阳', '鹤壁', '新乡', '焦作', '濮阳', '许昌', '漯河', '三门峡', '南阳', '商丘', '信阳', '周口', '驻马店', '济源'],
  '福建': ['福州', '厦门', '莆田', '三明', '泉州', '漳州', '南平', '龙岩', '宁德'],
  '湖南': ['长沙', '株洲', '湘潭', '衡阳', '邵阳', '岳阳', '常德', '张家界', '益阳', '郴州', '永州', '怀化', '娄底', '湘西'],
  '安徽': ['合肥', '芜湖', '蚌埠', '淮南', '马鞍山', '淮北', '铜陵', '安庆', '黄山', '滁州', '阜阳', '宿州', '六安', '亳州', '池州', '宣城'],
  '河北': ['石家庄', '唐山', '秦皇岛', '邯郸', '邢台', '保定', '张家口', '承德', '沧州', '廊坊', '衡水'],
  '陕西': ['西安', '铜川', '宝鸡', '咸阳', '渭南', '延安', '汉中', '榆林', '安康', '商洛'],
  '辽宁': ['沈阳', '大连', '鞍山', '抚顺', '本溪', '丹东', '锦州', '营口', '阜新', '辽阳', '盘锦', '铁岭', '朝阳', '葫芦岛'],
  '重庆': ['重庆'],
  '天津': ['天津'],
  '江西': ['南昌', '景德镇', '萍乡', '九江', '新余', '鹰潭', '赣州', '吉安', '宜春', '抚州', '上饶'],
  '山西': ['太原', '大同', '阳泉', '长治', '晋城', '朔州', '晋中', '运城', '忻州', '临汾', '吕梁'],
  '广西': ['南宁', '柳州', '桂林', '梧州', '北海', '防城港', '钦州', '贵港', '玉林', '百色', '贺州', '河池', '来宾', '崇左'],
  '云南': ['昆明', '曲靖', '玉溪', '保山', '昭通', '丽江', '普洱', '临沧', '楚雄', '红河', '文山', '西双版纳', '大理', '德宏', '怒江', '迪庆'],
  '黑龙江': ['哈尔滨', '齐齐哈尔', '鸡西', '鹤岗', '双鸭山', '大庆', '伊春', '佳木斯', '七台河', '牡丹江', '黑河', '绥化', '大兴安岭'],
  '吉林': ['长春', '吉林', '四平', '辽源', '通化', '白山', '松原', '白城', '延边'],
  '贵州': ['贵阳', '六盘水', '遵义', '安顺', '毕节', '铜仁', '黔西南', '黔东南', '黔南'],
  '甘肃': ['兰州', '嘉峪关', '金昌', '白银', '天水', '武威', '张掖', '平凉', '酒泉', '庆阳', '定西', '陇南', '临夏', '甘南'],
  '海南': ['海口', '三亚', '三沙', '儋州', '五指山', '琼海', '文昌', '万宁', '东方', '定安', '屯昌', '澄迈', '临高', '白沙', '昌江', '乐东', '陵水', '保亭', '琼中'],
  '内蒙古': ['呼和浩特', '包头', '乌海', '赤峰', '通辽', '鄂尔多斯', '呼伦贝尔', '巴彦淖尔', '乌兰察布', '兴安', '锡林郭勒', '阿拉善'],
  '新疆': ['乌鲁木齐', '克拉玛依', '吐鲁番', '哈密', '昌吉', '博尔塔拉', '巴音郭楞', '阿克苏', '克孜勒苏', '喀什', '和田', '伊犁', '塔城', '阿勒泰', '石河子', '阿拉尔', '图木舒克', '五家渠', '北屯', '铁门关', '双河', '可克达拉', '昆玉', '胡杨河', '新星'],
  '西藏': ['拉萨', '日喀则', '昌都', '林芝', '山南', '那曲', '阿里'],
  '青海': ['西宁', '海东', '海北', '黄南', '海南', '果洛', '玉树', '海西'],
  '宁夏': ['银川', '石嘴山', '吴忠', '固原', '中卫'],
  '台湾': ['台北', '新北', '桃园', '台中', '台南', '高雄', '基隆', '新竹', '嘉义'],
  '香港': ['香港'],
  '澳门': ['澳门']
}

const provinceList = Object.keys(provinceData)

// 选中状态
const selectedProvince = ref('')
const selectedCity = ref('')

// 当前省份对应的城市列表
const currentCities = computed(() => {
  if (!selectedProvince.value) return []
  return provinceData[selectedProvince.value] || []
})

// 初始化默认值
watch(() => props.modelValue, (val) => {
  if (val) {
    if (props.defaultProvince && provinceList.includes(props.defaultProvince)) {
      selectedProvince.value = props.defaultProvince
    } else {
      selectedProvince.value = provinceList[0]
    }
    if (props.defaultCity) {
      selectedCity.value = props.defaultCity
    } else {
      // 默认选中第一个城市
      selectedCity.value = currentCities.value[0] || ''
    }
  }
}, { immediate: true })

// 选择省份
const selectProvince = (province: string) => {
  selectedProvince.value = province
  // 切换省份时，默认选中该省第一个城市
  selectedCity.value = provinceData[province][0] || ''
}

// 选择城市
const selectCity = (city: string) => {
  selectedCity.value = city
}

// 关闭
const close = () => {
  emit('update:modelValue', false)
}

// 确认选择
const confirm = () => {
  if (selectedCity.value) {
    emit('confirm', {
      province: selectedProvince.value,
      city: selectedCity.value
    })
  }
  close()
}
</script>

<style scoped>
.city-selector-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2500;
}

.city-selector-modal {
  background: #fff;
  width: 100%;
  max-width: 430px;
  border-radius: 20px 20px 0 0;
  animation: slideUp 0.3s ease;
  display: flex;
  flex-direction: column;
  max-height: 70vh;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

/* 顶部导航 */
.city-selector-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.cancel-btn {
  font-size: 15px;
  color: #999;
  cursor: pointer;
}

.title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
}

.confirm-btn {
  font-size: 15px;
  color: #07c160;
  cursor: pointer;
  font-weight: 500;
}

/* 内容区域 */
.city-selector-body {
  display: flex;
  flex: 1;
  overflow: hidden;
  height: 400px;
}

/* 左侧省份列表 */
.province-list {
  width: 100px;
  background: #f8f8f8;
  overflow-y: auto;
  flex-shrink: 0;
}

.province-list::-webkit-scrollbar {
  display: none;
}

.province-item {
  padding: 16px 12px;
  font-size: 14px;
  color: #666;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.province-item.active {
  background: #fff;
  color: #333;
  font-weight: 600;
}

.province-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 20px;
  background: #07c160;
  border-radius: 0 2px 2px 0;
}

/* 右侧城市列表 */
.city-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px 16px;
}

.city-list::-webkit-scrollbar {
  display: none;
}

.city-item {
  padding: 14px 16px;
  font-size: 15px;
  color: #333;
  cursor: pointer;
  border-radius: 8px;
  margin-bottom: 4px;
  transition: all 0.2s;
}

.city-item:active {
  background: #f5f5f5;
}

.city-item.active {
  background: #e8f5e9;
  color: #07c160;
  font-weight: 500;
}
</style>

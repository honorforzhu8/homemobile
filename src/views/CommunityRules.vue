<template>
  <div class="community-rules">
    <!-- 顶部导航 -->
    <div class="header">
      <button class="back-btn" @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </button>
      <div class="header-title">成家立业平台信息内容管理规范</div>
      <div class="header-right"></div>
    </div>

    <!-- 内容区域 -->
    <div class="content">
      <!-- 引言 -->
      <div class="intro">
        <h2>引言</h2>
        <p>根据《网络信息内容生态治理规定》，本平台可能采取删除违规内容、断开违规内容链接、暂停或终止违规用户账号功能、警告、封禁账号等方式，对以下违法、不良信息或存在危害的行为进行处理。</p>
      </div>

      <!-- 禁止内容 -->
      <div class="section">
        <h2>禁止内容</h2>

        <!-- （一）危害国家政治安全 -->
        <div class="rule-section">
          <h3>（一）危害国家政治安全</h3>
          <ul class="rule-list">
            <li>反对宪法所确定的基本原则的</li>
            <li>危害国家安全，泄露国家秘密，颠覆国家政权，破坏国家统一的</li>
            <li>损害国家荣誉和利益的</li>
            <li>煽动民族仇恨、民族歧视，破坏民族团结的</li>
            <li>破坏国家宗教政策，宣扬邪教和封建迷信的</li>
            <li>歪曲、丑化、亵渎、否定英雄烈士事迹和精神，以侮辱、诽谤或者其他方式侵害英雄烈士的姓名、肖像、名誉、荣誉的</li>
            <li>利用党旗、党徽、国旗、国徽、国歌等代表党和国家形象的标识及内容，或者借国家重大活动、重大纪念日和国家机关及其工作人员名义等开展活动的</li>
            <li>宣扬恐怖主义、极端主义或者煽动实施恐怖活动、极端主义活动的</li>
            <li>散布谣言，扰乱社会秩序，破坏社会稳定的</li>
            <li>散布淫秽、色情、赌博、暴力、凶杀、恐怖或者教唆犯罪的</li>
            <li>侮辱或者诽谤他人，侵害他人名誉、隐私和合法权益的</li>
            <li>不遵守法律法规底线、社会主义制度底线、国家利益底线、公民合法权益底线、社会公共秩序底线、道德风尚底线和信息真实性底线的"七条底线"要求的</li>
            <li>其他可能引起或已经引起不良影响的政治话题</li>
            <li>已在网络禁播黑名单中的内容</li>
          </ul>
        </div>

        <!-- （二）涉黄赌毒、传销、洗钱、诈骗 -->
        <div class="rule-section">
          <h3>（二）涉黄赌毒、传销、洗钱、诈骗</h3>
          <ul class="rule-list">
            <li>传播淫秽色情行为或内容的</li>
            <li>宣传、参与、举办大金额钱财、高价值物品赌博行为或内容的</li>
            <li>宣传毒品样品、吸食或注射方式、讲解制作、教唆尝试等所有与毒品相关内容的</li>
            <li>组织、宣传、诱导用户加入传销或有传销嫌疑的不知名机构的</li>
            <li>帮助、出售、提供实名、手机号或注册账号等个人信息进行核验</li>
            <li>非法买卖、出租、出借电话卡、物联网卡、电信线路、短信端口、银行账户、支付账户、互联网账号等，或提供实名核验帮助；或假冒他人身份或者虚构代理关系开立前述卡、账户、账号</li>
            <li>帮助他人通过虚拟货币交易等方式洗钱</li>
            <li>诱导他人至第三方软件进行诈骗，包括交易诈骗、裸聊诈骗、网络刷单诈骗、投资理财诈骗、"杀猪盘"诈骗等</li>
            <li>以交友、恋爱等理由，诱导他人线上或线下进行投资、充值、消费、拼单、转账等</li>
            <li>假冒官方客服、正规网站，以短信、站内私信或链接等形式提示虚假中奖信息的</li>
            <li>法律、行政法规禁止的其他内容</li>
          </ul>
        </div>

        <!-- （三）性或性暗示、性挑逗 -->
        <div class="rule-section">
          <h3>（三）性或性暗示、性挑逗</h3>
          <ul class="rule-list">
            <li>散步淫秽、色情内容，以及色情擦边内容行为</li>
            <li>发布带有色情暗示、挑逗性的文字、图片、视频、语音、外部网站链接和二维码等内容</li>
            <li>展示的动作、姿势，部位，拍照角度或者话题暗喻达到性暗示目的或容易使人产生性联想的</li>
            <li>展示性相关用品或其他物件明示暗喻达到性联想目的</li>
            <li>展示低俗文字、链接、图片、音乐等信息内容的</li>
            <li>宣扬或美化性犯罪、性暴力、性交易、性骚扰、性侮辱等不良言论话题的</li>
            <li>详细描述境内外性交易场所、性工作者体验或性交易教程等言论话题的</li>
            <li>其他具有性暗示、性挑逗的行为或内容</li>
          </ul>
        </div>

        <!-- （四）血腥、惊悚、残忍 -->
        <div class="rule-section">
          <h3>（四）血腥、惊悚、残忍</h3>
          <ul class="rule-list">
            <li>展示自残自虐、血腥暴力、恶心恶俗等易令人不适的行为或内容，如：刀片割伤、生吃活物等</li>
            <li>宣传或销售大杀伤武器、非法药品或设备工具的行为或内容的</li>
            <li>传播引导自杀游戏的，怂恿他人自杀或自残的</li>
            <li>故意伤害、危及他人生命安全的</li>
            <li>影视、游戏画面出现过于血腥暴力内容的</li>
            <li>食用、捕杀、采集、贩卖野生或珍稀保护动植物、虐待动物的</li>
            <li>展示宰杀动物过程引起他人不适的行为或内容</li>
          </ul>
        </div>

        <!-- （五）辱骂、恐吓、威胁、污蔑诽谤 -->
        <div class="rule-section">
          <h3>（五）辱骂、恐吓、威胁、污蔑诽谤</h3>
          <ul class="rule-list">
            <li>基于个人的智力、外貌、人格特征、学历、收入、职业身份、社会地位、群体状况、身体特征、健康卫生状况等特征，攻击、贬低他人的内容</li>
            <li>"人肉"、网络暴力他人，随意发布或泄露他人的家庭、工作单位、婚姻状况、肖像照片等个人隐私信息</li>
            <li>诅咒他人死亡、严重疾病或其他严重伤害的内容</li>
            <li>通过发恐吓信、打恐吓电话等方式威胁恐吓他人，引起他人生活不安、精神失常、抑郁、自杀等后果的</li>
            <li>捏造针对个人或者群体的虚假事实，污蔑他人，并在网络上进行传播或组织、指使、号召、教唆他人进行传播的</li>
          </ul>
        </div>

        <!-- （六）骚扰、广告、恶意信息、诱骗信息 -->
        <div class="rule-section">
          <h3>（六）骚扰、广告、恶意信息、诱骗信息</h3>
          <ul class="rule-list">
            <li>发布微商、招聘、信用卡、贷款、淘宝店铺、整容整形、催收等广告或一对一的推销</li>
            <li>发布投资、理财、基金、股票的购买信息</li>
            <li>发布钓鱼网站链接、含木马病毒的网站链接和二维码等</li>
            <li>利用成家立业进行红娘引流，或向其他平台引流的</li>
          </ul>
        </div>

        <!-- （七）未经证实的谣言、灾难不当言论 -->
        <div class="rule-section">
          <h3>（七）未经证实的谣言、灾难不当言论</h3>
          <ul class="rule-list">
            <li>编造或传播虚假或未经权威证实的险情、疫情、灾情、警情、时事热点等内容的</li>
            <li>发布调侃或娱乐天灾人祸、历史事件等不当言论的</li>
            <li>发布负能量言论，对他人造成恐慌不安情绪的</li>
          </ul>
        </div>

        <!-- （八）炒作绯闻、丑闻、劣迹，低俗庸俗媚俗 -->
        <div class="rule-section">
          <h3>（八）炒作绯闻、丑闻、劣迹，低俗庸俗媚俗</h3>
          <ul class="rule-list">
            <li>过度炒作明星绯闻、娱乐八卦的</li>
            <li>宣扬炫富拜金、奢靡腐化等生活方式的</li>
            <li>抹黑、诋毁攻击他人（包含用户、主播、家族、官方平台），如：以暗喻（物品、代号花名等）、辱骂、讽刺、造谣、曝光隐私等方式的</li>
            <li>鼓动他人对平台用户进行骚扰、攻击或恶意举报的行为或内容</li>
            <li>宣扬美化不伦关系、猎奇癖好、名人性生活等不良价值观的行为或内容</li>
            <li>宣扬美化不正当婚恋观、消费观、价值观，违背道德底线、公德良序的内容</li>
            <li>展示抽烟、酗酒等不良生活作风的</li>
            <li>展示墓地殡葬、不良婚闹、医闹等不宜或不适宜的场所进行的内容</li>
          </ul>
        </div>

        <!-- （九）涉及他人隐私、个人信息 -->
        <div class="rule-section">
          <h3>（九）涉及他人隐私、个人信息</h3>
          <ul class="rule-list">
            <li>擅自发布、使用他人姓名、名称、照片、身份信息、作品，侵害他人名誉权、肖像权、知识产权等合法权利的</li>
            <li>擅自发布、使用他人已经登记注册的企业名称或商标或侵害企业商业秘密的</li>
          </ul>
        </div>

        <!-- （十）其他干扰服务正常运营 -->
        <div class="rule-section">
          <h3>（十）其他干扰服务正常运营</h3>
          <ul class="rule-list">
            <li>未经本平台书面许可使用插件、外挂或其他第三方工具、服务接入本平台和相关系统的</li>
            <li>利用本平台漏洞、bug获取不当利益的行为</li>
            <li>制作、发布与以上行为相关的方法、工具，或对此类方法、工具进行运营或传播的行为</li>
            <li>利用成家立业向其他平台引流，经成家立业审核系统判断可能导致诈骗或其他违法违规行为的</li>
            <li>冒充成家立业官方或相关工作人员向用户发布信息的</li>
            <li>发布、使用、恶搞成家立业LOGO等已有知识产权内容相同、相似的字样，或容易与目前已有成家立业产品设计主题、外观等相混淆的内容</li>
            <li>将成家立业的账号、功能或道具在第三方平台进行售卖、出租、转赠、共享等干扰本平台正常运行的行为</li>
          </ul>
        </div>

        <!-- （十一）经用户举报的其他违规 -->
        <div class="rule-section">
          <h3>（十一）经用户举报的其他违规</h3>
          <p class="section-text">经用户举报，可能存在其他违反法律法规、本平台规则或扰乱本平台网络环境的行为或内容的。</p>
        </div>
      </div>

      <!-- 违规处理标准 -->
      <div class="section">
        <h2>违规处理标准</h2>
        <div class="penalty-table">
          <div class="table-header">
            <span>规则编号</span>
            <span>发布内容</span>
            <span>内容处理</span>
            <span>处罚标准</span>
          </div>
          <div class="table-row">
            <span>01</span>
            <span>负面政治、反动分裂、暴恐</span>
            <span>删除</span>
            <span class="penalty-severe">账号封禁</span>
          </div>
          <div class="table-row">
            <span>02</span>
            <span>淫秽色情、赌博、毒品、理财、诈骗、传销、洗钱</span>
            <span>删除</span>
            <span class="penalty-severe">账号封禁</span>
          </div>
          <div class="table-row">
            <span>03</span>
            <span>引起性联想、暗示、挑逗等低俗内容</span>
            <span>删除</span>
            <span>警告/账号封禁</span>
          </div>
          <div class="table-row">
            <span>04</span>
            <span>血腥、暴力及引人不适信息</span>
            <span>删除</span>
            <span class="penalty-severe">账号封禁</span>
          </div>
          <div class="table-row">
            <span>05</span>
            <span>辱骂、恐吓、威胁、诽谤等行为</span>
            <span>删除</span>
            <span>警告/账号封禁</span>
          </div>
          <div class="table-row">
            <span>06</span>
            <span>广告、诱骗、红娘引流/其他平台引流</span>
            <span>删除</span>
            <span>警告/账号封禁</span>
          </div>
          <div class="table-row">
            <span>07</span>
            <span>不实言论、虚假信息</span>
            <span>删除</span>
            <span class="penalty-severe">账号封禁</span>
          </div>
          <div class="table-row">
            <span>08</span>
            <span>不符合社会主义核心价值观及公序良俗</span>
            <span>删除</span>
            <span class="penalty-severe">账号封禁</span>
          </div>
          <div class="table-row">
            <span>09</span>
            <span>侵害他人隐私、知识产权、商业秘密</span>
            <span>限制传播/删除</span>
            <span>警告/账号封禁</span>
          </div>
          <div class="table-row">
            <span>10</span>
            <span>外挂、卡BUG、冒充官方、账号/功能/道具交易等，干扰平台正常运行</span>
            <span>资料驳回/删除</span>
            <span class="penalty-severe">账号封禁</span>
          </div>
          <div class="table-row">
            <span>11</span>
            <span>其他违规</span>
            <span>限制传播/删除</span>
            <span>警告/账号封禁</span>
          </div>
        </div>
        <p class="penalty-note">本平台有权视用户违规情节严重程度采取限制传播/删除违规内容、警告、限制/禁止账号的部分功能、限制登录、限时封禁账号、永久封禁账号、禁止重新注册等不同程度的处罚措施。情节严重涉及违法犯罪的，本平台有权将相关信息移交司法机关处理。</p>
        <p class="penalty-note">本平台所有用户应遵守国家法律、行政法规、部门规章等规范性文件。对任何涉嫌违反国家法律、行政法规、部门规章等规范性文件的行为，本管理规范已有规定的，适用于本管理规范进行处罚。本管理规范尚无规定的，本平台有权视情况处罚。</p>
      </div>

      <!-- 违规行为处理流程 -->
      <div class="section">
        <h2>违规行为处理流程</h2>
        <ol class="process-list">
          <li>本平台通过主动发现和接受用户举报两种方式收集违规行为信息。所有违法违规、伤害社区氛围的行为都将受到处理。</li>
          <li>用户可以使用本平台上的「举报」功能对涉嫌违反本规定的用户和行为进行举报。违规的信息由本平台根据用户协议及本管理规范直接处理。</li>
        </ol>
      </div>

      <!-- 申诉 -->
      <div class="section appeal-section">
        <h2>申诉</h2>
        <p>本平台出于维护本平台社区氛围和秩序的目的，将不断完善本管理规范。如果本平台用户对本平台基于本管理规范做出的处理有异议的，可以通过如下邮箱 <strong>qingteng@wepie.com</strong> 向本平台进行反馈。</p>
        <div class="contact-box">
          <p><strong>邮件标题：</strong>【我要反馈】+成家立业</p>
          <p><strong>邮件正文：</strong>问题或建议描述</p>
        </div>
      </div>

      <!-- 其他 -->
      <div class="section">
        <h2>其他</h2>
        <p>发生在本管理规范生效之日之前的违规行为，由本平台按照当时施行的处理规则进行处理，发生在本管理规范生效之日之后的违规行为，适用本管理规范进行处理。</p>
        <p>除以上管理规范和处罚规则以外，本平台将根据其违规内容和违规的严重影响程度，决定其他处罚方式，且会视违规内容的严重程度保留将其主动上报网络黑名单及依法移送司法机关的权利。本管理规范由武汉荟友网络科技有限公司颁布，武汉荟友网络科技有限公司有权对本管理规范进行修改并经公示生效。</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back()
}
</script>

<style scoped>
.community-rules {
  min-height: 100vh;
  background: #ffffff;
}

/* 顶部导航 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #f0f0f0;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.header-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  text-align: center;
  flex: 1;
}

.header-right {
  width: 36px;
}

/* 内容区域 */
.content {
  padding: 20px 16px 40px;
  line-height: 1.8;
  color: #333;
}

/* 引言 */
.intro {
  margin-bottom: 32px;
}

.intro h2 {
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin-bottom: 12px;
}

.intro p {
  font-size: 15px;
  color: #666;
  margin: 0;
}

/* 章节 */
.section {
  margin-bottom: 32px;
}

.section > h2 {
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 8px;
  border-bottom: 2px solid #f0f0f0;
}

/* 规则章节 */
.rule-section {
  margin-bottom: 24px;
}

.rule-section h3 {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
  line-height: 1.6;
}

.section-text {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin: 0;
}

/* 规则列表 */
.rule-list {
  list-style: disc;
  padding-left: 20px;
  margin: 0;
}

.rule-list li {
  font-size: 14px;
  color: #555;
  margin-bottom: 8px;
  line-height: 1.7;
}

/* 违规处理表格 */
.penalty-table {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  margin: 16px 0;
}

.table-header {
  display: grid;
  grid-template-columns: 60px 1fr 70px 90px;
  gap: 6px;
  padding: 12px 8px;
  background: #f5f5f5;
  font-size: 12px;
  font-weight: 600;
  color: #333;
}

.table-row {
  display: grid;
  grid-template-columns: 60px 1fr 70px 90px;
  gap: 6px;
  padding: 12px 8px;
  border-top: 1px solid #e0e0e0;
  font-size: 12px;
  color: #666;
  align-items: center;
}

.table-row:nth-child(even) {
  background: #fafafa;
}

.penalty-severe {
  color: #ff4d4f;
  font-weight: 500;
}

.penalty-note {
  font-size: 13px;
  color: #666;
  margin-top: 12px;
  line-height: 1.7;
}

/* 处理流程 */
.process-list {
  list-style: decimal;
  padding-left: 20px;
  margin: 0;
}

.process-list li {
  font-size: 14px;
  color: #555;
  margin-bottom: 10px;
  line-height: 1.7;
}

/* 申诉区域 */
.appeal-section {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-top: 32px;
}

.appeal-section p {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  line-height: 1.7;
}

.contact-box {
  background: white;
  padding: 16px;
  border-radius: 6px;
  margin-top: 16px;
}

.contact-box p {
  margin: 8px 0;
  font-size: 14px;
  color: #555;
}

.contact-box strong {
  color: #333;
}

/* 其他段落 */
.section > p {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 12px;
}
</style>

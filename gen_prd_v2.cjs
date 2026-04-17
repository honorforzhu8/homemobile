// gen_prd_v2.cjs - 成家立业平台 完整需求文档 V2.0
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, LevelFormat
} = require('docx');
const fs = require('fs');

// ─── 颜色常量 ─────────────────────────────────────────────
const C = {
  primary:   'C0392B', // 主色（成家红）
  secondary: '27AE60', // 辅色（立业绿）
  accent:    '2980B9', // 点缀蓝
  dark:      '2C3E50', // 深色文字
  mid:       '7F8C8D', // 中灰
  light:     'ECF0F1', // 浅灰背景
  white:     'FFFFFF',
  red_bg:    'FDECEA',
  green_bg:  'EAFAF1',
  blue_bg:   'EAF4FB',
  yellow_bg: 'FEF9E7',
  orange:    'E67E22',
};

// ─── 辅助：边框对象 ──────────────────────────────────────
function border(color = 'DDDDDD', size = 4) {
  return { style: BorderStyle.SINGLE, size, color };
}
function noBorder() {
  return { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
}
function cellBorders(color = 'DDDDDD') {
  const b = border(color);
  return { top: b, bottom: b, left: b, right: b };
}
function noCellBorders() {
  const b = noBorder();
  return { top: b, bottom: b, left: b, right: b };
}

// ─── 辅助：段落 ───────────────────────────────────────────
function para(text, opts = {}) {
  const {
    bold = false, color = C.dark, size = 22, italic = false,
    align = AlignmentType.LEFT, spBefore = 0, spAfter = 80,
    indent = 0, heading = null,
  } = opts;
  const p = new Paragraph({
    heading,
    alignment: align,
    spacing: { before: spBefore, after: spAfter },
    indent: indent ? { left: indent } : undefined,
    children: [new TextRun({ text, bold, color, size, italics: italic, font: 'Microsoft YaHei' })],
  });
  return p;
}

// ─── 辅助：标题段落 ───────────────────────────────────────
function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 320, after: 120 },
    children: [new TextRun({ text, bold: true, color: C.primary, size: 32, font: 'Microsoft YaHei' })],
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 80 },
    children: [new TextRun({ text, bold: true, color: C.dark, size: 26, font: 'Microsoft YaHei' })],
  });
}
function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 160, after: 60 },
    children: [new TextRun({ text, bold: true, color: C.accent, size: 24, font: 'Microsoft YaHei' })],
  });
}
function h4(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_4,
    spacing: { before: 120, after: 40 },
    children: [new TextRun({ text, bold: true, color: C.secondary, size: 22, font: 'Microsoft YaHei' })],
  });
}

// ─── 辅助：分割线段落 ─────────────────────────────────────
function divider(color = C.primary) {
  return new Paragraph({
    spacing: { before: 80, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color, space: 1 } },
    children: [],
  });
}

// ─── 辅助：带圆点的条目 ────────────────────────────────────
function bullet(text, indent = 360) {
  return new Paragraph({
    spacing: { before: 20, after: 40 },
    indent: { left: indent, hanging: 200 },
    children: [
      new TextRun({ text: '• ', bold: true, color: C.primary, size: 22, font: 'Microsoft YaHei' }),
      new TextRun({ text, color: C.dark, size: 22, font: 'Microsoft YaHei' }),
    ],
  });
}

// ─── 辅助：带序号的条目 ────────────────────────────────────
function numbered(num, text) {
  return new Paragraph({
    spacing: { before: 30, after: 50 },
    indent: { left: 360, hanging: 200 },
    children: [
      new TextRun({ text: `${num}. `, bold: true, color: C.accent, size: 22, font: 'Microsoft YaHei' }),
      new TextRun({ text, color: C.dark, size: 22, font: 'Microsoft YaHei' }),
    ],
  });
}

// ─── 辅助：高亮提示框（用单行宽表格模拟）─────────────────────
function callout(text, bgColor = C.blue_bg, iconText = 'ℹ', borderColor = C.accent) {
  return new Table({
    width: { size: 9026, type: WidthType.DXA },
    columnWidths: [9026],
    rows: [new TableRow({
      children: [new TableCell({
        borders: { top: border(borderColor, 8), bottom: border(borderColor, 8), left: border(borderColor, 16), right: border(borderColor, 8) },
        shading: { fill: bgColor, type: ShadingType.CLEAR },
        margins: { top: 100, bottom: 100, left: 180, right: 180 },
        width: { size: 9026, type: WidthType.DXA },
        children: [new Paragraph({
          spacing: { before: 0, after: 0 },
          children: [
            new TextRun({ text: iconText + ' ', bold: true, color: borderColor, size: 22, font: 'Segoe UI Emoji' }),
            new TextRun({ text, color: C.dark, size: 22, font: 'Microsoft YaHei' }),
          ],
        })],
      })],
    })],
  });
}

// ─── 辅助：标题行（彩色）─────────────────────────────────
function headerRow(cells, widths, bgColor = C.primary) {
  return new TableRow({
    tableHeader: true,
    children: cells.map((text, i) => new TableCell({
      borders: cellBorders(bgColor),
      shading: { fill: bgColor, type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      width: { size: widths[i], type: WidthType.DXA },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 0 },
        children: [new TextRun({ text, bold: true, color: C.white, size: 20, font: 'Microsoft YaHei' })],
      })],
    })),
  });
}

// ─── 辅助：普通数据行 ─────────────────────────────────────
function dataRow(cells, widths, bgColor, bold) {
  const bg = (typeof bgColor === 'string' && bgColor) ? bgColor : C.white;
  const isBold = bold === true;
  return new TableRow({
    children: cells.map((text, i) => new TableCell({
      borders: cellBorders('CCCCCC'),
      shading: { fill: bg, type: ShadingType.CLEAR },
      margins: { top: 60, bottom: 60, left: 120, right: 120 },
      width: { size: widths[i], type: WidthType.DXA },
      children: [new Paragraph({
        spacing: { before: 0, after: 0 },
        children: [new TextRun({ text: String(text), bold: isBold, color: C.dark, size: 20, font: 'Microsoft YaHei' })],
      })],
    })),
  });
}

// ─── 辅助：合并列标题行 ──────────────────────────────────
function mergedTitleRow(text, totalWidth, bgColor = C.accent) {
  return new TableRow({
    children: [new TableCell({
      borders: cellBorders(bgColor),
      shading: { fill: bgColor, type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      width: { size: totalWidth, type: WidthType.DXA },
      children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 0 },
        children: [new TextRun({ text, bold: true, color: C.white, size: 22, font: 'Microsoft YaHei' })],
      })],
    })],
  });
}

// ─── 辅助：空行 ───────────────────────────────────────────
function emptyLine(size = 80) {
  return new Paragraph({ spacing: { before: 0, after: size }, children: [] });
}

// ─── 辅助：页分隔 ─────────────────────────────────────────
function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

// ════════════════════════════════════════════════════════
// 开始构建文档内容
// ════════════════════════════════════════════════════════

// ── 封面 ─────────────────────────────────────────────────
function buildCover() {
  return [
    emptyLine(600),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 120 },
      children: [new TextRun({ text: '成家立业平台', bold: true, color: C.primary, size: 72, font: 'Microsoft YaHei' })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 60 },
      children: [new TextRun({ text: '产品需求规格说明书（PRD）', bold: true, color: C.dark, size: 40, font: 'Microsoft YaHei' })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 200 },
      children: [new TextRun({ text: 'V2.0 · 含登录前置认证流程', color: C.mid, size: 28, font: 'Microsoft YaHei' })],
    }),
    divider(C.primary),
    emptyLine(120),
    new Table({
      width: { size: 7000, type: WidthType.DXA },
      columnWidths: [2800, 4200],
      rows: [
        dataRow(['文档版本', 'V2.0'], [2800, 4200], C.light),
        dataRow(['撰写日期', '2026-04-11'], [2800, 4200]),
        dataRow(['产品定位', '大学生婚恋·职业·交友综合平台'], [2800, 4200], C.light),
        dataRow(['文档密级', '内部使用'], [2800, 4200]),
        dataRow(['评审状态', '待评审'], [2800, 4200], C.light),
      ],
    }),
    pageBreak(),
  ];
}

// ── 一、产品概述 ─────────────────────────────────────────
function buildOverview() {
  return [
    h1('一、产品概述'),
    divider(),

    h2('1.1 背景与定位'),
    para('当前，在校大学生群体正处于人生成长的关键阶段，既面临情感陪伴的需求，也承受未来职业发展的迷茫。现有服务多存在单一化、碎片化问题，难以同时满足婚恋交友与职业发展的双重诉求。成家立业平台应运而生，聚焦在校大学生群体，精准对接情感与职业核心需求，整合优质资源，为大学生提供安全、高效的婚恋匹配、真诚交友以及个性化职业推荐服务。', { spAfter: 100 }),
    para('助力大学生在积累学业知识的同时，拓展社交圈、明确职业方向，实现情感与事业的双向赋能，为其未来"成家""立业"奠定坚实基础。', { spAfter: 100 }),

    emptyLine(60),
    h2('1.2 核心价值主张'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2200, 3400, 3426],
      rows: [
        headerRow(['核心价值', '说明', '体现场景'], [2200, 3400, 3426]),
        dataRow(['真实可信', '四重认证（手机实名+人脸+学籍+学历）确保账号真实', '注册登录后强制引导认证'], [2200, 3400, 3426]),
        dataRow(['精准匹配', '基于专业、年级、兴趣、职业方向的智能推荐', '婚恋匹配+职业交友'], [2200, 3400, 3426], false),
        dataRow(['安全合规', '个保法合规、数据加密、未成年人保护', '全平台数据处理'], [2200, 3400, 3426]),
        dataRow(['双向赋能', '同时解决情感孤独与职业迷茫，婚恋职业一体化', '成家+立业双频道'], [2200, 3400, 3426], false),
      ],
    }),

    emptyLine(120),
    h2('1.3 目标用户'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [1400, 2400, 2613, 2613],
      rows: [
        headerRow(['用户类型', '画像描述', '核心诉求', '痛点'], [1400, 2400, 2613, 2613], C.secondary),
        dataRow(['核心用户', '18-24岁在校本科/研究生', '安全婚恋交友、寻找认可的伴侣', '渠道有限、担心遇到虚假账号'], [1400, 2400, 2613, 2613]),
        dataRow(['职业用户', '大三大四、研究生，关注就业', '实习对接、职业规划、同行人脉', '职业方向模糊、人脉积累不足'], [1400, 2400, 2613, 2613]),
        dataRow(['社交用户', '刚入学的大一大二，需要融入圈子', '交朋友、了解学校、兴趣社交', '不熟悉学校环境、社交焦虑'], [1400, 2400, 2613, 2613]),
      ],
    }),

    emptyLine(120),
    h2('1.4 核心 OKR'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [800, 3426, 2400, 2400],
      rows: [
        headerRow(['序号', '目标（O）', '关键结果（KR）', '衡量周期'], [800, 3426, 2400, 2400], C.primary),
        dataRow(['O1', '提升平台真实性与安全感', '认证通过率 ≥ 99%；投诉率降低 40%', '季度'], [800, 3426, 2400, 2400]),
        dataRow(['O2', '提升婚恋匹配成功率', '匹配成功率 ≥ 28%；无效沟通降低 35%', '季度'], [800, 3426, 2400, 2400]),
        dataRow(['O3', '提升职业交友活跃度', '职业交友 DAU 提升 30%；实习对接率 15%', '季度'], [800, 3426, 2400, 2400]),
        dataRow(['O4', '帮助大学生明确职业方向', '20% 用户通过平台确定职业方向', '半年'], [800, 3426, 2400, 2400]),
      ],
    }),

    pageBreak(),
  ];
}

// ── 二、前置认证流程（核心章节）──────────────────────────
function buildPreAuth() {
  return [
    h1('二、前置认证流程（登录后必经流程）'),
    divider(C.primary),

    callout(
      '平台核心合规要求：用户必须完成登录，并依次通过【人脸认证 → 实名认证 → 学历认证】三重认证后，方可使用发帖、与客服互动等核心功能。未完成认证的用户触发核心功能时，系统强制弹出引导认证蒙层，不可绕过。',
      C.red_bg, '⚠', C.primary
    ),
    emptyLine(120),

    h2('2.1 认证体系总览'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [500, 1400, 2226, 2400, 2500],
      rows: [
        headerRow(['层级', '认证名称', '认证内容', '技术方式', '数据保存'], [500, 1400, 2226, 2400, 2500], C.primary),
        dataRow(['第1层', '手机实名', '手机号绑定（注册时完成）', '运营商三要素验证', '手机号 Hash 存储'], [500, 1400, 2226, 2400, 2500]),
        dataRow(['第2层', '人脸认证', '活体检测 + 人脸采集', '摄像头活体检测（眨眼动作）', '人脸特征值加密，不存原图'], [500, 1400, 2226, 2400, 2500]),
        dataRow(['第3层', '实名认证', '真实姓名 + 身份证号', '公安部权威接口比对', '姓名脱敏、证件号 AES 加密'], [500, 1400, 2226, 2400, 2500]),
        dataRow(['第4层', '学历认证', '学信网在线验证码/学籍核验', '学信网 API / OCR 识别', '学校、学历字段，脱敏展示'], [500, 1400, 2226, 2400, 2500]),
      ],
    }),
    emptyLine(120),

    h2('2.2 登录后引导认证流程'),
    h3('2.2.1 触发时机'),
    para('用户完成登录（手机号登录、微信登录任意方式）后，系统检测当前认证状态：'),
    bullet('未完成任意一层认证 → 登录成功后立即弹出全屏引导页，强制引导认证'),
    bullet('已完成部分认证 → 首次进入核心受限功能时，弹出引导蒙层，提示继续完成剩余认证'),
    bullet('已完成全部认证 → 正常进入主界面，无拦截'),
    emptyLine(80),

    h3('2.2.2 完整认证引导流程图（文字版）'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [9026],
      rows: [
        new TableRow({ children: [new TableCell({
          borders: cellBorders(C.accent),
          shading: { fill: C.blue_bg, type: ShadingType.CLEAR },
          margins: { top: 120, bottom: 120, left: 200, right: 200 },
          width: { size: 9026, type: WidthType.DXA },
          children: [
            para('[ 用户登录成功 ]', { bold: true, color: C.accent, align: AlignmentType.CENTER }),
            para('↓', { align: AlignmentType.CENTER, color: C.mid }),
            para('检测认证状态（appStore.user + certStatus API）', { align: AlignmentType.CENTER }),
            para('↓', { align: AlignmentType.CENTER, color: C.mid }),
            para('── 是否完成人脸认证？──', { bold: true, align: AlignmentType.CENTER }),
            para('否 → 弹出【人脸认证引导蒙层】→ 跳转 /verify（step=face）', { indent: 300 }),
            para('是 ↓', { indent: 300, color: C.secondary }),
            para('── 是否完成实名认证？──', { bold: true, align: AlignmentType.CENTER }),
            para('否 → 弹出【实名认证引导蒙层】→ 跳转 /verify（step=realname）', { indent: 300 }),
            para('是 ↓', { indent: 300, color: C.secondary }),
            para('── 是否完成学历认证？──', { bold: true, align: AlignmentType.CENTER }),
            para('否 → 弹出【学历认证引导蒙层】→ 跳转 /education-verify', { indent: 300 }),
            para('是 ↓', { indent: 300, color: C.secondary }),
            para('✓ 认证完成 → 进入主界面（/）', { bold: true, align: AlignmentType.CENTER, color: C.secondary }),
          ],
        })]})
      ],
    }),
    emptyLine(120),

    h3('2.2.3 人脸认证引导页交互规范'),
    para('路由：/verify（初始 step=1 进入人脸识别阶段）', { color: C.mid }),
    bullet('引导蒙层展示：全屏覆盖，背景半透明遮罩，中间弹窗不可关闭（无 × 按钮）'),
    bullet('文案：「您好！为保障社区安全，请先完成人脸认证，仅需 30 秒」'),
    bullet('主按钮：【立即认证】→ 跳转 /verify'),
    bullet('提示：「此认证仅用于确认真人身份，照片不会展示给其他用户」'),
    emptyLine(60),

    h3('2.2.4 实名认证引导页交互规范'),
    para('路由：/verify（step=1 填写姓名+身份证→step=2 人脸识别）', { color: C.mid }),
    bullet('引导蒙层文案：「实名认证帮助平台保障每位大学生的安全，请放心填写」'),
    bullet('主按钮：【开始实名认证】→ 跳转 /verify'),
    bullet('异常：身份证格式错误 → 输入框红色边框 + 下方错误提示「请输入正确的18位身份证号」'),
    bullet('异常：人脸与身份证不一致 → Toast 提示「人脸与证件信息不符，请重新拍摄」'),
    emptyLine(60),

    h3('2.2.5 学历认证引导页交互规范'),
    para('路由：/education-verify', { color: C.mid }),
    bullet('引导蒙层文案：「成家立业是专属大学生的平台，学历认证是您进入社区的最后一步」'),
    bullet('提供三种认证方式供用户选择：① 学信网自助认证（推荐）② 提交学信网验证码 ③ 提交毕业证编号'),
    bullet('【快速通过】标签标注学信网自助认证，降低用户选择门槛'),
    bullet('底部展示「联系客服」入口，用于认证遇到困难时求助'),
    bullet('异常：学信网认证失败 → 提示「认证失败，请检查账号密码或选择其他认证方式」'),
    emptyLine(120),

    h2('2.3 认证状态与功能权限映射'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2200, 1600, 1600, 1600, 2026],
      rows: [
        headerRow(['功能', '未登录', '已登录未认证', '部分认证', '完整认证'], [2200, 1600, 1600, 1600, 2026], C.primary),
        dataRow(['浏览推荐页/帖子', '✓ 可浏览', '✓ 可浏览', '✓ 可浏览', '✓ 可浏览'], [2200, 1600, 1600, 1600, 2026]),
        dataRow(['发布帖子 / 动态', '✗ 跳登录', '✗ 引导认证', '✗ 引导认证', '✓ 可使用'], [2200, 1600, 1600, 1600, 2026]),
        dataRow(['与客服互动（OfficialChat）', '✗ 跳登录', '✗ 引导认证', '✗ 引导认证', '✓ 可使用'], [2200, 1600, 1600, 1600, 2026]),
        dataRow(['发起私信 / 打招呼', '✗ 跳登录', '✗ 引导认证', '✗ 引导认证', '✓ 可使用'], [2200, 1600, 1600, 1600, 2026]),
        dataRow(['查看他人主页', '✗ 跳登录', '✓ 可浏览', '✓ 可浏览', '✓ 可浏览'], [2200, 1600, 1600, 1600, 2026]),
        dataRow(['婚恋匹配', '✗ 跳登录', '✗ 引导认证', '✗ 引导认证', '✓ 可使用'], [2200, 1600, 1600, 1600, 2026]),
        dataRow(['职业圈/兼职/实习', '✗ 跳登录', '✗ 引导认证', '✗ 引导认证', '✓ 可使用'], [2200, 1600, 1600, 1600, 2026]),
        dataRow(['测评报告', '✗ 跳登录', '✓ 可做测评', '✓ 可做测评', '✓ 可使用'], [2200, 1600, 1600, 1600, 2026]),
      ],
    }),
    emptyLine(120),

    h2('2.4 认证引导组件规范'),
    h3('组件名：CertGuardModal'),
    para('位置：全局公共组件，在 App.vue 或 MobileLayout.vue 中挂载', { color: C.mid }),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [1800, 3000, 4226],
      rows: [
        headerRow(['Props', '类型 / 值', '说明'], [1800, 3000, 4226], C.secondary),
        dataRow(['visible', 'Boolean', '是否展示蒙层'], [1800, 3000, 4226]),
        dataRow(['requiredStep', "'face' | 'realname' | 'education'", '需要完成的认证步骤'], [1800, 3000, 4226]),
        dataRow(['triggerAction', 'String', '触发认证的功能名称（用于文案展示，如"发帖"）'], [1800, 3000, 4226]),
        dataRow(['onConfirm', 'Function', '点击认证按钮的回调，跳转到对应认证页'], [1800, 3000, 4226]),
      ],
    }),
    emptyLine(80),
    h3('Store 扩展（appStore）'),
    bullet('新增 certStatus：{ face: boolean, realname: boolean, education: boolean }'),
    bullet('新增 isFullyCertified：computed，三项全 true 时返回 true'),
    bullet('新增 nextRequiredCert()：返回下一个未完成的认证步骤'),
    bullet('认证完成后在对应页面调用 appStore.setCertStatus({ face: true }) 更新状态'),
    emptyLine(80),

    h3('2.4.1 引导蒙层 UI 规范'),
    bullet('遮罩：rgba(0,0,0,0.7)，z-index: 9999'),
    bullet('弹窗：白色圆角卡片，宽度 80vw，最大 360px，居中显示'),
    bullet('顶部图标：对应认证类型的彩色图标（人脸/盾牌/学士帽）'),
    bullet('标题：16px bold，主色'),
    bullet('说明文案：14px，灰色，最多 2 行'),
    bullet('按钮：主色渐变，圆角 12px，全宽，"立即认证"'),
    bullet('底部辅助文字：12px 灰色，「此信息仅用于平台实名核验，依法严格保密」'),

    pageBreak(),
  ];
}

// ── 三、模块一：精准择偶匹配 ─────────────────────────────
function buildMatchModule() {
  return [
    h1('三、模块一：大学生精准择偶匹配'),
    divider(C.primary),
    callout('前置条件：用户已登录 + 完成人脸/实名/学历三重认证。未完成认证者触发本模块时弹出 CertGuardModal。', C.red_bg, '⚠', C.primary),
    emptyLine(80),

    h2('3.1 模块概述'),
    para('基于大学生专业、年级、择偶偏好、性格测评（MBTI/依恋类型）、职业规划方向的多维度精准匹配，帮助大学生找到志同道合、有长期发展潜力的伴侣候选人，降低无效沟通，提升匹配转化率。'),

    emptyLine(60),
    h2('3.2 功能需求（FR）'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [600, 1600, 3626, 1400, 1800],
      rows: [
        headerRow(['ID', '功能名称', '需求描述', '优先级', '验收标准'], [600, 1600, 3626, 1400, 1800], C.primary),
        dataRow(['FR1.1', '每日推荐卡', '每日推送 10 个候选人卡片，基于专业相近度/年级/择偶偏好综合排序', 'P0', '推荐列表加载 ≤ 1s，日推卡不重复'], [600, 1600, 3626, 1400, 1800]),
        dataRow(['FR1.2', '喜欢/跳过操作', '向右滑/点击心形=喜欢，向左滑/点叉=跳过，互相喜欢则触发匹配成功', 'P0', '双向喜欢后 ≤ 2s 弹出"匹配成功"弹窗'], [600, 1600, 3626, 1400, 1800]),
        dataRow(['FR1.3', '择偶偏好设置', '支持设置：性别偏好、年龄范围、学历要求、所在城市、性格标签、职业方向', 'P0', '偏好保存后下次推荐即刻生效'], [600, 1600, 3626, 1400, 1800]),
        dataRow(['FR1.4', '相互喜欢列表', '展示所有双向喜欢的用户，可直接发起私信', 'P0', '互相喜欢列表实时更新'], [600, 1600, 3626, 1400, 1800]),
        dataRow(['FR1.5', '查看历史推荐', '支持回看最近 30 天内的推荐记录，可对已跳过的用户重新操作', 'P1', '历史记录 30 天内可查，可撤销跳过'], [600, 1600, 3626, 1400, 1800]),
        dataRow(['FR1.6', '提升人气', '付费功能：提升曝光量，优先展示给更多用户，周期 24h/72h 可选', 'P1', '购买后 5min 内生效，到期自动关闭'], [600, 1600, 3626, 1400, 1800]),
        dataRow(['FR1.7', '测评驱动匹配', '完成 MBTI/依恋类型测评后，匹配算法增加性格维度权重，提升精准度', 'P1', '测评完成后匹配精准度评分提升 ≥ 15%'], [600, 1600, 3626, 1400, 1800]),
        dataRow(['FR1.8', '匹配结果通知', '匹配成功后 Push 通知 + 站内消息双通道通知，通知可跳转至对话页', 'P0', '通知到达率 ≥ 95%，点击可跳转私信'], [600, 1600, 3626, 1400, 1800]),
      ],
    }),
    emptyLine(120),

    h2('3.3 用户场景'),
    h3('场景 A：首次匹配'),
    numbered(1, '小李（大二，计算机专业）完成认证后，首次进入推荐页'),
    numbered(2, '系统依据其设置的偏好（偏好理工科女生/北京/22岁以内）推荐 10 张卡片'),
    numbered(3, '小李向右滑一张喜欢，对方也喜欢了他 → 弹出"匹配成功"弹窗'),
    numbered(4, '点击"立即打招呼"→ 跳转私信页，默认填充破冰话题模板'),
    emptyLine(40),
    h3('场景 B：偏好调整后重新匹配'),
    numbered(1, '小王设置偏好后发现推荐质量不高，进入"偏好设置"调整'),
    numbered(2, '修改职业方向偏好为"金融/商科方向"，保存后立即刷新推荐'),
    numbered(3, '新一轮推荐中，金融相关专业候选人比例从 10% 上升至 45%'),
    emptyLine(120),

    h2('3.4 埋点与指标'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2200, 2426, 2000, 2400],
      rows: [
        headerRow(['埋点事件', '触发时机', '关键字段', '核心指标'], [2200, 2426, 2000, 2400], C.accent),
        dataRow(['recommend_show', '推荐卡片曝光', 'user_id, card_count', '推荐曝光量'], [2200, 2426, 2000, 2400]),
        dataRow(['card_like', '向右滑/点喜欢', 'user_id, target_id', '喜欢率'], [2200, 2426, 2000, 2400]),
        dataRow(['card_skip', '向左滑/点跳过', 'user_id, target_id', '跳过率'], [2200, 2426, 2000, 2400]),
        dataRow(['match_success', '双向喜欢触发', 'user_id, matched_id', '匹配成功率（目标 28%）'], [2200, 2426, 2000, 2400]),
        dataRow(['match_chat_start', '匹配后发起私信', 'user_id, matched_id', '约会转化率'], [2200, 2426, 2000, 2400]),
        dataRow(['preference_save', '偏好设置保存', 'user_id, preference_json', '偏好设置完成率'], [2200, 2426, 2000, 2400]),
      ],
    }),

    pageBreak(),
  ];
}

// ── 四、模块二：职业交友 ────────────────────────────────────
function buildCareerFriend() {
  return [
    h1('四、模块二：大学生职业交友'),
    divider(C.secondary),
    callout('前置条件：用户已登录 + 完成三重认证。职业交友功能涉及真实实习/工作信息，需确保账号已通过学历认证。', C.red_bg, '⚠', C.primary),
    emptyLine(80),

    h2('4.1 模块概述'),
    para('聚焦大学生同专业/同行业人脉对接、实习信息共享、职业话题讨论，帮助大学生在校期间提前构建职业人脉圈，为毕业就业积累资源。'),

    emptyLine(60),
    h2('4.2 功能需求（FR）'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [600, 1800, 3426, 1400, 1800],
      rows: [
        headerRow(['ID', '功能名称', '需求描述', '优先级', '验收标准'], [600, 1800, 3426, 1400, 1800], C.secondary),
        dataRow(['FR2.1', '职业圈 Feed', '展示同专业/同行业用户的职业动态、实习分享、职场经历', 'P0', '职业 Feed 加载 ≤ 1.5s，支持下拉刷新'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR2.2', '实习信息对接', '用户可发布/浏览实习岗位信息，支持按行业、城市、薪资筛选', 'P0', '发布后 ≤ 30s 上线，搜索响应 ≤ 1s'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR2.3', '职业话题讨论', '创建/参与职业相关话题（如"互联网大厂实习""考研 vs 就业"等）', 'P0', '话题帖子数量 ≥ 10 时自动聚合展示'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR2.4', '职业用户推荐', '推荐同专业/相关行业的用户，支持直接关注/打招呼', 'P1', '推荐用户与当前用户专业相关度 ≥ 60%'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR2.5', '兼职信息模块', '展示校园周边兼职机会，按类型（家教/派发/网络兼职）分类', 'P1', '兼职信息按发布时间排序，24h 内自动下线过期信息'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR2.6', '高考志愿入口', '面向高考生的志愿填报参考内容，提供专业介绍和先辈经验', 'P2', '页面加载 ≤ 2s，内容每学年更新一次'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR2.7', '职业人才主页', '支持展示用户的实习经历、技能标签、职业意向，可对外展示', 'P1', '职业主页信息填写率 ≥ 40%（新注册用户）'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR2.8', '择业推荐列表', '基于用户职业意向推荐相关岗位、公司信息，接入第三方招聘数据', 'P1', '岗位推荐与意向匹配度评分 ≥ 0.7'], [600, 1800, 3426, 1400, 1800]),
      ],
    }),
    emptyLine(120),

    h2('4.3 用户场景'),
    h3('场景 A：发布实习分享 → 吸引同行人脉'),
    numbered(1, '大三小张完成认证后进入「立业」频道，点击"发布"'),
    numbered(2, '系统检测认证状态：已认证 → 正常进入发布页（/publish）'),
    numbered(3, '小张发布字节跳动实习心得，选择话题标签「#互联网实习」'),
    numbered(4, '帖子发布后出现在职业 Feed，同专业用户点赞/评论/私信'),
    emptyLine(40),
    h3('场景 B：未认证用户发帖被拦截'),
    numbered(1, '新用户小王登录后直接点击「社区」→「发布」按钮'),
    numbered(2, '系统检测：未完成学历认证 → 弹出 CertGuardModal'),
    numbered(3, '弹窗文案：「发布帖子需要先完成学历认证，确保社区真实环境」'),
    numbered(4, '点击「立即认证」→ 跳转 /education-verify；点击空白处蒙层不消失'),
    emptyLine(120),

    h2('4.4 埋点与指标'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2200, 2426, 2000, 2400],
      rows: [
        headerRow(['埋点事件', '触发时机', '关键字段', '核心指标'], [2200, 2426, 2000, 2400], C.secondary),
        dataRow(['career_feed_view', '进入职业 Feed', 'user_id, major', '职业频道 DAU'], [2200, 2426, 2000, 2400]),
        dataRow(['internship_post', '发布实习信息', 'user_id, industry, city', '实习发布量'], [2200, 2426, 2000, 2400]),
        dataRow(['career_follow', '关注职业用户', 'user_id, target_id', '职业社交关注率'], [2200, 2426, 2000, 2400]),
        dataRow(['cert_block_trigger', '触发认证拦截', 'user_id, action', '认证引导触发次数'], [2200, 2426, 2000, 2400]),
        dataRow(['cert_guide_convert', '认证引导完成', 'user_id, cert_type', '认证引导转化率（目标 ≥ 60%）'], [2200, 2426, 2000, 2400]),
      ],
    }),

    pageBreak(),
  ];
}

// ── 五、模块三：校园实名认证审核 ─────────────────────────
function buildCertModule() {
  return [
    h1('五、模块三：校园实名认证审核'),
    divider(C.accent),

    h2('5.1 模块概述'),
    para('认证审核模块是平台合规运营的核心基础，包含人脸活体检测、实名认证（姓名+身份证）、学历认证（学信网/毕业证），确保平台用户 100% 为真实大学生，杜绝虚假账号，降低安全风险。'),
    emptyLine(60),

    h2('5.2 功能需求（FR）'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [600, 1800, 3226, 1400, 2000],
      rows: [
        headerRow(['ID', '功能名称', '需求描述', '优先级', '验收标准'], [600, 1800, 3226, 1400, 2000], C.accent),
        dataRow(['FR3.1', '人脸活体检测', '开启摄像头，眨眼动作验证活体，自动拍照上传人脸图像', 'P0', '活体检测通过率 ≥ 98%；误拒率 ≤ 0.5%'], [600, 1800, 3226, 1400, 2000]),
        dataRow(['FR3.2', '实名信息填写', '填写真实姓名 + 18 位身份证号，提交前本地格式校验', 'P0', '身份证格式错误立即提示，不发送请求'], [600, 1800, 3226, 1400, 2000]),
        dataRow(['FR3.3', '公安接口核验', '调用公安部权威接口比对姓名+身份证+人脸三要素', 'P0', '核验响应 ≤ 3s，失败给出明确原因'], [600, 1800, 3226, 1400, 2000]),
        dataRow(['FR3.4', '学信网自助认证', '用户授权学信网账号，平台自动拉取在读状态', 'P0', '认证成功后展示学校+学历信息（脱敏）'], [600, 1800, 3226, 1400, 2000]),
        dataRow(['FR3.5', '学信网验证码', '用户自行获取学信网在线验证码，填写后平台核验', 'P0', '验证码正确则通过，错误给出重试提示'], [600, 1800, 3226, 1400, 2000]),
        dataRow(['FR3.6', '毕业证编号审核', '上传毕业证编号，进入人工审核队列，1-3工作日出结果', 'P1', '人工审核排队平均时长 ≤ 24h'], [600, 1800, 3226, 1400, 2000]),
        dataRow(['FR3.7', '认证状态展示', '「我的认证」页显示所有认证项状态（已认证/未认证/审核中）', 'P0', '状态实时同步，刷新后状态更新 ≤ 1s'], [600, 1800, 3226, 1400, 2000]),
        dataRow(['FR3.8', '认证数据安全', '人脸特征值加密存储，身份证号 AES 加密，最小化收集，不共享给第三方', 'P0', '通过等保三级安全评审；无数据泄露事件'], [600, 1800, 3226, 1400, 2000]),
      ],
    }),
    emptyLine(120),

    h2('5.3 认证流程详细说明'),
    h3('5.3.1 人脸认证流程（RealNameVerify.vue step=2）'),
    numbered(1, '打开摄像头（navigator.mediaDevices.getUserMedia），摄像头开启后进入检测状态'),
    numbered(2, '提示用户「请将脸部置于圆圈内」，1.5s 后检测到人脸'),
    numbered(3, '提示「眨眨眼」，2s 后完成眨眼检测'),
    numbered(4, '「活体检测通过」，自动拍照（canvas 截帧），关闭摄像头'),
    numbered(5, '跳转到学历认证页 /education-verify'),
    emptyLine(40),

    h3('5.3.2 实名认证流程（RealNameVerify.vue step=1→2）'),
    numbered(1, '填写真实姓名（≤20字）+ 18位身份证号'),
    numbered(2, '勾选《实名认证协议》和《隐私政策》'),
    numbered(3, '点击「下一步：人脸识别」→ 校验通过后进入 step=2'),
    numbered(4, '人脸检测完成后，调用后端核验接口（公安+人脸三要素比对）'),
    numbered(5, '核验通过 → 更新认证状态，跳转 /education-verify'),
    emptyLine(40),

    h3('5.3.3 学历认证流程（EducationVerify.vue）'),
    numbered(1, '展示三种认证方式，推荐「学信网自助认证」'),
    numbered(2, '自助认证：用户点击「自助认证」→ 打开学信网 → 授权 → 平台获取在读状态'),
    numbered(3, '验证码方式：按页面步骤指引获取验证码 → 填入平台 → 提交核验'),
    numbered(4, '毕业证编号：填写编号 → 提交人工审核 → 1-3 工作日通知结果'),
    numbered(5, '认证成功 → 跳转 /verify-success，并更新 certStatus.education = true'),
    emptyLine(120),

    h2('5.4 异常处理'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2400, 2813, 3813],
      rows: [
        headerRow(['异常场景', '触发条件', '处理方式'], [2400, 2813, 3813], C.accent),
        dataRow(['摄像头无法访问', '设备不支持或权限被拒', '展示错误说明 + 「建议使用手机浏览器进行认证」'], [2400, 2813, 3813]),
        dataRow(['人脸与证件不符', '公安接口返回不一致', 'Toast 提示「人脸与证件信息不符，请重新拍摄」，可重试 3 次'], [2400, 2813, 3813]),
        dataRow(['身份证格式错误', '非 18 位或末位不合法', '输入框红色高亮 + 下方文字提示，不提交请求'], [2400, 2813, 3813]),
        dataRow(['学信网连接失败', '网络超时或学信网服务异常', '提示「学信网连接失败，请稍后重试或选择其他认证方式」'], [2400, 2813, 3813]),
        dataRow(['学历认证失败', '验证码错误或账号信息不符', '提示「认证失败，请核对信息或联系客服」'], [2400, 2813, 3813]),
      ],
    }),
    emptyLine(120),

    h2('5.5 埋点与指标'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2400, 2426, 4200],
      rows: [
        headerRow(['埋点事件', '关键字段', '核心指标'], [2400, 2426, 4200], C.accent),
        dataRow(['face_verify_start', 'user_id', '人脸认证启动次数'], [2400, 2426, 4200]),
        dataRow(['face_verify_success', 'user_id, duration_ms', '人脸认证通过率（目标 ≥ 98%）'], [2400, 2426, 4200]),
        dataRow(['realname_verify_submit', 'user_id', '实名认证提交次数'], [2400, 2426, 4200]),
        dataRow(['realname_verify_pass', 'user_id', '实名认证通过率（目标 ≥ 99%）'], [2400, 2426, 4200]),
        dataRow(['edu_verify_method', 'user_id, method', '各认证方式使用分布'], [2400, 2426, 4200]),
        dataRow(['edu_verify_pass', 'user_id, method', '学历认证整体通过率（目标 ≥ 95%）'], [2400, 2426, 4200]),
      ],
    }),

    pageBreak(),
  ];
}

// ── 六、模块四：职业规划对接 ─────────────────────────────
function buildCareerPlan() {
  return [
    h1('六、模块四：职业规划对接'),
    divider(C.orange),
    callout('前置条件：用户已登录 + 完成三重认证。职业测评和规划咨询功能可在认证完成后使用，测评报告在认证前可做但需认证后查看完整版。', C.yellow_bg, 'ℹ', C.orange),
    emptyLine(80),

    h2('6.1 模块概述'),
    para('通过职业测评（MBTI/霍兰德/荣格认知/职业意向）、学长学姐经验分享、职业路径图谱、实习岗位推荐，帮助大学生明确职业方向，提前规划职业路径。'),

    emptyLine(60),
    h2('6.2 功能需求（FR）'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [600, 1800, 3426, 1400, 1800],
      rows: [
        headerRow(['ID', '功能名称', '需求描述', '优先级', '验收标准'], [600, 1800, 3426, 1400, 1800], C.orange),
        dataRow(['FR4.1', '职业测评入口', '提供 MBTI、霍兰德、荣格认知功能、依恋类型等多维测评', 'P0', '测评完成率 ≥ 60%，报告加载 ≤ 2s'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR4.2', '职业方向推荐', '基于测评结果推荐匹配的职业方向（主职业+辅选2-3个）', 'P0', '推荐职业与测评结果匹配度 ≥ 75%'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR4.3', '学长学姐经验', '校友经验帖，支持按专业/行业/学校筛选，可点赞/收藏', 'P1', '内容真实性标注（校友认证标签），审核通过率 ≥ 95%'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR4.4', '职业路径图谱', '可视化展示某一职业从入门到进阶的路径、关键技能点', 'P1', '覆盖主流行业 ≥ 20 个，数据每季度更新'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR4.5', '择业推荐岗位', '基于用户职业意向和测评结果智能推荐实习/校招岗位', 'P0', '岗位推荐相关度 ≥ 0.7，点击率 ≥ 20%'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR4.6', '情感课程', '提供婚恋关系、情绪管理、沟通技巧等相关视频课程', 'P2', '课程完成率 ≥ 30%；课程评分 ≥ 4.2/5'], [600, 1800, 3426, 1400, 1800]),
        dataRow(['FR4.7', '职业规划报告', '汇总用户所有测评结果，生成个性化职业规划建议报告', 'P1', '报告页面加载 ≤ 3s，支持长截图/分享'], [600, 1800, 3426, 1400, 1800]),
      ],
    }),
    emptyLine(120),

    h2('6.3 用户场景'),
    h3('场景 A：测评驱动职业探索'),
    numbered(1, '大一小陈进入「立业」→ 职业测评，完成霍兰德测评（约15分钟）'),
    numbered(2, '测评结果：「调查型 I + 社会型 S」→ 系统推荐「教育/科研/社会工作」方向'),
    numbered(3, '点击职业路径图谱，查看「产品经理」从校招到3年成长路径'),
    numbered(4, '系统推荐腾讯/字节产品实习岗位，点击「申请」跳转详情页'),
    emptyLine(40),
    h3('场景 B：学长经验指引决策'),
    numbered(1, '大三小孙在「考研 vs 就业」话题下发现一条学长分享'),
    numbered(2, '学长拥有「华中科技大学·已认证」标签，内容可信'),
    numbered(3, '小孙点击私信，发起职业咨询交流，学长分享真实就业经验'),
    emptyLine(120),

    h2('6.4 埋点与指标'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2400, 2426, 4200],
      rows: [
        headerRow(['埋点事件', '关键字段', '核心指标'], [2400, 2426, 4200], C.orange),
        dataRow(['assessment_start', 'user_id, test_type', '测评启动率'], [2400, 2426, 4200]),
        dataRow(['assessment_complete', 'user_id, test_type, duration_ms', '测评完成率（目标 ≥ 60%）'], [2400, 2426, 4200]),
        dataRow(['career_recommend_click', 'user_id, job_id', '职业推荐点击率（目标 ≥ 20%）'], [2400, 2426, 4200]),
        dataRow(['career_path_view', 'user_id, career_name', '路径图谱查看深度'], [2400, 2426, 4200]),
        dataRow(['senior_post_contact', 'user_id, senior_id', '通过经验帖发起联系率'], [2400, 2426, 4200]),
      ],
    }),

    pageBreak(),
  ];
}

// ── 七、客服互动模块（新增） ───────────────────────────────
function buildCustomerService() {
  return [
    h1('七、客服互动模块'),
    divider(C.secondary),
    callout('前置条件：用户已登录 + 完成三重认证，方可与客服进行实时互动（OfficialChat）。未认证用户访问客服页面时弹出 CertGuardModal 引导认证。', C.red_bg, '⚠', C.primary),
    emptyLine(80),

    h2('7.1 功能需求'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [600, 1800, 3826, 1400, 1400],
      rows: [
        headerRow(['ID', '功能名称', '需求描述', '优先级', '验收标准'], [600, 1800, 3826, 1400, 1400], C.secondary),
        dataRow(['FR5.1', '官方助手入口', '消息页展示「成家小助手」入口，可查看历史官方消息', 'P0', '入口常驻消息页顶部，点击跳转 /official-chat'], [600, 1800, 3826, 1400, 1400]),
        dataRow(['FR5.2', '认证前引导', '未完成认证用户进入客服页时，弹出引导认证蒙层（不可关闭）', 'P0', '拦截率 100%，无法绕过'], [600, 1800, 3826, 1400, 1400]),
        dataRow(['FR5.3', '认证问题咨询', '认证页面底部「联系客服」按钮（EducationVerify.vue 已实现），点击跳转 /feedback', 'P0', '跳转成功率 100%'], [600, 1800, 3826, 1400, 1400]),
        dataRow(['FR5.4', '投诉与举报', '支持举报违规用户，举报内容进入人工审核队列', 'P0', '举报提交成功率 ≥ 99%，24h 内初审'], [600, 1800, 3826, 1400, 1400]),
        dataRow(['FR5.5', '意见反馈', '用户可提交产品建议、Bug 反馈（FeedbackBox.vue）', 'P1', '反馈提交成功后展示「已收到，感谢反馈」'], [600, 1800, 3826, 1400, 1400]),
      ],
    }),

    emptyLine(120),
    h2('7.2 客服交互场景'),
    h3('场景 A：认证中遇到问题求助'),
    numbered(1, '用户在 /education-verify 页面尝试学信网认证失败'),
    numbered(2, '点击页面底部「联系客服」→ 跳转 /feedback'),
    numbered(3, '填写「学历认证问题」类别，描述具体情况提交'),
    numbered(4, '客服在后台收到工单，24h 内联系用户协助解决'),
    emptyLine(40),
    h3('场景 B：认证前尝试与客服互动被拦截'),
    numbered(1, '新用户小刘登录后直接进入消息页，点击「成家小助手」'),
    numbered(2, '系统检测未完成认证 → 弹出 CertGuardModal'),
    numbered(3, '文案：「与客服互动前需先完成认证，保障双方安全」'),
    numbered(4, '点击「立即认证」→ 按序引导完成人脸→实名→学历认证'),

    pageBreak(),
  ];
}

// ── 八、非功能需求 ───────────────────────────────────────
function buildNFR() {
  return [
    h1('八、非功能需求'),
    divider(),

    h2('8.1 性能要求'),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2400, 4226, 2400],
      rows: [
        headerRow(['指标', '要求', '备注'], [2400, 4226, 2400]),
        dataRow(['首屏加载时间', '≤ 2s（4G 网络）', '含骨架屏'], [2400, 4226, 2400]),
        dataRow(['推荐列表加载', '≤ 1s', '前端分页+预加载'], [2400, 4226, 2400]),
        dataRow(['认证接口响应', '≤ 3s（人脸/公安核验）', '超时给出提示'], [2400, 4226, 2400]),
        dataRow(['私信消息到达', '≤ 500ms（WebSocket）', '弱网降级为轮询'], [2400, 4226, 2400]),
        dataRow(['系统可用性', '≥ 99.5%（月均）', '核心认证链路 99.9%'], [2400, 4226, 2400]),
      ],
    }),
    emptyLine(120),

    h2('8.2 多端适配'),
    bullet('主力设备：手机竖屏（375-430px 宽度），所有页面布局适配 iOS/Android 主流机型'),
    bullet('平板支持：iPad/Android 平板（768px+）自动扩展内容区宽度，最大内容宽度 480px 居中'),
    bullet('底部安全区：适配 iPhone 底部 Home Indicator（env(safe-area-inset-bottom)）'),
    bullet('顶部状态栏：认证页面使用 padding-top: 48px 适配刘海屏/灵动岛'),
    emptyLine(80),

    h2('8.3 隐私保护与合规'),
    callout('依据《个人信息保护法》（PIPL）、《网络安全法》、《未成年人保护法》等相关法规进行产品设计与数据处理。', C.green_bg, '✓', C.secondary),
    emptyLine(60),
    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [2400, 6626],
      rows: [
        headerRow(['合规要求', '具体措施'], [2400, 6626], C.secondary),
        dataRow(['最小化收集', '人脸特征值仅存特征向量，不存储人脸原图；身份证号仅后台比对后丢弃原值'], [2400, 6626]),
        dataRow(['加密存储', '身份证号 AES-256 加密；手机号 SHA-256 Hash；传输全程 HTTPS/TLS 1.3'], [2400, 6626]),
        dataRow(['脱敏展示', '姓名仅展示姓氏+*；证件号展示前3位+****+后4位；学校正常展示'], [2400, 6626]),
        dataRow(['知情同意', '认证前展示《实名认证协议》《隐私政策》，用户主动勾选后方可提交'], [2400, 6626]),
        dataRow(['撤回权利', '用户可在「我的认证」页申请删除认证数据，15 个工作日内处理'], [2400, 6626]),
        dataRow(['未成年保护', '18岁以下用户检测提示「本平台仅限18岁以上大学生使用」，禁止注册'], [2400, 6626]),
        dataRow(['等保合规', '核心功能达到网络安全等保三级要求'], [2400, 6626]),
      ],
    }),
    emptyLine(120),

    h2('8.4 安全要求'),
    bullet('接口安全：所有核心 API 需 JWT Token 鉴权，Token 有效期 24h，刷新机制'),
    bullet('防刷机制：认证接口限频（同 IP 每日最多 10 次），超过触发人工审核'),
    bullet('XSS/CSRF：全平台 Content-Security-Policy 配置；表单提交 CSRF Token 验证'),
    bullet('摄像头权限：人脸识别完成后立即释放摄像头流（stopCamera()），不持续占用'),
    bullet('敏感日志：生产环境禁止打印认证相关数据到 console'),

    pageBreak(),
  ];
}

// ── 九、风险评估 ───────────────────────────────────────────
function buildRisk() {
  return [
    h1('九、风险评估'),
    divider(),

    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [800, 2200, 1200, 1200, 3626],
      rows: [
        headerRow(['序号', '风险描述', '概率', '影响', '应对措施'], [800, 2200, 1200, 1200, 3626]),
        dataRow(['R1', '人脸认证在 PC/旧机型失败率高', '高', '高', '提供「暂时跳过」入口，7 天内补充完成；展示手机认证推荐提示'], [800, 2200, 1200, 1200, 3626]),
        dataRow(['R2', '学信网服务不稳定导致认证阻塞', '中', '高', '提供三条认证通路；学信网超时自动切换人工审核通道'], [800, 2200, 1200, 1200, 3626]),
        dataRow(['R3', '认证强制引导用户流失', '中', '中', 'A/B 测试引导文案；优化认证步骤体验；首次 7 天宽松期'], [800, 2200, 1200, 1200, 3626]),
        dataRow(['R4', '认证数据安全泄露', '低', '极高', '等保三级；加密存储；定期渗透测试；数据访问日志审计'], [800, 2200, 1200, 1200, 3626]),
        dataRow(['R5', '虚假学历材料通过审核', '低', '高', '学信网 API 实时核验为主，人工抽检 10% 样本；举报黑名单机制'], [800, 2200, 1200, 1200, 3626]),
        dataRow(['R6', '发帖/交友内容违规', '中', '中', '关键词过滤 + 人工审核 + 举报机制；违规账号封禁'], [800, 2200, 1200, 1200, 3626]),
        dataRow(['R7', '竞品模仿认证门槛被绕过', '低', '中', '持续迭代反欺诈模型；加入设备指纹识别；高风险账号人工复核'], [800, 2200, 1200, 1200, 3626]),
      ],
    }),

    pageBreak(),
  ];
}

// ── 十、迭代计划 ───────────────────────────────────────────
function buildRoadmap() {
  return [
    h1('十、迭代计划'),
    divider(),

    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [1000, 1200, 4226, 2600],
      rows: [
        headerRow(['版本', '周期', '交付内容', '成功指标'], [1000, 1200, 4226, 2600]),
        dataRow(['V1.0', '第1-2月', '登录注册 + 三重认证全流程 + CertGuardModal 全局拦截', '认证通过率 ≥ 95%'], [1000, 1200, 4226, 2600]),
        dataRow(['V1.1', '第3月', '婚恋匹配（推荐卡+喜欢/跳过+相互喜欢）+ 基础私信', '匹配成功率 ≥ 20%'], [1000, 1200, 4226, 2600]),
        dataRow(['V1.2', '第4月', '职业交友（职业 Feed + 实习发布 + 职业圈）+ 发帖模块', '职业 DAU 日活 ≥ 30% 注册用户'], [1000, 1200, 4226, 2600]),
        dataRow(['V1.3', '第5月', '职业规划（测评 + 路径图谱 + 岗位推荐）+ 客服互动', '测评完成率 ≥ 50%'], [1000, 1200, 4226, 2600]),
        dataRow(['V2.0', '第6月', '四模块整合优化 + VIP 会员 + 数据分析看板上线', '综合留存率 ≥ 40%（D30）'], [1000, 1200, 4226, 2600]),
        dataRow(['V2.1', '第7-8月', '性能优化（PWA 离线缓存）+ 平板适配 + A/B 测试框架', '首屏加载 ≤ 1.5s'], [1000, 1200, 4226, 2600]),
      ],
    }),

    pageBreak(),
  ];
}

// ── 十一、核心指标总览 ────────────────────────────────────
function buildMetrics() {
  return [
    h1('十一、核心指标总览'),
    divider(),

    new Table({
      width: { size: 9026, type: WidthType.DXA },
      columnWidths: [800, 2400, 1813, 1813, 2200],
      rows: [
        headerRow(['序号', '指标名称', '当前基线', '目标值', '监控周期'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['1', '三重认证通过率', '-', '≥ 99%', '每日'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['2', '认证引导转化率', '-', '≥ 60%', '每日'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['3', '婚恋匹配成功率', '-', '≥ 28%', '每周'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['4', '无效沟通率', '-', '降低 35%', '每月'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['5', '职业频道 DAU', '-', '注册用户 30%', '每日'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['6', '职业测评完成率', '-', '≥ 60%', '每周'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['7', '实习对接成功率', '-', '≥ 15%', '每月'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['8', '用户投诉率', '-', '降低 40%', '每月'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['9', 'D30 留存率', '-', '≥ 40%', '每月'], [800, 2400, 1813, 1813, 2200]),
        dataRow(['10', '首屏加载时间', '-', '≤ 2s', '每周'], [800, 2400, 1813, 1813, 2200]),
      ],
    }),
    emptyLine(120),

    callout('所有指标每周由产品团队在冲刺复盘会中回顾，低于目标值 20% 以上触发专项优化 Sprint。', C.green_bg, '✓', C.secondary),

    emptyLine(200),
    para('— 文档结束 —', { align: AlignmentType.CENTER, color: C.mid, italic: true }),
  ];
}

// ════════════════════════════════════════════════════════
// 组装 Document
// ════════════════════════════════════════════════════════
const doc = new Document({
  styles: {
    default: {
      document: { run: { font: 'Microsoft YaHei', size: 22 } },
    },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, font: 'Microsoft YaHei' },
        paragraph: { spacing: { before: 320, after: 120 }, outlineLevel: 0 },
      },
      {
        id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: 'Microsoft YaHei' },
        paragraph: { spacing: { before: 240, after: 80 }, outlineLevel: 1 },
      },
      {
        id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: 'Microsoft YaHei' },
        paragraph: { spacing: { before: 160, after: 60 }, outlineLevel: 2 },
      },
      {
        id: 'Heading4', name: 'Heading 4', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 22, bold: true, font: 'Microsoft YaHei' },
        paragraph: { spacing: { before: 120, after: 40 }, outlineLevel: 3 },
      },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1260, bottom: 1440, left: 1260 },
      },
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: C.primary, space: 1 } },
          spacing: { before: 0, after: 80 },
          children: [
            new TextRun({ text: '成家立业平台 · 产品需求文档 V2.0', color: C.mid, size: 18, font: 'Microsoft YaHei' }),
          ],
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.primary, space: 1 } },
          spacing: { before: 80, after: 0 },
          children: [
            new TextRun({ text: '第 ', color: C.mid, size: 18, font: 'Microsoft YaHei' }),
            new TextRun({ children: [PageNumber.CURRENT], color: C.mid, size: 18, font: 'Microsoft YaHei' }),
            new TextRun({ text: ' 页  ·  内部文件，请勿外传', color: C.mid, size: 18, font: 'Microsoft YaHei' }),
          ],
        })],
      }),
    },
    children: [
      ...buildCover(),
      ...buildOverview(),
      ...buildPreAuth(),
      ...buildMatchModule(),
      ...buildCareerFriend(),
      ...buildCertModule(),
      ...buildCareerPlan(),
      ...buildCustomerService(),
      ...buildNFR(),
      ...buildRisk(),
      ...buildRoadmap(),
      ...buildMetrics(),
    ],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('d:/ten/homemobile/成家立业平台PRD_V2.0.docx', buf);
  console.log('✅ PRD V2.0 生成成功：d:/ten/homemobile/成家立业平台PRD_V2.0.docx');
}).catch(err => {
  console.error('❌ 生成失败:', err.message);
});

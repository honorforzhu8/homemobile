/**
 * 菜单模拟数据
 * 用于展示每个菜单项对应的页面内容预览
 */

export interface MenuMockData {
  id: string
  name: string
  route: string
  pageType: 'text' | 'image' | 'list'
  content: {
    title: string
    description: string
    preview?: string // 图片URL或列表项
    items?: string[] // 列表类型内容
  }
}

/**
 * 底部导航菜单模拟数据
 */
export const bottomNavMockData: MenuMockData[] = [
  {
    id: 'nav_recommend',
    name: '推荐',
    route: '/',
    pageType: 'list',
    content: {
      title: '推荐首页',
      description: '个性化内容推荐，发现更多精彩',
      items: [
        '热门文章推荐',
        '为你精选',
        '今日推荐',
        '猜你喜欢'
      ]
    }
  },
  {
    id: 'nav_home',
    name: '成家',
    route: '/home',
    pageType: 'list',
    content: {
      title: '成家首页',
      description: '家居生活，房产相关',
      items: [
        '房产动态',
        '家居装修',
        '生活指南',
        '社区活动'
      ]
    }
  },
  {
    id: 'nav_career',
    name: '立业',
    route: '/career',
    pageType: 'list',
    content: {
      title: '立业首页',
      description: '职业发展，兼职实习，创业指导',
      items: [
        '择业指导',
        '兼职信息',
        '高考志愿',
        '职业培训'
      ]
    }
  },
  {
    id: 'nav_message',
    name: '信息',
    route: '/message',
    pageType: 'list',
    content: {
      title: '消息中心',
      description: '系统通知，互动消息',
      items: [
        '系统通知',
        '评论回复',
        '点赞收藏',
        '新粉丝'
      ]
    }
  },
  {
    id: 'nav_profile',
    name: '我',
    route: '/profile',
    pageType: 'list',
    content: {
      title: '个人中心',
      description: '个人资料，功能设置',
      items: [
        '我的资料',
        '我的收藏',
        '我的发布',
        '设置'
      ]
    }
  }
]

/**
 * 页面顶部导航菜单模拟数据 - 立业(/career)页面
 */
export const careerPageMockData = {
  pageId: 'career',
  pageName: '立业',
  topNav: [
    {
      id: 'career_tab_001',
      name: '择业',
      route: '/career-choice',
      hasSubmenu: true,
      submenu: [
        {
          id: 'sub_001',
          name: '精华',
          route: '/career-choice/essence',
          content: {
            title: '择业精华',
            description: '精选职业发展文章和指南',
            preview: '📚'
          }
        },
        {
          id: 'sub_002',
          name: '职业介绍',
          route: '/career-choice/intro',
          content: {
            title: '职业介绍',
            description: '各行业职业发展路径介绍',
            preview: '💼'
          }
        },
        {
          id: 'sub_003',
          name: '职业规划',
          route: '/career-choice/planning',
          content: {
            title: '职业规划',
            description: '如何制定个人职业规划',
            preview: '📋'
          }
        },
        {
          id: 'sub_004',
          name: '实习',
          route: '/career-choice/intern',
          content: {
            title: '实习信息',
            description: '最新实习岗位推荐',
            preview: '🎯'
          }
        }
      ],
      content: {
        title: '择业指导',
        description: '职业方向选择与发展规划',
        preview: 'images/career-choice.png'
      }
    },
    {
      id: 'career_tab_002',
      name: '兼职',
      route: '/career/part-time',
      hasSubmenu: false,
      content: {
        title: '兼职信息',
        description: '灵活兼职工作推荐',
        preview: 'images/part-time.png'
      }
    },
    {
      id: 'career_tab_003',
      name: '高考志愿填报',
      route: '/career/gaokao',
      hasSubmenu: false,
      content: {
        title: '高考志愿填报',
        description: '专业院校选择指导',
        preview: 'images/gaokao.png'
      }
    }
  ]
}

/**
 * 推荐页面(/)-顶部Tab菜单
 */
export const recommendPageMockData = {
  pageId: 'recommend',
  pageName: '推荐',
  topNav: [
    {
      id: 'rec_tab_001',
      name: '推荐',
      route: '/',
      hasSubmenu: false,
      content: {
        title: '推荐',
        description: '个性化内容推荐',
        preview: '🎯'
      }
    },
    {
      id: 'rec_tab_002',
      name: '热点',
      route: '/hot',
      hasSubmenu: false,
      content: {
        title: '热点',
        description: '热门内容排行',
        preview: '🔥'
      }
    },
    {
      id: 'rec_tab_003',
      name: '科技',
      route: '/tech',
      hasSubmenu: false,
      content: {
        title: '科技',
        description: '科技前沿资讯',
        preview: '💻'
      }
    },
    {
      id: 'rec_tab_004',
      name: '数码',
      route: '/digital',
      hasSubmenu: false,
      content: {
        title: '数码',
        description: '数码产品评测',
        preview: '📱'
      }
    }
  ]
}

/**
 * 成家页面(/home)-顶部Tab菜单
 */
export const homePageMockData = {
  pageId: 'home',
  pageName: '成家',
  topNav: [
    {
      id: 'home_tab_001',
      name: '租房',
      route: '/home/rent',
      hasSubmenu: false,
      content: {
        title: '租房信息',
        description: '优质房源推荐',
        preview: '🏠'
      }
    },
    {
      id: 'home_tab_002',
      name: '买房',
      route: '/home/buy',
      hasSubmenu: false,
      content: {
        title: '买房指南',
        description: '购房策略分析',
        preview: '🔑'
      }
    },
    {
      id: 'home_tab_003',
      name: '装修',
      route: '/home/decorate',
      hasSubmenu: false,
      content: {
        title: '装修设计',
        description: '家居装修案例',
        preview: '🎨'
      }
    }
  ]
}

/**
 * 完整菜单配置数据结构（用于管理端）
 */
export const fullMenuConfig = {
  version: '1.0.0',
  global: {
    bottomNav: bottomNavMockData
  },
  pages: {
    '/': recommendPageMockData,
    '/home': homePageMockData,
    '/career': careerPageMockData
  }
}

export default {
  bottomNavMockData,
  careerPageMockData,
  recommendPageMockData,
  homePageMockData,
  fullMenuConfig
}

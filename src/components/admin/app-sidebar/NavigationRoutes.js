export const navigationRoutes = {
  root: {
    name: '/',
    displayName: 'navigationRoutes.home',
  },
  routes: [
    {
      name: 'dashboard',
      displayName: 'menu.dashboard',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-dashboard',
      },
    },
    {
      name: 'referral',
      displayName: '内推系统',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-forms',
      },
      children: [
        {
          name: 'listReferral',
          displayName: '内推列表',
        },
      ],
    },
    {
      name: 'students',
      displayName: '学员管理',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-files',
      },
      children: [
        {
          name: 'listStudent',
          displayName: '学员故事',
        },
        {
          name: 'studentOffer',
          displayName: '学员offer',
        },
        {
          name: 'listOfferManage',
          displayName: 'offer管理',
        },
      ],
    },
    {
      name: 'services',
      displayName: '服务管理',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-components',
      },
      children: [
        {
          name: 'listService',
          displayName: '服务列表',
        },
        {
          name: 'onlineAction',
          displayName: '在线项目实战',
        },
        {
          name: 'enterpriseToOne',
          displayName: '名企一对一',
        },
        {
          name: 'enterprisePracticeResource',
          displayName: '企业实习资源',
        },
      ],
    },
    {
      name: 'news',
      displayName: '篱笆资讯',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-statistics',
      },
      children: [
        {
          name: 'listNews',
          displayName: '资讯列表',
        },
      ],
    },
    {
      name: 'problem',
      displayName: '问题管理',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-settings',
      },
      children: [
        {
          name: 'listCommonQuestion',
          displayName: '常见问题',
        },
        {
          name: 'listFeedback',
          displayName: '学员反馈',
        },
      ],
    },

  ],
}

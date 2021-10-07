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
      name: 'courses',
      displayName: '课程系统',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-tables',
      },
      children: [
        /*        {
          name: 'listService',
          displayName: '服务列表',
        }, */
        {
          name: 'listLibaPreview',
          displayName: '篱笆预告',
        },
        {
          name: 'listFreeOpenCourse',
          displayName: '免费公开课列表',
        },
        {
          name: 'listOnlineAction',
          displayName: '在线项目实战列表',
        },
        {
          name: 'listEnterpriseToOne',
          displayName: '名企一对一列表',
        },
        {
          name: 'listJobCounseling',
          displayName: '求职辅导',
        },
        {
          name: 'listLecture',
          displayName: '分享会/讲座列表',
        },
        {
          name: 'listCourseTag',
          displayName: '课程标签',
        },
      ],
    },
    {
      name: 'referrals',
      displayName: '内推系统',
      meta: {
        iconClass: 'maki maki-commerical-building va-icon maki maki-commerical-building',
      },
      children: [
        {
          name: 'listReferral',
          displayName: '内推列表',
        },
        {
          name: 'listReferralTag',
          displayName: '内推标签列表',
        },
      ],
    },
    {
      name: 'consultings',
      displayName: '导师咨询系统',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-files',
      },
      children: [
        {
          name: 'listConsulting',
          displayName: '导师咨询列表',
        },
      ],
    },
    {
      name: 'mentors',
      displayName: '导师管理',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-user',
      },
      children: [
        {
          name: 'listMentor',
          displayName: '导师列表',
        },
        {
          name: 'listMentorApplication',
          displayName: '导师申请表',
        },
        {
          name: 'listMentorExpertField',
          displayName: '导师擅长领域标签',
        },
        {
          name: 'listMentorIndustry',
          displayName: '导师所处行业',
        },
      ],
    },
    {
      name: 'Auditings',
      displayName: '审核管理',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-forms',
      },
      children: [
        {
          name: 'listConsulting',
          displayName: '审核中导师咨询列表',
        },
        {
          name: 'listAuditingOnlineAction',
          displayName: '审核中在线实战列表',
        },
        {
          name: 'listAuditingEnterpriseToOne',
          displayName: '审核中名企一对一',
        },
        {
          name: 'listAuditingJobCounseling',
          displayName: '审核中求职辅导',
        },
      ],
    },
    {
      name: 'Comments',
      displayName: '评论管理',
      meta: {
        iconClass: 'vuestic-iconset vuestic-iconset-comments',
      },
      children: [
        {
          name: 'listComment',
          displayName: '评论列表',
        },
      ],
    },
    {
      name: 'Users',
      displayName: '用户管理',
      meta: {
        iconClass: 'entypo entypo-users va-icon entypo entypo-users',
      },
      children: [
        {
          name: 'listUser',
          displayName: '用户列表',
        },
      ],
    },

    /*    {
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
    }, */

  ],
}

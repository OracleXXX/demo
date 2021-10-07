import Vue from 'vue'
import Router from 'vue-router'
import AuthLayout from '../components/auth/AuthLayout'
import AppLayout from '../components/admin/AppLayout'

Vue.use(Router)

const EmptyParentComponent = {
  template: '<router-view></router-view>',
}

const demoRoutes = []

export default new Router({
  mode: process.env.VUE_APP_ROUTER_MODE_HISTORY === 'true' ? 'history' : 'hash',
  routes: [
    ...demoRoutes,
    {
      path: '*',
      redirect: { name: 'dashboard' },
    },
    {
      path: '/auth',
      component: AuthLayout,
      children: [
        {
          name: 'login',
          path: 'login',
          component: () => import('../components/auth/login/Login.vue'),
        },
        {
          name: 'signup',
          path: 'signup',
          component: () => import('../components/auth/signup/Signup.vue'),
        },
        {
          path: '',
          redirect: { name: 'login' },
        },
      ],
    },
    {
      name: 'Admin',
      path: '/admin',
      component: AppLayout,
      children: [
        {
          name: 'dashboard',
          path: 'dashboard',
          component: () => import('../components/dashboard/Dashboard.vue'),
          default: true,
        },
        {
          name: 'referrals',
          path: 'referrals',
          component: EmptyParentComponent,
          children: [
            {
              name: 'listReferral',
              path: 'listReferral',
              component: () => import('../components/referral/referral'),
            },
            {
              name: 'saveReferral',
              path: 'saveReferral',
              component: () => import('../components/referral/saveReferral'),
            },
            {
              name: 'updateReferral',
              path: 'updateReferral/:id',
              component: () => import('../components/referral/saveReferral'),
            },
            {
              name: 'listReferralTag',
              path: 'listReferralTag',
              component: () => import('../components/referral/referralTag'),
            },
            {
              name: 'saveReferralTag',
              path: 'saveReferralTag',
              component: () => import('../components/referral/saveReferralTag'),
            },
            {
              name: 'updateReferralTag',
              path: 'updateReferralTag/:id',
              component: () => import('../components/referral/saveReferralTag'),
            },
          ],
        },
        {
          name: 'services',
          path: 'services',
          component: EmptyParentComponent,
          children: [
            // 篱笆预告
            {
              name: 'listLibaPreview',
              path: 'listLibaPreview',
              component: () => import('../components/service/libaPreview/listLibaPreview'),
            },
            {
              name: 'saveLibaPreview',
              path: 'saveLibaPreview',
              component: () => import('../components/service/libaPreview/saveLibaPreview'),
            },
            {
              name: 'updateLibaPreview',
              path: 'updateLibaPreview/:id',
              component: () => import('../components/service/libaPreview/saveLibaPreview'),
            },
            // 在线实战项目
            {
              name: 'listOnlineAction',
              path: 'listOnlineAction',
              component: () => import('../components/service/onlineAction/listOnlineAction'),
            },
            {
              name: 'saveOnlineAction',
              path: 'saveOnlineAction',
              component: () => import('../components/service/onlineAction/saveOnlineAction'),
            },
            {
              name: 'updateOnlineAction',
              path: 'updateOnlineAction/:id',
              component: () => import('../components/service/onlineAction/saveOnlineAction'),
            },
            // 免费公开课
            {
              name: 'listFreeOpenCourse',
              path: 'listFreeOpenCourse',
              component: () => import('../components/service/freeOpenCourse/listFreeOpenCourse'),
            },
            {
              name: 'saveFreeOpenCourse',
              path: 'saveFreeOpenCourse',
              component: () => import('../components/service/freeOpenCourse/saveFreeOpenCourse'),
            },
            {
              name: 'updateFreeOpenCourse',
              path: 'updateFreeOpenCourse/:id',
              component: () => import('../components/service/freeOpenCourse/saveFreeOpenCourse'),
            },
            // 名企一对一
            {
              name: 'listEnterpriseToOne',
              path: 'listEnterpriseToOne',
              component: () => import('../components/service/enterpriseToOne/listEnterpriseToOne'),
            },
            {
              name: 'saveEnterpriseToOne',
              path: 'saveEnterpriseToOne',
              component: () => import('../components/service/enterpriseToOne/saveEnterpriseToOne'),
            },
            {
              name: 'updateEnterpriseToOne',
              path: 'updateEnterpriseToOne/:id',
              component: () => import('../components/service/enterpriseToOne/saveEnterpriseToOne'),
            },
            // 求职辅导
            {
              name: 'listJobCounseling',
              path: 'listJobCounseling',
              component: () => import('../components/service/jobCounseling/listJobCounseling'),
            },
            {
              name: 'saveJobCounseling',
              path: 'saveJobCounseling',
              component: () => import('../components/service/jobCounseling/saveJobCounseling'),
            },
            {
              name: 'updateJobCounseling',
              path: 'updateJobCounseling/:id',
              component: () => import('../components/service/jobCounseling/saveJobCounseling'),
            },
            // 讲座。分享会
            {
              name: 'listLecture',
              path: 'listLecture',
              component: () => import('../components/service/lecture/listLecture'),
            },
            {
              name: 'saveLecture',
              path: 'saveLecture',
              component: () => import('../components/service/lecture/saveLecture'),
            },
            {
              name: 'updateLecture',
              path: 'updateLecture/:id',
              component: () => import('../components/service/lecture/saveLecture'),
            },
            // 课程标签
            {
              name: 'listCourseTag',
              path: 'listCourseTag',
              component: () => import('../components/service/courseTag/listCourseTag'),
            },
            {
              name: 'saveCourseTag',
              path: 'saveCourseTag',
              component: () => import('../components/service/courseTag/saveCourseTag'),
            },
            {
              name: 'updateCourseTag',
              path: 'updateCourseTag/:id',
              component: () => import('../components/service/courseTag/saveCourseTag'),
            },

          ],
        },
        {
          name: 'consultings',
          path: 'consultings',
          component: EmptyParentComponent,
          children: [
            {
              name: 'listConsulting',
              path: 'listConsulting',
              component: () => import('../components/service/consulting/listConsulting'),
            },
            {
              name: 'listConsulting',
              path: 'listConsulting/:mentorUid',
              component: () => import('../components/service/consulting/listConsulting'),
            },
            {
              name: 'saveConsulting',
              path: 'saveConsulting',
              component: () => import('../components/service/consulting/saveConsulting'),
            },
            {
              name: 'updateConsulting',
              path: 'updateConsulting/:uid',
              component: () => import('../components/service/consulting/saveConsulting'),
            },
          ],
        },
        {
          name: 'mentors',
          path: 'mentors',
          component: EmptyParentComponent,
          children: [
            {
              name: 'listMentor',
              path: 'listMentor',
              component: () => import('../components/mentor/listMentor'),
            },
            {
              name: 'saveMentor',
              path: 'saveMentor',
              component: () => import('../components/mentor/getMentor'),
            },
            {
              name: 'getMentor',
              path: 'getMentor/:uid',
              component: () => import('../components/mentor/getMentor'),
            },
            {
              name: 'listOfferedCourse',
              path: 'listOfferedCourse/:uid',
              component: () => import('../components/mentor/listOfferedCourse'),
            },
            {
              name: 'listMentorApplication',
              path: 'listMentorApplication',
              component: () => import('../components/mentor/listMentorApplication'),
            },
            {
              name: 'getMentorApplication',
              path: 'getMentorInfo/:uid',
              component: () => import('../components/mentor/getMentorApplication'),
            },
            {
              name: 'listMentorExpertField',
              path: 'listMentorExpertField',
              component: () => import('../components/mentor/listMentorExpertField'),
            },
            {
              name: 'saveMentorExpertField',
              path: 'saveMentorExpertField',
              component: () => import('../components/mentor/saveMentorExpertField'),
            },
            {
              name: 'updateMentorExpertField',
              path: 'updateMentorExpertField/:id',
              component: () => import('../components/mentor/saveMentorExpertField'),
            },
            {
              name: 'listMentorIndustry',
              path: 'listMentorIndustry',
              component: () => import('../components/mentor/listMentorIndustry'),
            },
            {
              name: 'saveMentorIndustry',
              path: 'saveMentorIndustry',
              component: () => import('../components/mentor/saveMentorIndustry'),
            },
            {
              name: 'updateMentorIndustry',
              path: 'updateMentorIndustry/:id',
              component: () => import('../components/mentor/saveMentorIndustry'),
            },
          ],
        },
        {
          name: 'comments',
          path: 'comments',
          component: EmptyParentComponent,
          children: [
            {
              name: 'listComment',
              path: 'listComment',
              component: () => import('../components/comments/listComment'),
            },
            {
              name: 'getComment',
              path: 'getComment',
              component: () => import('../components/comments/getComment'),
            },
          ],
        },
        {
          name: 'users',
          path: 'users',
          component: EmptyParentComponent,
          children: [
            {
              name: 'listUser',
              path: 'listUser',
              component: () => import('../components/user/listUser'),
            },
            {
              name: 'updateUser',
              path: 'updateUser/:uid',
              component: () => import('../components/user/saveUser'),
            },
          ],
        },
        {
          name: 'Auditings',
          path: 'auditiins',

        },
      ],
    },
  ],
})

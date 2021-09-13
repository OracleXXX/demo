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
              name: 'listReferral',
              path: 'listReferral',
              component: () => import('../components/referral/referral'),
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
              component: () => import('../components/service/enterpriseToOne/enterpriseToOne'),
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
          ],
        },
      ],
    },
  ],
})

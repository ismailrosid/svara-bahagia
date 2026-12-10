import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import PackagesPage from '@/pages/PackagesPage.vue'
import CheckoutPage from '@/pages/CheckoutPage.vue'
import OrderStatusPage from '@/pages/OrderStatusPage.vue'
import MulyoInvitationPage from '@/pages/MulyoInvitationPage.vue'
import TimelessRomancePage from '@/pages/TimelessRomancePage.vue'
import NewsInvitationPage from '@/pages/NewsInvitationPage.vue'
import GardenJamPage from '@/pages/GardenJamPage.vue'
import AGardenWeKnewPage from '@/pages/AGardenWeKnewPage.vue'
import BolonInvitationPage from '@/pages/BolonInvitationPage.vue'
import RoxaneInvitationPage from '@/pages/RoxaneInvitationPage.vue'
import TegelInvitationPage from '@/pages/TegelInvitationPage.vue'
import MountainsInvitationPage from '@/pages/MountainsInvitationPage.vue'
import RupaBaliInvitationPage from '@/pages/RupaBaliInvitationPage.vue'
import KeshikiInvitationPage from '@/pages/KeshikiInvitationPage.vue'
import LettersBloomInvitationPage from '@/pages/LettersBloomInvitationPage.vue'
import SeomraInvitationPage from '@/pages/SeomraInvitationPage.vue'
import WhisperingDawnInvitationPage from '@/pages/WhisperingDawnInvitationPage.vue'
import EngagementInvitationPage from '@/pages/EngagementInvitationPage.vue'
import BirthdayInvitationPage from '@/pages/BirthdayInvitationPage.vue'
import KhitananInvitationPage from '@/pages/KhitananInvitationPage.vue'
import AqiqahInvitationPage from '@/pages/AqiqahInvitationPage.vue'
import AdminLoginPage from '@/pages/admin/AdminLoginPage.vue'
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage.vue'
import { adminService } from '@/services/admin.service'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/packages',
      name: 'packages',
      component: PackagesPage,
    },
    {
      path: '/checkout/:packageSlug',
      name: 'checkout',
      component: CheckoutPage,
    },
    {
      path: '/order/:orderNumber',
      name: 'order-status',
      component: OrderStatusPage,
    },
    {
      path: '/invitation/mulyo',
      alias: '/undangan/mulyo',
      name: 'invitation-mulyo',
      component: MulyoInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/timeless-romance',
      alias: '/undangan/timeless-romance',
      name: 'invitation-timeless-romance',
      component: TimelessRomancePage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/news',
      alias: '/undangan/news',
      name: 'invitation-news',
      component: NewsInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/garden-jam',
      alias: '/undangan/garden-jam',
      name: 'invitation-garden-jam',
      component: GardenJamPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/a-garden-we-knew',
      alias: '/undangan/a-garden-we-knew',
      name: 'invitation-a-garden-we-knew',
      component: AGardenWeKnewPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/bolon-2',
      alias: '/undangan/bolon-2',
      name: 'invitation-bolon-2',
      component: BolonInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/roxane',
      alias: '/undangan/roxane',
      name: 'invitation-roxane',
      component: RoxaneInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/tegel',
      alias: '/undangan/tegel',
      name: 'invitation-tegel',
      component: TegelInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/mountains',
      alias: '/undangan/mountains',
      name: 'invitation-mountains',
      component: MountainsInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/rupa-bali',
      alias: '/undangan/rupa-bali',
      name: 'invitation-rupa-bali',
      component: RupaBaliInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/keshiki',
      alias: '/undangan/keshiki',
      name: 'invitation-keshiki',
      component: KeshikiInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/letters-in-bloom',
      alias: '/undangan/letters-in-bloom',
      name: 'invitation-letters-in-bloom',
      component: LettersBloomInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/seomra',
      alias: '/undangan/seomra',
      name: 'invitation-seomra',
      component: SeomraInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/whispering-dawn',
      alias: '/undangan/whispering-dawn',
      name: 'invitation-whispering-dawn',
      component: WhisperingDawnInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/engagement/:slug',
      alias: '/undangan/engagement/:slug',
      name: 'invitation-engagement',
      component: EngagementInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/birthday/:slug',
      alias: '/undangan/birthday/:slug',
      name: 'invitation-birthday',
      component: BirthdayInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/khitanan/:slug',
      alias: '/undangan/khitanan/:slug',
      name: 'invitation-khitanan',
      component: KhitananInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/invitation/aqiqah/:slug',
      alias: '/undangan/aqiqah/:slug',
      name: 'invitation-aqiqah',
      component: AqiqahInvitationPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/admin',
      redirect: '/admin/dashboard',
    },
    {
      path: '/template-preview/:slug',
      name: 'template-preview',
      component: () => import('@/pages/TemplatePreviewPage.vue'),
      meta: { standaloneLayout: true, isPreviewMode: true },
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: AdminLoginPage,
      meta: { standaloneLayout: true },
    },
    {
      path: '/admin/:section?',
      name: 'admin-dashboard',
      component: AdminDashboardPage,
      meta: { standaloneLayout: true, requiresAdminAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  if (to.meta.requiresAdminAuth && !adminService.getSession()) {
    return '/admin/login'
  }
  return true
})

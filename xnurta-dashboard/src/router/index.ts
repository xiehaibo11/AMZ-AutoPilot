import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/dashboard/DashboardHome.vue'),
    meta: { title: '首页看板', icon: 'DataBoard' }
  },
  {
    path: '/dashboard/custom',
    name: 'CustomDashboard',
    component: () => import('@/views/dashboard/CustomDashboard.vue'),
    meta: { title: '自定义看板', icon: 'Grid' }
  },
  {
    path: '/dashboard/custom/editor',
    name: 'DashboardEditor',
    component: () => import('@/views/dashboard/DashboardEditor.vue'),
    meta: { title: '编辑看板', icon: 'Edit' }
  },
  {
    path: '/dashboard/custom/editor/:id',
    name: 'DashboardEditorEdit',
    component: () => import('@/views/dashboard/DashboardEditor.vue'),
    meta: { title: '编辑看板', icon: 'Edit' }
  },
  {
    path: '/ads',
    name: 'AdManagement',
    component: () => import('@/views/ads/AdManagement.vue'),
    meta: { title: '广告管理', icon: 'Promotion' }
  },
  {
    path: '/ads/keywords',
    name: 'KeywordManagement',
    component: () => import('@/views/ads/KeywordManagement.vue'),
    meta: { title: '关键词管理', icon: 'Key' }
  },
  {
    path: '/ai-center',
    name: 'AICenter',
    component: () => import('@/views/ai-center/AICenterView.vue'),
    meta: { title: 'AI 智能中心', icon: 'MagicStick' }
  },
  {
    path: '/ai-center/managed-group/:id?',
    name: 'ManagedGroupDetail',
    component: () => import('@/views/ai-center/ManagedGroupDetail.vue'),
    meta: { title: 'AI托管组详情', icon: 'MagicStick' }
  },
  {
    path: '/tools',
    name: 'Tools',
    component: () => import('@/views/tools/ToolsView.vue'),
    meta: { title: '效率工具', icon: 'Tools' }
  },
  {
    path: '/tools/automation',
    name: 'AutomationRules',
    component: () => import('@/views/tools/AutomationRulesView.vue'),
    meta: { title: '自动化规则', icon: 'SetUp' }
  },
  {
    path: '/products',
    name: 'Products',
    component: () => import('@/views/products/ProductsView.vue'),
    meta: { title: '商品中心', icon: 'Goods' }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/views/settings/Settings.vue'),
    meta: { title: '设置', icon: 'Setting' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard
router.beforeEach((to, _from, next) => {
  // Update page title
  const title = to.meta.title as string
  document.title = title ? `${title} - Xnurta` : 'Xnurta'
  next()
})

export default router

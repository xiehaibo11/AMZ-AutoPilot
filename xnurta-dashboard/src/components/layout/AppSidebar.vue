<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface Props {
  collapsed?: boolean
}

defineProps<Props>()
defineEmits<{
  toggle: []
}>()

const route = useRoute()
const router = useRouter()

const menuItems = [
  { 
    title: '数据看板', 
    icon: 'DataBoard', 
    children: [
      { title: '首页看板', path: '/dashboard', icon: 'House' },
      { title: '自定义看板', path: '/dashboard/custom', icon: 'Grid' }
    ]
  },
  { 
    title: '智能中心', 
    icon: 'MagicStick', 
    children: [
      { title: 'AI 托管组', path: '/ai-center', icon: 'Cpu' }
    ]
  },
  { 
    title: '商品中心', 
    icon: 'Goods', 
    children: [
      { title: '商品列表', path: '/products', icon: 'Box' }
    ]
  },
  { 
    title: '广告管理', 
    icon: 'Promotion', 
    children: [
      { title: '全部广告活动', path: '/ads', icon: 'List' },
      { title: '关键词管理', path: '/ads/keywords', icon: 'Key' }
    ]
  },
  { 
    title: '效率工具', 
    icon: 'SetUp', 
    children: [
      { title: '工具中心', path: '/tools', icon: 'Tools' },
      { title: '自动化规则', path: '/tools/automation', icon: 'Timer' }
    ]
  },
  { 
    title: '设置', 
    icon: 'Setting', 
    children: [
      { title: '账号设置', path: '/settings', icon: 'User' }
    ]
  }
]

const isActive = (path: string) => route.path === path

const navigateTo = (path: string) => {
  router.push(path)
}
</script>

<template>
  <aside class="sidebar" :class="{ collapsed }">
    <!-- Logo -->
    <div class="sidebar-logo">
      <div class="logo-icon">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#CA8A04"/>
          <path d="M8 16L16 8L24 16L16 24L8 16Z" fill="white"/>
        </svg>
      </div>
      <transition name="fade">
        <span v-if="!collapsed" class="logo-text">Xnurta</span>
      </transition>
    </div>
    
    <!-- Menu -->
    <nav class="sidebar-nav">
      <div v-for="group in menuItems" :key="group.title" class="menu-group">
        <div class="menu-group-title" v-if="!collapsed">
          {{ group.title }}
        </div>
        <div 
          v-for="item in group.children" 
          :key="item.path"
          class="menu-item"
          :class="{ active: isActive(item.path) }"
          @click="navigateTo(item.path)"
        >
          <el-icon :size="20">
            <component :is="item.icon" />
          </el-icon>
          <transition name="fade">
            <span v-if="!collapsed" class="menu-item-text">{{ item.title }}</span>
          </transition>
        </div>
      </div>
    </nav>
    
    <!-- Collapse Toggle -->
    <div class="sidebar-toggle" @click="$emit('toggle')">
      <el-icon :size="20">
        <component :is="collapsed ? 'Expand' : 'Fold'" />
      </el-icon>
    </div>
  </aside>
</template>

<style lang="scss" scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 260px;
  height: 100vh;
  background: var(--color-primary);
  color: var(--color-bg);
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  z-index: 100;
  
  &.collapsed {
    width: 64px;
  }
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-5) var(--space-4);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo-icon {
  flex-shrink: 0;
}

.logo-text {
  font-family: var(--font-heading);
  font-size: 24px;
  font-weight: 700;
  color: var(--color-bg);
  white-space: nowrap;
}

.sidebar-nav {
  flex: 1;
  padding: var(--space-4) 0;
  overflow-y: auto;
}

.menu-group {
  margin-bottom: var(--space-4);
}

.menu-group-title {
  padding: var(--space-2) var(--space-4);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: rgba(250, 250, 249, 0.5);
}

.menu-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  color: rgba(250, 250, 249, 0.7);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: var(--color-bg);
  }
  
  &.active {
    background: rgba(202, 138, 4, 0.15);
    color: var(--color-accent);
    border-left: 3px solid var(--color-cta);
  }
}

.menu-item-text {
  white-space: nowrap;
}

.sidebar-toggle {
  padding: var(--space-4);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  color: rgba(250, 250, 249, 0.7);
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: var(--color-bg);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

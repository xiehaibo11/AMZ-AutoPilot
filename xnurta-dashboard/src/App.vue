<script setup lang="ts">
import { ref } from 'vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'

const isCollapsed = ref(false)
</script>

<template>
  <div class="app-layout">
    <!-- Sidebar -->
    <AppSidebar :collapsed="isCollapsed" @toggle="isCollapsed = !isCollapsed" />
    
    <!-- Main Content -->
    <div class="app-main" :class="{ 'sidebar-collapsed': isCollapsed }">
      <!-- Header -->
      <AppHeader />
      
      <!-- Page Content -->
      <main class="app-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  background: var(--color-bg);
}

.app-main {
  flex: 1;
  margin-left: 260px;
  transition: margin-left 0.3s ease;
  
  &.sidebar-collapsed {
    margin-left: 64px;
  }
}

.app-content {
  padding: var(--space-6);
  min-height: calc(100vh - 64px);
}

// Page transition
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

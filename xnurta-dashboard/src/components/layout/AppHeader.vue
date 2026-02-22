<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pageTitle = computed(() => route.meta.title as string || 'Xnurta')

// Date Range
const dateRange = ref<[Date, Date]>([
  new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  new Date()
])

// Store Selection
const selectedStore = ref('all')
const stores = [
  { value: 'all', label: '全部店铺' },
  { value: 'us', label: '美国站 - Brand A' },
  { value: 'uk', label: '英国站 - Brand A' },
  { value: 'de', label: '德国站 - Brand B' }
]

// Currency
const currency = ref('USD')
const currencies = ['USD', 'CNY', 'EUR', 'GBP']

// ACOS/ROAS Toggle
const metricType = ref<'acos' | 'roas'>('acos')
</script>

<template>
  <header class="app-header">
    <!-- Left: Page Title -->
    <div class="header-left">
      <h1 class="page-title">{{ pageTitle }}</h1>
    </div>
    
    <!-- Right: Filters & Actions -->
    <div class="header-right">
      <!-- Date Range -->
      <el-date-picker
        v-model="dateRange"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        :shortcuts="[
          { text: '近7天', value: () => [new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), new Date()] },
          { text: '近14天', value: () => [new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), new Date()] },
          { text: '近30天', value: () => [new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), new Date()] },
          { text: '本月', value: () => [new Date(new Date().getFullYear(), new Date().getMonth(), 1), new Date()] }
        ]"
        class="date-picker"
      />
      
      <!-- Store Selector -->
      <el-select v-model="selectedStore" placeholder="选择店铺" class="store-select">
        <el-option
          v-for="store in stores"
          :key="store.value"
          :label="store.label"
          :value="store.value"
        />
      </el-select>
      
      <!-- Currency -->
      <el-select v-model="currency" placeholder="币种" class="currency-select">
        <el-option v-for="c in currencies" :key="c" :label="c" :value="c" />
      </el-select>
      
      <!-- ACOS/ROAS Toggle -->
      <el-button-group class="metric-toggle">
        <el-button 
          :type="metricType === 'acos' ? 'primary' : 'default'"
          @click="metricType = 'acos'"
        >
          ACOS
        </el-button>
        <el-button 
          :type="metricType === 'roas' ? 'primary' : 'default'"
          @click="metricType = 'roas'"
        >
          ROAS
        </el-button>
      </el-button-group>
      
      <!-- User Avatar -->
      <el-dropdown trigger="click">
        <div class="user-avatar">
          <el-avatar :size="36" class="avatar">
            <el-icon><User /></el-icon>
          </el-avatar>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>
              <el-icon><User /></el-icon> 个人资料
            </el-dropdown-item>
            <el-dropdown-item>
              <el-icon><Setting /></el-icon> 设置
            </el-dropdown-item>
            <el-dropdown-item divided>
              <el-icon><SwitchButton /></el-icon> 退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
  padding: 0 var(--space-6);
  background: var(--color-elevated);
  border-bottom: 1px solid var(--color-border);
}

.header-left {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.page-title {
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.date-picker {
  width: 260px;
}

.store-select {
  width: 180px;
}

.currency-select {
  width: 90px;
}

.metric-toggle {
  :deep(.el-button) {
    padding: 8px 16px;
    font-size: 13px;
    font-weight: 600;
  }
}

.user-avatar {
  cursor: pointer;
  margin-left: var(--space-2);
}

.avatar {
  background: var(--color-cta);
  color: white;
}
</style>

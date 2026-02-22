<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref('campaigns')
const searchQuery = ref('')
const selectedRows = ref<number[]>([])

// Mock Data
const campaigns = ref([
  { id: 1, name: 'SP-Brand Defense', type: 'SP', status: 'active', budget: 100, spend: 85.50, sales: 320.00, acos: 26.7, orders: 12 },
  { id: 2, name: 'SP-Auto Discovery', type: 'SP', status: 'active', budget: 50, spend: 48.20, sales: 180.50, acos: 26.7, orders: 8 },
  { id: 3, name: 'SB-Video Showcase', type: 'SB', status: 'paused', budget: 80, spend: 0, sales: 0, acos: 0, orders: 0 },
  { id: 4, name: 'SD-Retargeting', type: 'SD', status: 'active', budget: 60, spend: 42.80, sales: 125.00, acos: 34.2, orders: 5 }
])
</script>

<template>
  <div class="ad-management">
    <!-- Header -->
    <div class="page-header">
      <h1 class="page-title">广告管理</h1>
      <div class="header-actions">
        <el-button type="primary">
          <el-icon><Plus /></el-icon> 创建广告
        </el-button>
      </div>
    </div>
    
    <!-- Tabs -->
    <div class="tabs-bar">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="广告活动" name="campaigns" />
        <el-tab-pane label="广告组" name="adGroups" />
        <el-tab-pane label="关键词" name="keywords" />
        <el-tab-pane label="搜索词" name="searchTerms" />
      </el-tabs>
    </div>
    
    <!-- Filters -->
    <div class="filter-bar">
      <el-input
        v-model="searchQuery"
        placeholder="搜索广告活动..."
        prefix-icon="Search"
        clearable
        class="search-input"
      />
      <el-select placeholder="广告类型" class="filter-select">
        <el-option label="全部" value="" />
        <el-option label="SP" value="sp" />
        <el-option label="SB" value="sb" />
        <el-option label="SD" value="sd" />
      </el-select>
      <el-select placeholder="状态" class="filter-select">
        <el-option label="全部" value="" />
        <el-option label="开启" value="active" />
        <el-option label="暂停" value="paused" />
      </el-select>
      <el-button>
        <el-icon><Filter /></el-icon> 更多筛选
      </el-button>
    </div>
    
    <!-- Table -->
    <div class="table-container">
      <el-table
        :data="campaigns"
        @selection-change="(val) => selectedRows = val.map(r => r.id)"
        style="width: 100%"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column prop="name" label="广告活动" min-width="200">
          <template #default="{ row }">
            <div class="campaign-name">
              <span class="ad-type-indicator" :class="`type-${row.type.toLowerCase()}`"></span>
              <span class="name">{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="类型" width="80">
          <template #default="{ row }">
            <span class="type-badge">{{ row.type }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <span class="status-badge" :class="row.status">
              {{ row.status === 'active' ? '开启' : '暂停' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="budget" label="日预算" width="100" align="right">
          <template #default="{ row }">
            <span class="mono">${{ row.budget.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="spend" label="花费" width="100" align="right">
          <template #default="{ row }">
            <span class="mono">${{ row.spend.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="sales" label="销售额" width="100" align="right">
          <template #default="{ row }">
            <span class="mono">${{ row.sales.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="acos" label="ACOS" width="100" align="right">
          <template #default="{ row }">
            <span class="mono">{{ row.acos.toFixed(2) }}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="orders" label="订单" width="80" align="right">
          <template #default="{ row }">
            <span class="mono">{{ row.orders }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default>
            <el-button size="small" text>
              <el-icon><Edit /></el-icon>
            </el-button>
            <el-button size="small" text>
              <el-icon><More /></el-icon>
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- Bulk Actions Bar -->
    <transition name="slide-up">
      <div v-if="selectedRows.length > 0" class="bulk-actions">
        <span class="selected-count">已选择 {{ selectedRows.length }} 项</span>
        <div class="actions">
          <el-button size="small">批量开启</el-button>
          <el-button size="small">批量暂停</el-button>
          <el-button size="small">调整预算</el-button>
          <el-button size="small">复制</el-button>
        </div>
      </div>
    </transition>
  </div>
</template>

<style lang="scss" scoped>
.ad-management {
  padding: var(--space-2);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-6);
}

.page-title {
  font-family: var(--font-heading);
  font-size: 28px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.tabs-bar {
  margin-bottom: var(--space-4);
  
  :deep(.el-tabs__item.is-active) {
    color: var(--color-cta);
  }
  
  :deep(.el-tabs__active-bar) {
    background-color: var(--color-cta);
  }
}

.filter-bar {
  display: flex;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
  padding: var(--space-4);
  background: var(--color-surface);
  border-radius: var(--radius-lg);
}

.search-input {
  width: 300px;
}

.filter-select {
  width: 120px;
}

.table-container {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.campaign-name {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.ad-type-indicator {
  width: 4px;
  height: 20px;
  border-radius: 2px;
  
  &.type-sp { background: var(--color-cta); }
  &.type-sb { background: var(--color-primary); }
  &.type-sd { background: var(--color-text-muted); }
}

.type-badge {
  padding: 2px 8px;
  background: var(--color-surface);
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.status-badge {
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 600;
  
  &.active {
    background: rgba(202, 138, 4, 0.15);
    color: var(--color-cta);
  }
  
  &.paused {
    background: var(--color-muted);
    color: var(--color-text-muted);
  }
}

.mono {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

.bulk-actions {
  position: fixed;
  bottom: var(--space-6);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: var(--space-6);
  padding: var(--space-4) var(--space-6);
  background: var(--color-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  z-index: 100;
}

.selected-count {
  color: white;
  font-weight: 500;
}

.actions {
  display: flex;
  gap: var(--space-2);
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translate(-50%, 20px);
}
</style>

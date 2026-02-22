<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

// Mock dashboard data
const dashboards = ref([
  {
    id: 'd1',
    name: '广告总览看板',
    description: 'SP/SB/SD广告数据汇总分析',
    creator: '主账号',
    createdAt: '2026-01-15',
    updatedAt: '2026-02-01',
    cardsCount: 8,
    isFavorite: true,
    thumbnail: 'dashboard'
  },
  {
    id: 'd2',
    name: '关键词表现分析',
    description: '核心关键词的投放效果追踪',
    creator: '运营-张三',
    createdAt: '2026-01-20',
    updatedAt: '2026-01-28',
    cardsCount: 5,
    isFavorite: false,
    thumbnail: 'table'
  },
  {
    id: 'd3',
    name: '品牌新客监控',
    description: 'SB/SD品牌新客数据监控',
    creator: '主账号',
    createdAt: '2026-01-25',
    updatedAt: '2026-02-03',
    cardsCount: 6,
    isFavorite: true,
    thumbnail: 'chart'
  },
  {
    id: 'd4',
    name: 'AI托管效果追踪',
    description: 'AI托管组的ACOS和销售趋势',
    creator: '运营-李四',
    createdAt: '2026-01-28',
    updatedAt: '2026-02-02',
    cardsCount: 4,
    isFavorite: false,
    thumbnail: 'chart'
  }
])

// Filters
const searchQuery = ref('')
const creatorFilter = ref('')

const creators = computed(() => {
  return [...new Set(dashboards.value.map(d => d.creator))]
})

const filteredDashboards = computed(() => {
  let result = dashboards.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(d =>
      d.name.toLowerCase().includes(query) ||
      d.description.toLowerCase().includes(query)
    )
  }

  if (creatorFilter.value) {
    result = result.filter(d => d.creator === creatorFilter.value)
  }

  // Sort: favorites first, then by updatedAt
  return result.sort((a, b) => {
    if (a.isFavorite !== b.isFavorite) {
      return a.isFavorite ? -1 : 1
    }
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  })
})

// Actions
const handleCreateDashboard = () => {
  router.push('/dashboard/custom/editor')
}

const handleViewDashboard = (id: string) => {
  router.push(`/dashboard/custom/${id}`)
}

const handleEditDashboard = (id: string) => {
  router.push(`/dashboard/custom/editor/${id}`)
}

const handleCopyDashboard = async (dashboard: typeof dashboards.value[0]) => {
  ElMessage.success(`已复制看板：${dashboard.name}`)
}

const handleToggleFavorite = (dashboard: typeof dashboards.value[0]) => {
  dashboard.isFavorite = !dashboard.isFavorite
  ElMessage.success(dashboard.isFavorite ? '已添加到常用' : '已取消常用')
}

const handleDeleteDashboard = async (dashboard: typeof dashboards.value[0]) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除看板「${dashboard.name}」吗？此操作不可恢复。`,
      '删除确认',
      { type: 'warning' }
    )
    dashboards.value = dashboards.value.filter(d => d.id !== dashboard.id)
    ElMessage.success('看板已删除')
  } catch {
    // User cancelled
  }
}

const handleShareDashboard = (dashboard: typeof dashboards.value[0]) => {
  ElMessage.info(`分享功能：${dashboard.name}`)
}

const handleViewTemplates = () => {
  ElMessage.info('查看看板模板')
}

// Selected dashboards for batch open
const selectedDashboards = ref<string[]>([])

const handleBatchOpen = () => {
  if (selectedDashboards.value.length === 0) {
    ElMessage.warning('请先选择要打开的看板')
    return
  }
  if (selectedDashboards.value.length > 5) {
    ElMessage.warning('最多可同时打开5个看板')
    return
  }
  selectedDashboards.value.forEach(id => {
    window.open(`/dashboard/custom/${id}`, '_blank')
  })
}

const toggleSelect = (id: string) => {
  const index = selectedDashboards.value.indexOf(id)
  if (index > -1) {
    selectedDashboards.value.splice(index, 1)
  } else {
    if (selectedDashboards.value.length < 5) {
      selectedDashboards.value.push(id)
    } else {
      ElMessage.warning('最多可选择5个看板')
    }
  }
}
</script>

<template>
  <div class="custom-dashboard">
    <!-- Header -->
    <header class="page-header">
      <div class="header-left">
        <h1 class="page-title">自定义看板</h1>
        <p class="page-description">跨店铺、跨广告类型数据整合，自由组配分析视图</p>
      </div>
      <div class="header-actions">
        <el-button @click="handleViewTemplates">
          <el-icon><Document /></el-icon>
          看板模板
        </el-button>
        <el-button type="primary" @click="handleCreateDashboard">
          <el-icon><Plus /></el-icon>
          新建看板
        </el-button>
      </div>
    </header>

    <!-- Filters -->
    <div class="filters-bar">
      <el-input
        v-model="searchQuery"
        placeholder="搜索看板名称或描述..."
        prefix-icon="Search"
        clearable
        class="search-input"
      />
      <el-select
        v-model="creatorFilter"
        placeholder="创建人"
        clearable
        class="creator-filter"
      >
        <el-option
          v-for="creator in creators"
          :key="creator"
          :label="creator"
          :value="creator"
        />
      </el-select>
      <div class="batch-actions" v-if="selectedDashboards.length > 0">
        <span class="selected-count">已选 {{ selectedDashboards.length }} 个</span>
        <el-button size="small" @click="handleBatchOpen">
          <el-icon><Expand /></el-icon>
          批量打开
        </el-button>
      </div>
    </div>

    <!-- Dashboard Grid -->
    <div class="dashboard-grid">
      <div
        v-for="dashboard in filteredDashboards"
        :key="dashboard.id"
        class="dashboard-card"
        :class="{ 
          'is-favorite': dashboard.isFavorite,
          'is-selected': selectedDashboards.includes(dashboard.id)
        }"
      >
        <!-- Checkbox for batch select -->
        <div class="card-checkbox" @click.stop="toggleSelect(dashboard.id)">
          <el-checkbox
            :model-value="selectedDashboards.includes(dashboard.id)"
            @change="toggleSelect(dashboard.id)"
          />
        </div>

        <!-- Favorite badge -->
        <div v-if="dashboard.isFavorite" class="favorite-badge">
          <el-icon><Star /></el-icon>
          常用
        </div>

        <!-- Thumbnail -->
        <div class="card-thumbnail" @click="handleViewDashboard(dashboard.id)">
          <div class="thumbnail-placeholder" :class="dashboard.thumbnail">
            <el-icon class="thumbnail-icon"><DataBoard /></el-icon>
          </div>
        </div>

        <!-- Info -->
        <div class="card-info">
          <h3 class="card-title" @click="handleViewDashboard(dashboard.id)">
            {{ dashboard.name }}
          </h3>
          <p class="card-description">{{ dashboard.description }}</p>
          <div class="card-meta">
            <span class="meta-item">
              <el-icon><User /></el-icon>
              {{ dashboard.creator }}
            </span>
            <span class="meta-item">
              <el-icon><Grid /></el-icon>
              {{ dashboard.cardsCount }} 个卡片
            </span>
            <span class="meta-item">
              <el-icon><Clock /></el-icon>
              {{ dashboard.updatedAt }}
            </span>
          </div>
        </div>

        <!-- Actions -->
        <div class="card-actions">
          <el-tooltip content="添加到常用/取消常用">
            <el-button
              :type="dashboard.isFavorite ? 'warning' : 'default'"
              size="small"
              circle
              @click.stop="handleToggleFavorite(dashboard)"
            >
              <el-icon><Star /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip content="编辑">
            <el-button
              size="small"
              circle
              @click.stop="handleEditDashboard(dashboard.id)"
            >
              <el-icon><Edit /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip content="复制">
            <el-button
              size="small"
              circle
              @click.stop="handleCopyDashboard(dashboard)"
            >
              <el-icon><DocumentCopy /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip content="分享">
            <el-button
              size="small"
              circle
              @click.stop="handleShareDashboard(dashboard)"
            >
              <el-icon><Share /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip content="删除">
            <el-button
              size="small"
              circle
              type="danger"
              @click.stop="handleDeleteDashboard(dashboard)"
            >
              <el-icon><Delete /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredDashboards.length === 0" class="empty-state">
      <el-icon class="empty-icon"><DataBoard /></el-icon>
      <h3>暂无看板</h3>
      <p>创建您的第一个自定义看板，开始数据分析之旅</p>
      <el-button type="primary" @click="handleCreateDashboard">
        <el-icon><Plus /></el-icon>
        新建看板
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.custom-dashboard {
  padding: var(--space-2);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-6);
}

.header-left {
  .page-title {
    font-family: var(--font-heading);
    font-size: var(--font-2xl);
    font-weight: 700;
    color: var(--color-primary);
    margin-bottom: var(--space-1);
  }

  .page-description {
    color: var(--color-secondary);
    font-size: var(--font-sm);
  }
}

.header-actions {
  display: flex;
  gap: var(--space-3);
}

.filters-bar {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
  padding: var(--space-4);
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);

  .search-input {
    width: 300px;
  }

  .creator-filter {
    width: 150px;
  }

  .batch-actions {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    margin-left: auto;
    padding-left: var(--space-4);
    border-left: 1px solid var(--color-border);

    .selected-count {
      font-size: var(--font-sm);
      color: var(--color-cta);
      font-weight: 500;
    }
  }
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--space-5);
}

.dashboard-card {
  position: relative;
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);

    .card-actions {
      opacity: 1;
    }
  }

  &.is-favorite {
    border-color: var(--color-cta);
  }

  &.is-selected {
    border-color: var(--color-cta);
    background: rgba(202, 138, 4, 0.05);
  }
}

.card-checkbox {
  position: absolute;
  top: var(--space-3);
  left: var(--space-3);
  z-index: 10;
}

.favorite-badge {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  z-index: 10;
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-2);
  background: var(--color-cta);
  color: white;
  font-size: var(--font-xs);
  font-weight: 500;
  border-radius: var(--radius-full);
}

.card-thumbnail {
  height: 140px;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  cursor: pointer;

  .thumbnail-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    &.dashboard {
      background: linear-gradient(135deg, var(--color-primary) 0%, #2D2924 100%);
    }

    &.table {
      background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-primary) 100%);
    }

    &.chart {
      background: linear-gradient(135deg, var(--color-cta) 0%, #8B6914 100%);
    }
  }

  .thumbnail-icon {
    font-size: 48px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.card-info {
  padding: var(--space-4);

  .card-title {
    font-family: var(--font-heading);
    font-size: var(--font-lg);
    font-weight: 600;
    color: var(--color-primary);
    margin-bottom: var(--space-2);
    cursor: pointer;

    &:hover {
      color: var(--color-cta);
    }
  }

  .card-description {
    font-size: var(--font-sm);
    color: var(--color-secondary);
    margin-bottom: var(--space-3);
    line-height: 1.5;
  }

  .card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);

    .meta-item {
      display: flex;
      align-items: center;
      gap: var(--space-1);
      font-size: var(--font-xs);
      color: var(--color-secondary);
    }
  }
}

.card-actions {
  display: flex;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3);
  border-top: 1px solid var(--color-border);
  background: rgba(250, 250, 249, 0.5);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.empty-state {
  text-align: center;
  padding: var(--space-12) var(--space-4);

  .empty-icon {
    font-size: 64px;
    color: var(--color-border);
    margin-bottom: var(--space-4);
  }

  h3 {
    font-family: var(--font-heading);
    font-size: var(--font-xl);
    color: var(--color-primary);
    margin-bottom: var(--space-2);
  }

  p {
    color: var(--color-secondary);
    margin-bottom: var(--space-6);
  }
}

// Dark mode
:root[data-theme='dark'] {
  .dashboard-card {
    background: var(--color-dark-surface);
    border-color: rgba(255, 255, 255, 0.1);

    .card-info .card-title {
      color: var(--color-dark-text);
    }
  }

  .filters-bar {
    background: var(--color-dark-surface);
    border-color: rgba(255, 255, 255, 0.1);
  }
}
</style>

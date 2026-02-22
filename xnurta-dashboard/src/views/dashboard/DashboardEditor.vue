<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import CardEditorDialog from '@/components/dashboard/CardEditorDialog.vue'

const route = useRoute()
const router = useRouter()

// Dashboard ID (null for new dashboard)
const dashboardId = computed(() => route.params.id as string | undefined)
const isEditing = computed(() => !!dashboardId.value)

// Dashboard data
const dashboardName = ref('')
const dashboardDescription = ref('')
const selectedCards = ref<DashboardCard[]>([])

// Card Editor Dialog
const showCardEditor = ref(false)
const editingCard = ref<DashboardCard | null>(null)

// Card Library
const activeTab = ref('my')
const cardSearchQuery = ref('')

interface DashboardCard {
  id: string
  name: string
  description: string
  type: 'table' | 'single-metric' | 'line-chart' | 'pie-chart' | 'bar-chart'
  size: string
  dimension: string
  metrics: string[]
  creator: string
  createdAt: string
}

// Mock card library
const myCards = ref<DashboardCard[]>([
  {
    id: 'c1',
    name: '广告花费趋势',
    description: '按日展示花费变化',
    type: 'line-chart',
    size: '2x2',
    dimension: '广告活动-日',
    metrics: ['花费', 'ACOS'],
    creator: '主账号',
    createdAt: '2026-01-15'
  },
  {
    id: 'c2',
    name: 'TOP关键词表现',
    description: '出单最高的关键词',
    type: 'table',
    size: '3x2',
    dimension: '关键词-关键词',
    metrics: ['花费', '销售额', 'ACOS', '订单数'],
    creator: '主账号',
    createdAt: '2026-01-20'
  }
])

const teamCards = ref<DashboardCard[]>([
  {
    id: 't1',
    name: '店铺销售对比',
    description: '各店铺销售数据横向对比',
    type: 'bar-chart',
    size: '2x2',
    dimension: '商品-店铺',
    metrics: ['销售额', '订单数'],
    creator: '运营-张三',
    createdAt: '2026-01-22'
  }
])

const xnurtaCards = ref<DashboardCard[]>([
  {
    id: 'x1',
    name: '广告类型占比',
    description: 'SP/SB/SD花费占比',
    type: 'pie-chart',
    size: '2x2',
    dimension: '广告活动-广告活动类型',
    metrics: ['花费'],
    creator: 'Xnurta官方',
    createdAt: '2025-12-01'
  },
  {
    id: 'x2',
    name: 'ACOS目标追踪',
    description: '单指标ACOS展示',
    type: 'single-metric',
    size: '1x1',
    dimension: '广告活动',
    metrics: ['ACOS'],
    creator: 'Xnurta官方',
    createdAt: '2025-12-01'
  },
  {
    id: 'x3',
    name: '新客销售趋势',
    description: 'SB/SD新客数据',
    type: 'line-chart',
    size: '2x2',
    dimension: '广告活动-日',
    metrics: ['新客销售额', '新客订单数'],
    creator: 'Xnurta官方',
    createdAt: '2025-12-01'
  }
])

const currentLibrary = computed(() => {
  let cards: DashboardCard[] = []
  switch (activeTab.value) {
    case 'my':
      cards = myCards.value
      break
    case 'team':
      cards = teamCards.value
      break
    case 'xnurta':
      cards = xnurtaCards.value
      break
  }

  if (cardSearchQuery.value) {
    const query = cardSearchQuery.value.toLowerCase()
    cards = cards.filter(c => 
      c.name.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query)
    )
  }

  return cards
})

// Public Filters
const publicFilters = ref([
  { id: 'f1', name: '国家', enabled: true },
  { id: 'f2', name: '店铺', enabled: true },
  { id: 'f3', name: '广告活动类型', enabled: true },
  { id: 'f4', name: '广告活动状态', enabled: false }
])

const autoRelateFilters = ref(true)

// Actions
const addCardToDashboard = (card: DashboardCard) => {
  if (selectedCards.value.find(c => c.id === card.id)) {
    ElMessage.warning('该卡片已添加到看板')
    return
  }
  selectedCards.value.push({ ...card })
  ElMessage.success(`已添加卡片：${card.name}`)
}

const removeCardFromDashboard = (cardId: string) => {
  selectedCards.value = selectedCards.value.filter(c => c.id !== cardId)
}

const handleEditCard = (card: DashboardCard) => {
  editingCard.value = { ...card }
  showCardEditor.value = true
}

const handleCreateCard = () => {
  editingCard.value = null
  showCardEditor.value = true
}

const handleSaveCard = (card: DashboardCard) => {
  if (editingCard.value) {
    // Update existing card
    const index = myCards.value.findIndex(c => c.id === editingCard.value!.id)
    if (index > -1) {
      myCards.value[index] = card
    }
    // Also update in selected cards if present
    const selectedIndex = selectedCards.value.findIndex(c => c.id === editingCard.value!.id)
    if (selectedIndex > -1) {
      selectedCards.value[selectedIndex] = card
    }
  } else {
    // Create new card
    const newCard = {
      ...card,
      id: `c${Date.now()}`,
      creator: '主账号',
      createdAt: new Date().toISOString().split('T')[0]
    }
    myCards.value.unshift(newCard)
  }
  showCardEditor.value = false
  editingCard.value = null
}

const handleSaveDashboard = () => {
  if (!dashboardName.value.trim()) {
    ElMessage.warning('请输入看板名称')
    return
  }
  if (selectedCards.value.length === 0) {
    ElMessage.warning('请至少添加一个卡片')
    return
  }

  ElMessage.success(isEditing.value ? '看板已更新' : '看板创建成功')
  router.push('/dashboard/custom')
}

const handleCancel = () => {
  router.push('/dashboard/custom')
}

// Get card type icon
const getCardTypeIcon = (type: string) => {
  const icons: Record<string, string> = {
    'table': 'Grid',
    'single-metric': 'Odometer',
    'line-chart': 'TrendCharts',
    'pie-chart': 'PieChart',
    'bar-chart': 'Histogram'
  }
  return icons[type] || 'Document'
}

// Get card type label
const getCardTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    'table': '表格',
    'single-metric': '单指标',
    'line-chart': '折线图',
    'pie-chart': '饼图',
    'bar-chart': '柱状图'
  }
  return labels[type] || type
}

// Load dashboard data if editing
onMounted(() => {
  if (dashboardId.value) {
    // Mock: Load existing dashboard data
    dashboardName.value = '广告总览看板'
    dashboardDescription.value = 'SP/SB/SD广告数据汇总分析'
    selectedCards.value = [
      { ...xnurtaCards.value[0] },
      { ...xnurtaCards.value[1] },
      { ...myCards.value[0] }
    ]
  }
})
</script>

<template>
  <div class="dashboard-editor">
    <!-- Header -->
    <header class="editor-header">
      <div class="header-left">
        <el-button @click="handleCancel" :icon="ArrowLeft" />
        <h1 class="page-title">{{ isEditing ? '编辑看板' : '新建看板' }}</h1>
      </div>
      <div class="header-actions">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSaveDashboard">
          <el-icon><Check /></el-icon>
          保存看板
        </el-button>
      </div>
    </header>

    <div class="editor-content">
      <!-- Left Panel: Dashboard Canvas -->
      <div class="canvas-panel">
        <!-- Dashboard Info -->
        <div class="dashboard-info card">
          <h3 class="section-title">基础信息</h3>
          <el-form label-position="top">
            <el-form-item label="看板名称" required>
              <el-input
                v-model="dashboardName"
                placeholder="请输入看板名称"
                maxlength="50"
                show-word-limit
              />
            </el-form-item>
            <el-form-item label="描述（可选）">
              <el-input
                v-model="dashboardDescription"
                type="textarea"
                placeholder="简要描述看板用途"
                :rows="2"
                maxlength="200"
              />
            </el-form-item>
          </el-form>
        </div>

        <!-- Public Filters Config -->
        <div class="public-filters card">
          <div class="section-header">
            <h3 class="section-title">公共筛选条件</h3>
            <el-switch
              v-model="autoRelateFilters"
              active-text="自动关联"
              inactive-text="手动设置"
            />
          </div>
          <div class="filters-list">
            <div
              v-for="filter in publicFilters"
              :key="filter.id"
              class="filter-item"
            >
              <el-checkbox v-model="filter.enabled">
                {{ filter.name }}
              </el-checkbox>
            </div>
          </div>
        </div>

        <!-- Selected Cards (Dashboard Preview) -->
        <div class="dashboard-canvas card">
          <div class="section-header">
            <h3 class="section-title">看板卡片</h3>
            <span class="card-count">{{ selectedCards.length }} 个卡片</span>
          </div>
          
          <div class="cards-preview" v-if="selectedCards.length > 0">
            <div
              v-for="card in selectedCards"
              :key="card.id"
              class="preview-card"
              :class="`size-${card.size.replace('x', '-')}`"
            >
              <div class="preview-card-header">
                <el-icon><component :is="getCardTypeIcon(card.type)" /></el-icon>
                <span class="card-name">{{ card.name }}</span>
              </div>
              <div class="preview-card-meta">
                <el-tag size="small" type="info">{{ getCardTypeLabel(card.type) }}</el-tag>
                <el-tag size="small">{{ card.size }}</el-tag>
              </div>
              <div class="preview-card-actions">
                <el-button size="small" @click="handleEditCard(card)">
                  <el-icon><Edit /></el-icon>
                </el-button>
                <el-button size="small" type="danger" @click="removeCardFromDashboard(card.id)">
                  <el-icon><Delete /></el-icon>
                </el-button>
              </div>
            </div>
          </div>
          
          <div class="empty-canvas" v-else>
            <el-icon class="empty-icon"><Grid /></el-icon>
            <p>从右侧卡片库添加卡片</p>
          </div>
        </div>
      </div>

      <!-- Right Panel: Card Library -->
      <div class="library-panel">
        <div class="library-header">
          <h3 class="section-title">卡片库</h3>
          <el-button type="primary" size="small" @click="handleCreateCard">
            <el-icon><Plus /></el-icon>
            新建卡片
          </el-button>
        </div>

        <el-tabs v-model="activeTab" class="library-tabs">
          <el-tab-pane label="我的卡片" name="my" />
          <el-tab-pane label="团队卡片" name="team" />
          <el-tab-pane label="Xnurta卡片库" name="xnurta" />
        </el-tabs>

        <el-input
          v-model="cardSearchQuery"
          placeholder="搜索卡片..."
          prefix-icon="Search"
          clearable
          class="card-search"
        />

        <div class="card-library-list">
          <div
            v-for="card in currentLibrary"
            :key="card.id"
            class="library-card"
          >
            <div class="library-card-icon">
              <el-icon><component :is="getCardTypeIcon(card.type)" /></el-icon>
            </div>
            <div class="library-card-info">
              <h4 class="library-card-name">{{ card.name }}</h4>
              <p class="library-card-desc">{{ card.description }}</p>
              <div class="library-card-meta">
                <el-tag size="small" type="info">{{ getCardTypeLabel(card.type) }}</el-tag>
                <span class="creator">{{ card.creator }}</span>
              </div>
            </div>
            <div class="library-card-actions">
              <el-button
                size="small"
                type="primary"
                @click="addCardToDashboard(card)"
                :disabled="selectedCards.some(c => c.id === card.id)"
              >
                {{ selectedCards.some(c => c.id === card.id) ? '已添加' : '添加' }}
              </el-button>
            </div>
          </div>

          <div v-if="currentLibrary.length === 0" class="empty-library">
            <el-icon><Folder /></el-icon>
            <p>暂无卡片</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Card Editor Dialog -->
    <CardEditorDialog
      v-model:visible="showCardEditor"
      :card="editingCard"
      @save="handleSaveCard"
    />
  </div>
</template>

<style lang="scss" scoped>
.dashboard-editor {
  min-height: 100vh;
  background: #f5f5f4;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4) var(--space-6);
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;

  .header-left {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .page-title {
    font-family: var(--font-heading);
    font-size: var(--font-xl);
    font-weight: 600;
    color: var(--color-primary);
  }

  .header-actions {
    display: flex;
    gap: var(--space-3);
  }
}

.editor-content {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: var(--space-6);
  padding: var(--space-6);
  max-width: 1600px;
  margin: 0 auto;
}

.card {
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  padding: var(--space-5);
  margin-bottom: var(--space-5);
}

.section-title {
  font-family: var(--font-heading);
  font-size: var(--font-lg);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--space-4);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-4);

  .section-title {
    margin-bottom: 0;
  }

  .card-count {
    font-size: var(--font-sm);
    color: var(--color-secondary);
  }
}

.public-filters {
  .filters-list {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
  }

  .filter-item {
    min-width: 120px;
  }
}

.dashboard-canvas {
  min-height: 400px;
}

.cards-preview {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
}

.preview-card {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  color: white;
  position: relative;

  &.size-1-1 { grid-column: span 1; }
  &.size-1-2 { grid-column: span 2; }
  &.size-1-4 { grid-column: span 4; }
  &.size-2-2 { grid-column: span 2; grid-row: span 2; }
  &.size-2-4 { grid-column: span 4; grid-row: span 2; }
  &.size-3-2 { grid-column: span 2; grid-row: span 3; }
  &.size-3-4 { grid-column: span 4; grid-row: span 3; }

  .preview-card-header {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin-bottom: var(--space-2);

    .card-name {
      font-weight: 500;
      font-size: var(--font-sm);
    }
  }

  .preview-card-meta {
    display: flex;
    gap: var(--space-2);
    margin-bottom: var(--space-3);
  }

  .preview-card-actions {
    display: flex;
    gap: var(--space-2);
  }
}

.empty-canvas {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  color: var(--color-secondary);

  .empty-icon {
    font-size: 48px;
    margin-bottom: var(--space-3);
    opacity: 0.5;
  }
}

// Library Panel
.library-panel {
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  padding: var(--space-5);
  height: fit-content;
  position: sticky;
  top: 80px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;

  .library-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-4);
  }

  .library-tabs {
    margin-bottom: var(--space-4);
  }

  .card-search {
    margin-bottom: var(--space-4);
  }
}

.card-library-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.library-card {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--color-cta);
    background: rgba(202, 138, 4, 0.05);
  }

  .library-card-icon {
    width: 40px;
    height: 40px;
    background: var(--color-primary);
    color: white;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .library-card-info {
    flex: 1;
    min-width: 0;

    .library-card-name {
      font-weight: 500;
      color: var(--color-primary);
      margin-bottom: var(--space-1);
      font-size: var(--font-sm);
    }

    .library-card-desc {
      font-size: var(--font-xs);
      color: var(--color-secondary);
      margin-bottom: var(--space-2);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .library-card-meta {
      display: flex;
      align-items: center;
      gap: var(--space-2);

      .creator {
        font-size: var(--font-xs);
        color: var(--color-secondary);
      }
    }
  }

  .library-card-actions {
    display: flex;
    align-items: center;
  }
}

.empty-library {
  text-align: center;
  padding: var(--space-6);
  color: var(--color-secondary);

  .el-icon {
    font-size: 32px;
    margin-bottom: var(--space-2);
    opacity: 0.5;
  }
}

// Dark mode
:root[data-theme='dark'] {
  .dashboard-editor {
    background: var(--color-dark-bg);
  }

  .card,
  .library-panel {
    background: var(--color-dark-surface);
    border-color: rgba(255, 255, 255, 0.1);
  }

  .editor-header {
    background: var(--color-dark-surface);
    border-color: rgba(255, 255, 255, 0.1);

    .page-title {
      color: var(--color-dark-text);
    }
  }

  .section-title {
    color: var(--color-dark-text);
  }

  .library-card {
    border-color: rgba(255, 255, 255, 0.1);

    &:hover {
      background: rgba(202, 138, 4, 0.1);
    }

    .library-card-name {
      color: var(--color-dark-text);
    }
  }
}
</style>

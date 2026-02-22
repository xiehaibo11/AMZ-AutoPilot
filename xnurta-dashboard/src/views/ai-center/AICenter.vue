<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

interface ManagedGroup {
  id: string
  name: string
  status: 'active' | 'paused' | 'learning'
  goal: 'growth' | 'stable'
  targetAcos: number
  currentAcos: number
  personality: number
  campaigns: number
  spend: number
  sales: number
  lastUpdated: string
}

// Mock managed groups data
const managedGroups = ref<ManagedGroup[]>([
  {
    id: 'mg1',
    name: '主力产品托管组',
    status: 'active',
    goal: 'growth',
    targetAcos: 35,
    currentAcos: 32.5,
    personality: 4,
    campaigns: 12,
    spend: 4580,
    sales: 14100,
    lastUpdated: '2026-02-04 09:30'
  },
  {
    id: 'mg2',
    name: '利润款托管组',
    status: 'active',
    goal: 'stable',
    targetAcos: 25,
    currentAcos: 23.8,
    personality: 2,
    campaigns: 8,
    spend: 2100,
    sales: 8820,
    lastUpdated: '2026-02-04 08:45'
  },
  {
    id: 'mg3',
    name: '新品测试托管组',
    status: 'learning',
    goal: 'growth',
    targetAcos: 50,
    currentAcos: 58.2,
    personality: 5,
    campaigns: 5,
    spend: 890,
    sales: 1530,
    lastUpdated: '2026-02-04 10:15'
  },
  {
    id: 'mg4',
    name: '清仓产品托管组',
    status: 'paused',
    goal: 'stable',
    targetAcos: 40,
    currentAcos: 45.2,
    personality: 3,
    campaigns: 3,
    spend: 320,
    sales: 710,
    lastUpdated: '2026-02-03 16:00'
  }
])

// Filters
const searchQuery = ref('')
const statusFilter = ref('')
const goalFilter = ref('')

const filteredGroups = computed(() => {
  let result = managedGroups.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(g => g.name.toLowerCase().includes(query))
  }

  if (statusFilter.value) {
    result = result.filter(g => g.status === statusFilter.value)
  }

  if (goalFilter.value) {
    result = result.filter(g => g.goal === goalFilter.value)
  }

  return result
})

// Stats
const stats = computed(() => ({
  totalGroups: managedGroups.value.length,
  activeGroups: managedGroups.value.filter(g => g.status === 'active').length,
  totalCampaigns: managedGroups.value.reduce((sum, g) => sum + g.campaigns, 0),
  totalSpend: managedGroups.value.reduce((sum, g) => sum + g.spend, 0),
  totalSales: managedGroups.value.reduce((sum, g) => sum + g.sales, 0)
}))

// Actions
const handleCreateGroup = () => {
  router.push('/ai-center/managed-group')
}

const handleEditGroup = (id: string) => {
  router.push(`/ai-center/managed-group/${id}`)
}

const handlePauseGroup = async (group: ManagedGroup) => {
  try {
    await ElMessageBox.confirm(
      `确定要暂停托管组「${group.name}」吗？暂停后AI将停止优化。`,
      '暂停确认',
      { type: 'warning' }
    )
    group.status = 'paused'
    ElMessage.success('托管组已暂停')
  } catch {
    // User cancelled
  }
}

const handleResumeGroup = (group: ManagedGroup) => {
  group.status = 'active'
  ElMessage.success('托管组已恢复')
}

const handleDeleteGroup = async (group: ManagedGroup) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除托管组「${group.name}」吗？此操作不可恢复。`,
      '删除确认',
      { type: 'warning', confirmButtonText: '删除', confirmButtonClass: 'el-button--danger' }
    )
    managedGroups.value = managedGroups.value.filter(g => g.id !== group.id)
    ElMessage.success('托管组已删除')
  } catch {
    // User cancelled
  }
}

// Helpers
const getStatusTag = (status: string) => {
  const map: Record<string, { type: string; label: string }> = {
    active: { type: 'success', label: '运行中' },
    paused: { type: 'info', label: '已暂停' },
    learning: { type: 'warning', label: '学习中' }
  }
  return map[status] || { type: 'info', label: status }
}

const getGoalLabel = (goal: string) => {
  return goal === 'growth' ? '推动增长' : '保持稳定'
}

const getPersonalityLabel = (value: number) => {
  if (value >= 4) return '激进'
  if (value >= 3) return '中性'
  return '保守'
}

const getAcosStatus = (current: number, target: number) => {
  const diff = current - target
  if (diff <= 0) return { class: 'acos-good', icon: 'CircleCheck' }
  if (diff <= 10) return { class: 'acos-warning', icon: 'Warning' }
  return { class: 'acos-bad', icon: 'CircleClose' }
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0
  }).format(value)
}
</script>

<template>
  <div class="ai-center">
    <!-- Header -->
    <header class="page-header">
      <div class="header-left">
        <h1 class="page-title">AI 智能中心</h1>
        <p class="page-description">管理AI托管组，让AI助力广告优化</p>
      </div>
      <div class="header-actions">
        <el-button type="primary" @click="handleCreateGroup">
          <el-icon><Plus /></el-icon>
          新建托管组
        </el-button>
      </div>
    </header>

    <!-- Stats Overview -->
    <section class="stats-section">
      <div class="stat-card">
        <div class="stat-icon bg-primary">
          <el-icon><Folder /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.totalGroups }}</span>
          <span class="stat-label">托管组总数</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon bg-success">
          <el-icon><CircleCheck /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.activeGroups }}</span>
          <span class="stat-label">运行中</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon bg-info">
          <el-icon><Promotion /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.totalCampaigns }}</span>
          <span class="stat-label">托管广告活动</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon bg-warning">
          <el-icon><Money /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ formatCurrency(stats.totalSpend) }}</span>
          <span class="stat-label">托管花费</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon bg-gold">
          <el-icon><ShoppingCart /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ formatCurrency(stats.totalSales) }}</span>
          <span class="stat-label">托管销售额</span>
        </div>
      </div>
    </section>

    <!-- Filters -->
    <div class="filters-bar">
      <el-input
        v-model="searchQuery"
        placeholder="搜索托管组名称..."
        prefix-icon="Search"
        clearable
        class="search-input"
      />
      <el-select v-model="statusFilter" placeholder="状态" clearable class="filter-select">
        <el-option label="运行中" value="active" />
        <el-option label="学习中" value="learning" />
        <el-option label="已暂停" value="paused" />
      </el-select>
      <el-select v-model="goalFilter" placeholder="优化目标" clearable class="filter-select">
        <el-option label="推动增长" value="growth" />
        <el-option label="保持稳定" value="stable" />
      </el-select>
    </div>

    <!-- Managed Groups List -->
    <div class="groups-list">
      <div
        v-for="group in filteredGroups"
        :key="group.id"
        class="group-card"
        :class="{ 'is-paused': group.status === 'paused' }"
      >
        <!-- Status Badge -->
        <div class="group-status">
          <el-tag :type="getStatusTag(group.status).type" size="small">
            {{ getStatusTag(group.status).label }}
          </el-tag>
        </div>

        <!-- Header -->
        <div class="group-header">
          <h3 class="group-name" @click="handleEditGroup(group.id)">{{ group.name }}</h3>
          <div class="group-actions">
            <el-dropdown trigger="click">
              <el-button size="small" circle>
                <el-icon><MoreFilled /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="handleEditGroup(group.id)">
                    <el-icon><Edit /></el-icon>
                    编辑设置
                  </el-dropdown-item>
                  <el-dropdown-item
                    v-if="group.status !== 'paused'"
                    @click="handlePauseGroup(group)"
                  >
                    <el-icon><VideoPause /></el-icon>
                    暂停托管
                  </el-dropdown-item>
                  <el-dropdown-item
                    v-else
                    @click="handleResumeGroup(group)"
                  >
                    <el-icon><VideoPlay /></el-icon>
                    恢复托管
                  </el-dropdown-item>
                  <el-dropdown-item divided @click="handleDeleteGroup(group)">
                    <el-icon><Delete /></el-icon>
                    删除
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>

        <!-- Goal & Personality -->
        <div class="group-settings">
          <div class="setting-item">
            <span class="setting-label">优化目标</span>
            <el-tag :type="group.goal === 'growth' ? 'success' : 'info'" size="small">
              {{ getGoalLabel(group.goal) }}
            </el-tag>
          </div>
          <div class="setting-item">
            <span class="setting-label">AI人格</span>
            <div class="personality-indicator">
              <div class="personality-bar">
                <div 
                  class="personality-fill" 
                  :style="{ width: `${group.personality * 20}%` }"
                  :class="`level-${group.personality}`"
                />
              </div>
              <span class="personality-value">{{ group.personality }} · {{ getPersonalityLabel(group.personality) }}</span>
            </div>
          </div>
        </div>

        <!-- ACOS Progress -->
        <div class="acos-section">
          <div class="acos-header">
            <span class="acos-label">ACOS 表现</span>
            <div class="acos-values" :class="getAcosStatus(group.currentAcos, group.targetAcos).class">
              <el-icon><component :is="getAcosStatus(group.currentAcos, group.targetAcos).icon" /></el-icon>
              <span>{{ group.currentAcos.toFixed(1) }}%</span>
              <span class="acos-target">/ 目标 {{ group.targetAcos }}%</span>
            </div>
          </div>
          <el-progress 
            :percentage="Math.min((group.targetAcos / group.currentAcos) * 100, 100)"
            :stroke-width="8"
            :show-text="false"
            :color="group.currentAcos <= group.targetAcos ? '#D4AF37' : '#78716C'"
          />
        </div>

        <!-- Stats -->
        <div class="group-stats">
          <div class="stat-item">
            <span class="stat-value">{{ group.campaigns }}</span>
            <span class="stat-label">广告活动</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ formatCurrency(group.spend) }}</span>
            <span class="stat-label">花费</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ formatCurrency(group.sales) }}</span>
            <span class="stat-label">销售额</span>
          </div>
        </div>

        <!-- Footer -->
        <div class="group-footer">
          <span class="last-updated">
            <el-icon><Clock /></el-icon>
            最后更新：{{ group.lastUpdated }}
          </span>
          <el-button type="primary" size="small" @click="handleEditGroup(group.id)">
            查看详情
          </el-button>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredGroups.length === 0" class="empty-state">
        <el-icon class="empty-icon"><MagicStick /></el-icon>
        <h3>暂无托管组</h3>
        <p>创建您的第一个AI托管组，开始智能广告优化</p>
        <el-button type="primary" @click="handleCreateGroup">
          <el-icon><Plus /></el-icon>
          新建托管组
        </el-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ai-center {
  padding: var(--space-2);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-6);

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

.stats-section {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-6);

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stat-card {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);

  .stat-icon {
    width: 48px;
    height: 48px;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    color: white;

    &.bg-primary { background: var(--color-primary); }
    &.bg-success { background: #D4AF37; }
    &.bg-info { background: var(--color-secondary); }
    &.bg-warning { background: #CA8A04; }
    &.bg-gold { background: linear-gradient(135deg, #D4AF37 0%, #CA8A04 100%); }
  }

  .stat-info {
    display: flex;
    flex-direction: column;

    .stat-value {
      font-family: var(--font-heading);
      font-size: var(--font-xl);
      font-weight: 700;
      color: var(--color-primary);
    }

    .stat-label {
      font-size: var(--font-xs);
      color: var(--color-secondary);
    }
  }
}

.filters-bar {
  display: flex;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
  padding: var(--space-4);
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);

  .search-input {
    width: 300px;
  }

  .filter-select {
    width: 150px;
  }
}

.groups-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: var(--space-5);
}

.group-card {
  position: relative;
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  padding: var(--space-5);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);
  }

  &.is-paused {
    opacity: 0.7;
  }
}

.group-status {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
}

.group-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-4);
  padding-right: 80px;

  .group-name {
    font-family: var(--font-heading);
    font-size: var(--font-lg);
    font-weight: 600;
    color: var(--color-primary);
    cursor: pointer;
    transition: color 0.2s;

    &:hover {
      color: var(--color-cta);
    }
  }
}

.group-settings {
  display: flex;
  gap: var(--space-6);
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);

  .setting-item {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);

    .setting-label {
      font-size: var(--font-xs);
      color: var(--color-secondary);
    }
  }
}

.personality-indicator {
  display: flex;
  align-items: center;
  gap: var(--space-2);

  .personality-bar {
    width: 60px;
    height: 6px;
    background: var(--color-border);
    border-radius: var(--radius-full);
    overflow: hidden;

    .personality-fill {
      height: 100%;
      border-radius: var(--radius-full);
      transition: width 0.3s ease;

      &.level-1, &.level-2 { background: var(--color-secondary); }
      &.level-3 { background: var(--color-cta); }
      &.level-4, &.level-5 { background: var(--color-accent); }
    }
  }

  .personality-value {
    font-size: var(--font-sm);
    color: var(--color-primary);
    font-weight: 500;
  }
}

.acos-section {
  margin-bottom: var(--space-4);

  .acos-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-2);

    .acos-label {
      font-size: var(--font-sm);
      color: var(--color-secondary);
    }

    .acos-values {
      display: flex;
      align-items: center;
      gap: var(--space-1);
      font-weight: 600;

      &.acos-good { color: var(--color-cta); }
      &.acos-warning { color: #CA8A04; }
      &.acos-bad { color: var(--color-secondary); }

      .acos-target {
        font-weight: 400;
        color: var(--color-secondary);
      }
    }
  }
}

.group-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
  margin-bottom: var(--space-4);
  padding: var(--space-3);
  background: rgba(28, 25, 23, 0.03);
  border-radius: var(--radius-md);

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    .stat-value {
      font-family: var(--font-heading);
      font-weight: 600;
      color: var(--color-primary);
    }

    .stat-label {
      font-size: var(--font-xs);
      color: var(--color-secondary);
    }
  }
}

.group-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .last-updated {
    display: flex;
    align-items: center;
    gap: var(--space-1);
    font-size: var(--font-xs);
    color: var(--color-secondary);
  }
}

.empty-state {
  grid-column: 1 / -1;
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
  .stat-card,
  .group-card,
  .filters-bar {
    background: var(--color-dark-surface);
    border-color: rgba(255, 255, 255, 0.1);
  }

  .stat-card .stat-info .stat-value,
  .group-header .group-name {
    color: var(--color-dark-text);
  }

  .group-stats {
    background: rgba(255, 255, 255, 0.05);
  }
}
</style>

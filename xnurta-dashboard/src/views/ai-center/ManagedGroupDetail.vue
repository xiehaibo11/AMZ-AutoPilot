<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()

const groupId = computed(() => route.params.id as string | undefined)
const isEditing = computed(() => !!groupId.value)

// Active tab
const activeTab = ref('basic')

// Group data
const groupName = ref('')
const groupDescription = ref('')

// Basic settings
const optimizationGoal = ref('growth')
const targetAcos = ref(35)

// AI Personality (1-5)
const personality = ref(3)

// Action Spaces
interface ActionSpace {
  id: string
  category: string
  name: string
  description: string
  enabled: boolean
  mode: 'ai' | 'rule'
  supportedTypes: string[]
}

const actionSpaces = ref<ActionSpace[]>([
  // Structure Optimization
  {
    id: 'pause-product',
    category: '结构优化',
    name: '暂停商品',
    description: '暂停表现不佳商品，或在商品库存不足时暂停投放',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP']
  },
  {
    id: 'pause-campaign',
    category: '结构优化',
    name: '暂停广告活动或广告组',
    description: '暂停表现不佳的广告活动、广告组',
    enabled: false,
    mode: 'ai',
    supportedTypes: ['SP']
  },
  // Budget Optimization
  {
    id: 'time-budget',
    category: '预算优化',
    name: '分时预算',
    description: '将广告活动的花费控制在转化率较高的时间段',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP', 'SB']
  },
  {
    id: 'performance-budget',
    category: '预算优化',
    name: '按表现调预算',
    description: '数据良好且预测当日预算不足时，提高广告活动预算',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP', 'SB']
  },
  {
    id: 'budget-reallocation',
    category: '预算优化',
    name: '预算重新分配',
    description: '在广告活动间重新分配预算，优化整体表现',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP', 'SB', 'SD']
  },
  // Targeting Optimization
  {
    id: 'negative-targeting',
    category: '定向优化',
    name: '添加否定定向',
    description: '对花费不出单的搜索词进行否定投放',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP', 'SB']
  },
  {
    id: 'harvest-targeting',
    category: '定向优化',
    name: '定向收割',
    description: '将有潜力的出单词添加到投放',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP', 'SB', 'SD']
  },
  {
    id: 'pause-targeting',
    category: '定向优化',
    name: '定向暂停',
    description: '将表现不佳的定向暂停投放',
    enabled: false,
    mode: 'ai',
    supportedTypes: ['SP']
  },
  // Bidding Optimization
  {
    id: 'placement-bidding',
    category: '竞价优化',
    name: '广告位调价',
    description: '根据不同位置的表现差异调整各位置百分比',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP']
  },
  {
    id: 'time-bidding',
    category: '竞价优化',
    name: '分时调价',
    description: '根据不同时段的表现在不同时段调整竞价',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP', 'SB']
  },
  {
    id: 'performance-bidding',
    category: '竞价优化',
    name: '按表现调价',
    description: '根据生意目标和目标ACOS调整定向的基础竞价',
    enabled: true,
    mode: 'ai',
    supportedTypes: ['SP', 'SB']
  }
])

// Bidding range settings
const biddingRangeMin = ref(0.5)
const biddingRangeMax = ref(5.0)

// Grouped action spaces
const groupedActionSpaces = computed(() => {
  const groups: Record<string, ActionSpace[]> = {}
  actionSpaces.value.forEach(space => {
    if (!groups[space.category]) {
      groups[space.category] = []
    }
    groups[space.category].push(space)
  })
  return groups
})

// Schedules
interface Schedule {
  id: string
  name: string
  type: 'date-range' | 'weekday'
  dateRange?: [string, string]
  weekdays?: number[]
  targetAcos: number
  personality: number
  isActive: boolean
}

const schedules = ref<Schedule[]>([])
const showScheduleDialog = ref(false)
const editingSchedule = ref<Schedule | null>(null)

// Associated campaigns
const campaigns = ref([
  { id: 'c1', name: 'SP-主力产品-Auto', type: 'SP', status: 'enabled', spend: 1200, acos: 28.5 },
  { id: 'c2', name: 'SP-主力产品-Manual', type: 'SP', status: 'enabled', spend: 2100, acos: 32.1 },
  { id: 'c3', name: 'SB-品牌推广', type: 'SB', status: 'enabled', spend: 850, acos: 35.8 },
  { id: 'c4', name: 'SD-再营销', type: 'SD', status: 'enabled', spend: 430, acos: 42.3 }
])

// Actions
const handleSave = () => {
  if (!groupName.value.trim()) {
    ElMessage.warning('请输入托管组名称')
    return
  }

  ElMessage.success(isEditing.value ? '托管组设置已更新' : '托管组创建成功')
  router.push('/ai-center')
}

const handleCancel = () => {
  router.push('/ai-center')
}

const handleSaveAsTemplate = () => {
  ElMessage.success('已保存为模板')
}

const handleAddSchedule = () => {
  editingSchedule.value = null
  showScheduleDialog.value = true
}

const handleEditSchedule = (schedule: Schedule) => {
  editingSchedule.value = { ...schedule }
  showScheduleDialog.value = true
}

const handleDeleteSchedule = (scheduleId: string) => {
  schedules.value = schedules.value.filter(s => s.id !== scheduleId)
  ElMessage.success('排期已删除')
}

const toggleActionSpace = (space: ActionSpace) => {
  space.enabled = !space.enabled
}

const toggleActionSpaceMode = (space: ActionSpace) => {
  space.mode = space.mode === 'ai' ? 'rule' : 'ai'
}

// Load data on mount
onMounted(() => {
  if (groupId.value) {
    // Mock: Load existing group data
    groupName.value = '主力产品托管组'
    groupDescription.value = '主要产品线的广告AI托管'
    optimizationGoal.value = 'growth'
    targetAcos.value = 35
    personality.value = 4
  }
})

// Personality labels
const personalityLabels = ['', '非常保守', '保守', '中性', '激进', '非常激进']
const personalityColors = ['', '#78716C', '#A8A29E', '#CA8A04', '#D4AF37', '#F59E0B']
</script>

<template>
  <div class="managed-group-detail">
    <!-- Header -->
    <header class="page-header">
      <div class="header-left">
        <el-button @click="handleCancel">
          <el-icon><ArrowLeft /></el-icon>
        </el-button>
        <div class="header-title">
          <h1 class="page-title">{{ isEditing ? '编辑托管组' : '新建托管组' }}</h1>
          <p class="page-description">配置AI优化目标和行动空间</p>
        </div>
      </div>
      <div class="header-actions">
        <el-button @click="handleSaveAsTemplate" v-if="isEditing">
          <el-icon><Document /></el-icon>
          保存为模板
        </el-button>
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSave">
          <el-icon><Check /></el-icon>
          {{ isEditing ? '保存设置' : '创建托管组' }}
        </el-button>
      </div>
    </header>

    <!-- Tabs -->
    <el-tabs v-model="activeTab" class="detail-tabs">
      <el-tab-pane label="基础设置" name="basic" />
      <el-tab-pane label="AI人格" name="personality" />
      <el-tab-pane label="行动空间" name="actions" />
      <el-tab-pane label="策略排期" name="schedules" />
      <el-tab-pane label="关联广告活动" name="campaigns" v-if="isEditing" />
    </el-tabs>

    <div class="tab-content">
      <!-- Basic Settings -->
      <div v-show="activeTab === 'basic'" class="settings-panel">
        <div class="panel-section">
          <h3 class="section-title">托管组信息</h3>
          <el-form label-position="top">
            <el-form-item label="托管组名称" required>
              <el-input
                v-model="groupName"
                placeholder="请输入托管组名称"
                maxlength="100"
                show-word-limit
              />
            </el-form-item>
            <el-form-item label="描述（可选）">
              <el-input
                v-model="groupDescription"
                type="textarea"
                placeholder="简要描述托管组用途"
                :rows="2"
              />
            </el-form-item>
          </el-form>
        </div>

        <div class="panel-section">
          <h3 class="section-title">优化目标</h3>
          <div class="goal-selector">
            <div
              class="goal-option"
              :class="{ active: optimizationGoal === 'growth' }"
              @click="optimizationGoal = 'growth'"
            >
              <div class="goal-icon">
                <el-icon><TrendCharts /></el-icon>
              </div>
              <div class="goal-info">
                <h4>推动增长</h4>
                <p>在控制ACOS的前提下，积极探索增长机会，扩大销售额</p>
              </div>
            </div>
            <div
              class="goal-option"
              :class="{ active: optimizationGoal === 'stable' }"
              @click="optimizationGoal = 'stable'"
            >
              <div class="goal-icon">
                <el-icon><Coin /></el-icon>
              </div>
              <div class="goal-info">
                <h4>保持稳定</h4>
                <p>优先控制成本，保持ACOS稳定，减少不确定花费</p>
              </div>
            </div>
          </div>
        </div>

        <div class="panel-section">
          <h3 class="section-title">目标 ACOS</h3>
          <div class="acos-input">
            <el-slider
              v-model="targetAcos"
              :min="5"
              :max="100"
              :step="1"
              :marks="{ 15: '15%', 30: '30%', 50: '50%', 75: '75%' }"
              show-input
            />
          </div>
          <p class="setting-hint">
            建议：新品可设置较高目标(50%+)，成熟产品可设置接近历史ACOS
          </p>
        </div>
      </div>

      <!-- AI Personality -->
      <div v-show="activeTab === 'personality'" class="settings-panel">
        <div class="panel-section">
          <h3 class="section-title">AI人格设置</h3>
          <p class="section-description">
            AI人格控制优化执行的风格，激进风格会更快达成目标但风险更高，保守风格更谨慎但需要更多时间
          </p>

          <div class="personality-selector">
            <div class="personality-scale">
              <div
                v-for="level in 5"
                :key="level"
                class="personality-level"
                :class="{ active: personality === level }"
                @click="personality = level"
              >
                <div class="level-dot" :style="{ background: personalityColors[level] }"></div>
                <span class="level-value">{{ level }}</span>
                <span class="level-label">{{ personalityLabels[level] }}</span>
              </div>
            </div>
          </div>

          <div class="personality-description">
            <h4>当前人格：{{ personalityLabels[personality] }}（{{ personality }}）</h4>
            <div class="personality-effects">
              <div class="effect-item">
                <span class="effect-label">预算优化</span>
                <span class="effect-value">
                  {{ personality >= 4 ? '更多预算用于探索，更频繁增加预算' : 
                     personality >= 3 ? '按默认策略分配' : '保守分配，提高使用效率' }}
                </span>
              </div>
              <div class="effect-item">
                <span class="effect-label">竞价优化</span>
                <span class="effect-value">
                  {{ personality >= 4 ? '大步幅、快频率调整，探索更广范围' : 
                     personality >= 3 ? '默认幅度与频率，平衡效率和风险' : '小步幅、慢频率，在较小范围内探索' }}
                </span>
              </div>
              <div class="effect-item">
                <span class="effect-label">定向优化</span>
                <span class="effect-value">
                  {{ personality >= 4 ? '更容易加词，更难否词/暂停' : 
                     personality >= 3 ? '按默认要求进行定向优化' : '更容易否词/暂停，更难加词' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Spaces -->
      <div v-show="activeTab === 'actions'" class="settings-panel">
        <div class="panel-header">
          <h3 class="section-title">行动空间配置</h3>
          <div class="view-toggle">
            <el-radio-group v-model="activeTab" size="small">
              <el-radio-button value="actions">概览模式</el-radio-button>
            </el-radio-group>
          </div>
        </div>

        <div
          v-for="(spaces, category) in groupedActionSpaces"
          :key="category"
          class="action-category"
        >
          <h4 class="category-title">{{ category }}</h4>
          <div class="action-list">
            <div
              v-for="space in spaces"
              :key="space.id"
              class="action-item"
              :class="{ disabled: !space.enabled }"
            >
              <div class="action-main">
                <el-switch
                  :model-value="space.enabled"
                  @change="toggleActionSpace(space)"
                />
                <div class="action-info">
                  <div class="action-header">
                    <span class="action-name">{{ space.name }}</span>
                    <div class="action-tags">
                      <el-tag
                        v-for="type in space.supportedTypes"
                        :key="type"
                        size="small"
                        type="info"
                      >
                        {{ type }}
                      </el-tag>
                    </div>
                  </div>
                  <p class="action-desc">{{ space.description }}</p>
                </div>
              </div>
              <div class="action-mode" v-if="space.enabled">
                <el-tag
                  :type="space.mode === 'ai' ? 'warning' : 'info'"
                  class="mode-tag"
                  @click="toggleActionSpaceMode(space)"
                >
                  {{ space.mode === 'ai' ? 'AI 优化' : '规则优化' }}
                </el-tag>
                <el-button size="small" circle>
                  <el-icon><Setting /></el-icon>
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <!-- Bidding Range -->
        <div class="panel-section">
          <h4 class="category-title">竞价区间设置</h4>
          <div class="bidding-range">
            <el-form-item label="最低竞价">
              <el-input-number
                v-model="biddingRangeMin"
                :min="0.01"
                :max="biddingRangeMax"
                :precision="2"
                :step="0.1"
              />
            </el-form-item>
            <span class="range-separator">~</span>
            <el-form-item label="最高竞价">
              <el-input-number
                v-model="biddingRangeMax"
                :min="biddingRangeMin"
                :max="100"
                :precision="2"
                :step="0.1"
              />
            </el-form-item>
          </div>
          <p class="setting-hint">
            设置竞价区间后，AI和规则优化后的竞价将被限制在此范围内
          </p>
        </div>
      </div>

      <!-- Schedules -->
      <div v-show="activeTab === 'schedules'" class="settings-panel">
        <div class="panel-header">
          <h3 class="section-title">策略排期</h3>
          <el-button type="primary" size="small" @click="handleAddSchedule">
            <el-icon><Plus /></el-icon>
            添加排期
          </el-button>
        </div>

        <div class="schedule-info">
          <el-alert type="info" :closable="false">
            通过排期功能，您可以为不同时间段设置不同的优化策略。例如：大促期间使用更激进的策略，周末使用特殊的预算分配。
          </el-alert>
        </div>

        <div v-if="schedules.length === 0" class="empty-schedules">
          <el-icon><Calendar /></el-icon>
          <p>暂无排期，点击"添加排期"创建策略排期</p>
        </div>

        <div v-else class="schedules-list">
          <div
            v-for="schedule in schedules"
            :key="schedule.id"
            class="schedule-card"
            :class="{ active: schedule.isActive }"
          >
            <div class="schedule-header">
              <span class="schedule-name">{{ schedule.name }}</span>
              <el-tag v-if="schedule.isActive" type="success" size="small">生效中</el-tag>
            </div>
            <div class="schedule-info">
              <span v-if="schedule.type === 'date-range'">
                {{ schedule.dateRange?.[0] }} ~ {{ schedule.dateRange?.[1] }}
              </span>
              <span v-else>
                每周: {{ schedule.weekdays?.map(d => ['日', '一', '二', '三', '四', '五', '六'][d]).join(', ') }}
              </span>
            </div>
            <div class="schedule-settings">
              <span>目标ACOS: {{ schedule.targetAcos }}%</span>
              <span>人格: {{ schedule.personality }}</span>
            </div>
            <div class="schedule-actions">
              <el-button size="small" @click="handleEditSchedule(schedule)">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDeleteSchedule(schedule.id)">删除</el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- Associated Campaigns -->
      <div v-show="activeTab === 'campaigns'" class="settings-panel">
        <div class="panel-header">
          <h3 class="section-title">关联广告活动</h3>
          <el-button type="primary" size="small">
            <el-icon><Plus /></el-icon>
            添加广告活动
          </el-button>
        </div>

        <el-table :data="campaigns" stripe>
          <el-table-column prop="name" label="广告活动名称" min-width="200" />
          <el-table-column prop="type" label="类型" width="80">
            <template #default="{ row }">
              <el-tag size="small" type="info">{{ row.type }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag size="small" :type="row.status === 'enabled' ? 'success' : 'info'">
                {{ row.status === 'enabled' ? '已启用' : '已暂停' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="spend" label="花费" width="120">
            <template #default="{ row }">
              ${{ row.spend.toLocaleString() }}
            </template>
          </el-table-column>
          <el-table-column prop="acos" label="ACOS" width="100">
            <template #default="{ row }">
              {{ row.acos.toFixed(1) }}%
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" fixed="right">
            <template #default>
              <el-button size="small" type="danger" text>移除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.managed-group-detail {
  background: #f5f5f4;
  min-height: 100vh;
}

.page-header {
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

  .header-title {
    .page-title {
      font-family: var(--font-heading);
      font-size: var(--font-xl);
      font-weight: 600;
      color: var(--color-primary);
    }

    .page-description {
      font-size: var(--font-sm);
      color: var(--color-secondary);
    }
  }

  .header-actions {
    display: flex;
    gap: var(--space-3);
  }
}

.detail-tabs {
  padding: 0 var(--space-6);
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);

  :deep(.el-tabs__header) {
    margin: 0;
  }
}

.tab-content {
  padding: var(--space-6);
  max-width: 1000px;
  margin: 0 auto;
}

.settings-panel {
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  padding: var(--space-6);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-5);
}

.panel-section {
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }
}

.section-title {
  font-family: var(--font-heading);
  font-size: var(--font-lg);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--space-4);
}

.section-description {
  color: var(--color-secondary);
  margin-bottom: var(--space-4);
  line-height: 1.6;
}

.goal-selector {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

.goal-option {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-4);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--color-cta);
  }

  &.active {
    border-color: var(--color-cta);
    background: rgba(202, 138, 4, 0.05);

    .goal-icon {
      background: var(--color-cta);
      color: white;
    }
  }

  .goal-icon {
    width: 48px;
    height: 48px;
    background: var(--color-border);
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;
    transition: all 0.2s ease;
  }

  .goal-info {
    h4 {
      font-weight: 600;
      color: var(--color-primary);
      margin-bottom: var(--space-1);
    }

    p {
      font-size: var(--font-sm);
      color: var(--color-secondary);
      line-height: 1.5;
    }
  }
}

.acos-input {
  padding: var(--space-2) var(--space-4);
}

.setting-hint {
  font-size: var(--font-sm);
  color: var(--color-secondary);
  margin-top: var(--space-3);
}

// Personality
.personality-selector {
  margin-bottom: var(--space-6);
}

.personality-scale {
  display: flex;
  justify-content: space-between;
  padding: var(--space-4);
  background: rgba(28, 25, 23, 0.03);
  border-radius: var(--radius-lg);
}

.personality-level {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 100px;

  &:hover {
    background: rgba(202, 138, 4, 0.1);
  }

  &.active {
    background: var(--color-cta);

    .level-value, .level-label {
      color: white;
    }

    .level-dot {
      box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.5);
    }
  }

  .level-dot {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    transition: all 0.2s ease;
  }

  .level-value {
    font-family: var(--font-heading);
    font-size: var(--font-xl);
    font-weight: 700;
    color: var(--color-primary);
  }

  .level-label {
    font-size: var(--font-sm);
    color: var(--color-secondary);
  }
}

.personality-description {
  background: rgba(202, 138, 4, 0.05);
  border: 1px solid var(--color-cta);
  border-radius: var(--radius-lg);
  padding: var(--space-4);

  h4 {
    color: var(--color-cta);
    margin-bottom: var(--space-3);
  }
}

.personality-effects {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.effect-item {
  display: flex;
  gap: var(--space-3);

  .effect-label {
    font-weight: 500;
    color: var(--color-primary);
    min-width: 80px;
  }

  .effect-value {
    color: var(--color-secondary);
  }
}

// Action Spaces
.action-category {
  margin-bottom: var(--space-6);
}

.category-title {
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--space-3);
  padding-bottom: var(--space-2);
  border-bottom: 2px solid var(--color-cta);
  display: inline-block;
}

.action-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.action-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4);
  background: rgba(28, 25, 23, 0.02);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--color-cta);
  }

  &.disabled {
    opacity: 0.6;
  }

  .action-main {
    display: flex;
    align-items: flex-start;
    gap: var(--space-3);
  }

  .action-info {
    .action-header {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      margin-bottom: var(--space-1);

      .action-name {
        font-weight: 500;
        color: var(--color-primary);
      }

      .action-tags {
        display: flex;
        gap: var(--space-1);
      }
    }

    .action-desc {
      font-size: var(--font-sm);
      color: var(--color-secondary);
    }
  }

  .action-mode {
    display: flex;
    align-items: center;
    gap: var(--space-2);

    .mode-tag {
      cursor: pointer;
    }
  }
}

.bidding-range {
  display: flex;
  align-items: flex-end;
  gap: var(--space-3);

  .range-separator {
    padding-bottom: var(--space-2);
    color: var(--color-secondary);
  }
}

// Schedules
.schedule-info {
  margin-bottom: var(--space-5);
}

.empty-schedules {
  text-align: center;
  padding: var(--space-8);
  color: var(--color-secondary);

  .el-icon {
    font-size: 48px;
    margin-bottom: var(--space-3);
    opacity: 0.5;
  }
}

.schedules-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.schedule-card {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  &.active {
    border-color: var(--color-cta);
    background: rgba(202, 138, 4, 0.05);
  }

  .schedule-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-2);

    .schedule-name {
      font-weight: 600;
      color: var(--color-primary);
    }
  }

  .schedule-info,
  .schedule-settings {
    font-size: var(--font-sm);
    color: var(--color-secondary);
    margin-bottom: var(--space-2);
  }

  .schedule-settings {
    display: flex;
    gap: var(--space-4);
  }

  .schedule-actions {
    display: flex;
    gap: var(--space-2);
    margin-top: var(--space-3);
  }
}

// Dark mode
:root[data-theme='dark'] {
  .managed-group-detail {
    background: var(--color-dark-bg);
  }

  .page-header,
  .detail-tabs,
  .settings-panel {
    background: var(--color-dark-surface);
    border-color: rgba(255, 255, 255, 0.1);
  }

  .section-title,
  .goal-option .goal-info h4,
  .action-item .action-info .action-header .action-name {
    color: var(--color-dark-text);
  }

  .personality-scale,
  .action-item {
    background: rgba(255, 255, 255, 0.05);
  }
}
</style>

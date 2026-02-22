<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'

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

const props = defineProps<{
  visible: boolean
  card: DashboardCard | null
}>()

const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void
  (e: 'save', card: DashboardCard): void
}>()

const dialogVisible = computed({
  get: () => props.visible,
  set: (val) => emit('update:visible', val)
})

const isEditing = computed(() => !!props.card)

// Form data
const cardName = ref('')
const cardDescription = ref('')
const cardType = ref<DashboardCard['type']>('table')
const cardSize = ref('2x2')
const baseDimension = ref('广告活动')
const aggregateDimension = ref('广告活动类型')
const selectedMetrics = ref<string[]>([])
const enableIndependentTime = ref(false)
const defaultTimeRange = ref('last-7-days')

// Card type options
const cardTypeOptions = [
  { value: 'table', label: '表格', icon: 'Grid' },
  { value: 'single-metric', label: '单指标卡片', icon: 'Odometer' },
  { value: 'line-chart', label: '时间趋势折线图', icon: 'TrendCharts' },
  { value: 'pie-chart', label: '饼图', icon: 'PieChart' },
  { value: 'bar-chart', label: '柱状图', icon: 'Histogram' }
]

// Size options based on card type
const sizeOptions = computed(() => {
  if (cardType.value === 'single-metric') {
    return [
      { value: '1x1', label: '1×1' },
      { value: '1x2', label: '1×2' },
      { value: '1x4', label: '1×4' }
    ]
  }
  return [
    { value: '2x2', label: '2×2' },
    { value: '2x4', label: '2×4' },
    { value: '3x2', label: '3×2' },
    { value: '3x4', label: '3×4' }
  ]
})

// Base dimension options
const baseDimensionOptions = [
  { value: '广告活动', label: '广告活动' },
  { value: '广告组', label: '广告组' },
  { value: '关键词', label: '关键词' },
  { value: '搜索词', label: '搜索词' },
  { value: '推广商品', label: '推广商品' },
  { value: '商品', label: '商品' }
]

// Aggregate dimension options (based on base dimension)
const aggregateDimensionOptions = computed(() => {
  const options: Record<string, { value: string; label: string }[]> = {
    '广告活动': [
      { value: '广告活动', label: '广告活动' },
      { value: '广告活动类型', label: '广告活动类型' },
      { value: '店铺', label: '店铺' },
      { value: '国家', label: '国家' },
      { value: '日', label: '日' },
      { value: '周', label: '周' },
      { value: '月', label: '月' }
    ],
    '关键词': [
      { value: '关键词', label: '关键词' },
      { value: '定向匹配类型', label: '定向匹配类型' },
      { value: '日', label: '日' }
    ],
    '搜索词': [
      { value: '搜索关键词', label: '搜索关键词' },
      { value: '日', label: '日' }
    ],
    '商品': [
      { value: '商品', label: '商品' },
      { value: '店铺', label: '店铺' },
      { value: '日', label: '日' }
    ]
  }
  return options[baseDimension.value] || options['广告活动']
})

// Available metrics
const availableMetrics = [
  { value: 'spend', label: '花费' },
  { value: 'sales', label: '广告销售额' },
  { value: 'orders', label: '广告订单数' },
  { value: 'acos', label: 'ACOS' },
  { value: 'roas', label: 'ROAS' },
  { value: 'impressions', label: '曝光量' },
  { value: 'clicks', label: '点击量' },
  { value: 'ctr', label: 'CTR' },
  { value: 'cpc', label: 'CPC' },
  { value: 'cvr', label: '转化率' },
  { value: 'new-to-brand-sales', label: '新客销售额' },
  { value: 'new-to-brand-orders', label: '新客订单数' },
  { value: 'total-sales', label: '总销售额' },
  { value: 'total-orders', label: '总订单数' },
  { value: 'tacos', label: 'TACOS' }
]

// Time range options
const timeRangeOptions = [
  { value: 'this-week', label: '本周' },
  { value: 'last-week', label: '上周' },
  { value: 'this-month', label: '本月' },
  { value: 'last-month', label: '上月' },
  { value: 'last-7-days', label: '近7天' },
  { value: 'last-14-days', label: '近14天' },
  { value: 'last-30-days', label: '近30天' }
]

// Reset form when dialog opens/card changes
watch(() => props.visible, (visible) => {
  if (visible) {
    if (props.card) {
      cardName.value = props.card.name
      cardDescription.value = props.card.description
      cardType.value = props.card.type
      cardSize.value = props.card.size
      const [base, aggregate] = props.card.dimension.split('-')
      baseDimension.value = base || '广告活动'
      aggregateDimension.value = aggregate || '广告活动类型'
      selectedMetrics.value = props.card.metrics
    } else {
      resetForm()
    }
  }
})

const resetForm = () => {
  cardName.value = ''
  cardDescription.value = ''
  cardType.value = 'table'
  cardSize.value = '2x2'
  baseDimension.value = '广告活动'
  aggregateDimension.value = '广告活动类型'
  selectedMetrics.value = []
  enableIndependentTime.value = false
  defaultTimeRange.value = 'last-7-days'
}

const handleSave = () => {
  if (!cardName.value.trim()) {
    ElMessage.warning('请输入卡片名称')
    return
  }
  if (selectedMetrics.value.length === 0) {
    ElMessage.warning('请至少选择一个指标')
    return
  }

  const card: DashboardCard = {
    id: props.card?.id || '',
    name: cardName.value,
    description: cardDescription.value,
    type: cardType.value,
    size: cardSize.value,
    dimension: `${baseDimension.value}-${aggregateDimension.value}`,
    metrics: selectedMetrics.value,
    creator: props.card?.creator || '',
    createdAt: props.card?.createdAt || ''
  }

  emit('save', card)
}

const handleCancel = () => {
  dialogVisible.value = false
}

const addAllMetrics = () => {
  selectedMetrics.value = availableMetrics.map(m => m.label)
}

const removeMetric = (metric: string) => {
  selectedMetrics.value = selectedMetrics.value.filter(m => m !== metric)
}
</script>

<template>
  <el-dialog
    v-model="dialogVisible"
    :title="isEditing ? '编辑卡片' : '新建卡片'"
    width="900px"
    :close-on-click-modal="false"
    class="card-editor-dialog"
  >
    <div class="editor-layout">
      <!-- Preview Panel -->
      <div class="preview-panel">
        <h4 class="preview-title">预览</h4>
        <div class="card-preview" :class="`type-${cardType}`">
          <div class="preview-header">
            <span class="preview-name">{{ cardName || '卡片名称' }}</span>
            <el-tag size="small">{{ cardSize }}</el-tag>
          </div>
          <div class="preview-content">
            <el-icon class="preview-icon"><component :is="cardTypeOptions.find(t => t.value === cardType)?.icon || 'Document'" /></el-icon>
            <span>{{ cardTypeOptions.find(t => t.value === cardType)?.label }}</span>
          </div>
          <div class="preview-metrics">
            <el-tag
              v-for="metric in selectedMetrics.slice(0, 4)"
              :key="metric"
              size="small"
              type="info"
            >
              {{ metric }}
            </el-tag>
            <el-tag v-if="selectedMetrics.length > 4" size="small" type="info">
              +{{ selectedMetrics.length - 4 }}
            </el-tag>
          </div>
        </div>
      </div>

      <!-- Config Panel -->
      <div class="config-panel">
        <el-form label-position="top" class="card-form">
          <!-- Basic Info -->
          <div class="form-section">
            <h4 class="form-section-title">基础信息</h4>
            <el-form-item label="卡片名称" required>
              <el-input
                v-model="cardName"
                placeholder="请输入卡片名称"
                maxlength="50"
                show-word-limit
              />
            </el-form-item>
            <el-form-item label="描述（可选）">
              <el-input
                v-model="cardDescription"
                type="textarea"
                placeholder="简要描述卡片用途"
                :rows="2"
                maxlength="100"
              />
            </el-form-item>
          </div>

          <!-- Chart Type -->
          <div class="form-section">
            <h4 class="form-section-title">图表类型</h4>
            <div class="type-selector">
              <div
                v-for="type in cardTypeOptions"
                :key="type.value"
                class="type-option"
                :class="{ active: cardType === type.value }"
                @click="cardType = type.value as DashboardCard['type']"
              >
                <el-icon><component :is="type.icon" /></el-icon>
                <span>{{ type.label }}</span>
              </div>
            </div>
          </div>

          <!-- Size -->
          <div class="form-section">
            <h4 class="form-section-title">尺寸</h4>
            <el-radio-group v-model="cardSize">
              <el-radio-button
                v-for="size in sizeOptions"
                :key="size.value"
                :value="size.value"
              >
                {{ size.label }}
              </el-radio-button>
            </el-radio-group>
          </div>

          <!-- Dimension -->
          <div class="form-section">
            <h4 class="form-section-title">维度</h4>
            <div class="dimension-selects">
              <el-form-item label="基础维度">
                <el-select v-model="baseDimension" placeholder="选择基础维度">
                  <el-option
                    v-for="dim in baseDimensionOptions"
                    :key="dim.value"
                    :label="dim.label"
                    :value="dim.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="聚合维度">
                <el-select v-model="aggregateDimension" placeholder="选择聚合维度">
                  <el-option
                    v-for="dim in aggregateDimensionOptions"
                    :key="dim.value"
                    :label="dim.label"
                    :value="dim.value"
                  />
                </el-select>
              </el-form-item>
            </div>
          </div>

          <!-- Metrics -->
          <div class="form-section">
            <div class="form-section-header">
              <h4 class="form-section-title">指标</h4>
              <el-button size="small" @click="addAllMetrics">
                <el-icon><Plus /></el-icon>
                全部添加
              </el-button>
            </div>
            <div class="metrics-selector">
              <div class="available-metrics">
                <div
                  v-for="metric in availableMetrics"
                  :key="metric.value"
                  class="metric-item"
                  :class="{ selected: selectedMetrics.includes(metric.label) }"
                  @click="selectedMetrics.includes(metric.label) 
                    ? removeMetric(metric.label) 
                    : selectedMetrics.push(metric.label)"
                >
                  <el-icon v-if="selectedMetrics.includes(metric.label)"><Check /></el-icon>
                  <span>{{ metric.label }}</span>
                </div>
              </div>
            </div>
            <div class="selected-metrics" v-if="selectedMetrics.length > 0">
              <span class="selected-label">已选指标：</span>
              <el-tag
                v-for="metric in selectedMetrics"
                :key="metric"
                closable
                @close="removeMetric(metric)"
              >
                {{ metric }}
              </el-tag>
            </div>
          </div>

          <!-- Independent Time Filter -->
          <div class="form-section">
            <div class="form-section-header">
              <h4 class="form-section-title">独立时间筛选</h4>
              <el-switch v-model="enableIndependentTime" />
            </div>
            <el-select
              v-if="enableIndependentTime"
              v-model="defaultTimeRange"
              placeholder="选择默认时间段"
              style="width: 100%"
            >
              <el-option
                v-for="range in timeRangeOptions"
                :key="range.value"
                :label="range.label"
                :value="range.value"
              />
            </el-select>
          </div>
        </el-form>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSave">
          {{ isEditing ? '保存修改' : '创建卡片' }}
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.card-editor-dialog {
  :deep(.el-dialog__body) {
    padding: 0;
  }
}

.editor-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 500px;
}

.preview-panel {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  padding: var(--space-5);
  color: white;

  .preview-title {
    font-size: var(--font-sm);
    opacity: 0.7;
    margin-bottom: var(--space-4);
    text-transform: uppercase;
    letter-spacing: 1px;
  }
}

.card-preview {
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  backdrop-filter: blur(10px);

  .preview-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-4);

    .preview-name {
      font-weight: 600;
      font-size: var(--font-base);
    }
  }

  .preview-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: var(--space-6);
    background: rgba(255, 255, 255, 0.05);
    border-radius: var(--radius-md);
    margin-bottom: var(--space-4);

    .preview-icon {
      font-size: 48px;
      margin-bottom: var(--space-2);
      opacity: 0.8;
    }
  }

  .preview-metrics {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }
}

.config-panel {
  padding: var(--space-5);
  max-height: 600px;
  overflow-y: auto;
}

.form-section {
  margin-bottom: var(--space-5);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
  }
}

.form-section-title {
  font-family: var(--font-heading);
  font-size: var(--font-base);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--space-3);
}

.form-section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-3);

  .form-section-title {
    margin-bottom: 0;
  }
}

.type-selector {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
}

.type-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: var(--font-sm);

  .el-icon {
    font-size: 24px;
    color: var(--color-secondary);
  }

  &:hover {
    border-color: var(--color-cta);
    background: rgba(202, 138, 4, 0.05);
  }

  &.active {
    border-color: var(--color-cta);
    background: rgba(202, 138, 4, 0.1);

    .el-icon {
      color: var(--color-cta);
    }
  }
}

.dimension-selects {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}

.metrics-selector {
  .available-metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-2);
  }

  .metric-item {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    cursor: pointer;
    font-size: var(--font-sm);
    transition: all 0.2s ease;

    &:hover {
      border-color: var(--color-cta);
    }

    &.selected {
      background: var(--color-cta);
      border-color: var(--color-cta);
      color: white;
    }
  }
}

.selected-metrics {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px dashed var(--color-border);

  .selected-label {
    font-size: var(--font-sm);
    color: var(--color-secondary);
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border-top: 1px solid var(--color-border);
}

// Dark mode
:root[data-theme='dark'] {
  .config-panel {
    background: var(--color-dark-surface);
  }

  .form-section-title {
    color: var(--color-dark-text);
  }

  .form-section {
    border-color: rgba(255, 255, 255, 0.1);
  }

  .type-option {
    border-color: rgba(255, 255, 255, 0.1);

    &:hover,
    &.active {
      background: rgba(202, 138, 4, 0.2);
    }
  }

  .metric-item {
    border-color: rgba(255, 255, 255, 0.1);
  }
}
</style>

<template>
  <div class="ai-hosting-group">
    <!-- Header -->
    <div class="group-header">
      <div class="header-left">
        <span class="header-icon">🤖</span>
        <h3 class="header-title">AI托管组管理</h3>
        <span class="group-count">共 {{ groups.length }} 个托管组</span>
      </div>
      <div class="header-actions">
        <el-button type="primary" class="create-btn" @click="showCreateDialog = true">
          <span class="btn-icon">+</span>
          创建托管组
        </el-button>
      </div>
    </div>

    <!-- Stats Overview -->
    <div class="stats-overview">
      <div class="stat-card">
        <div class="stat-value">{{ activeGroups }}</div>
        <div class="stat-label">运行中</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ pausedGroups }}</div>
        <div class="stat-label">已暂停</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ learningGroups }}</div>
        <div class="stat-label">学习中</div>
      </div>
      <div class="stat-card highlight">
        <div class="stat-value">${{ formatNumber(totalBudget) }}</div>
        <div class="stat-label">总预算</div>
      </div>
    </div>

    <!-- Group List -->
    <div class="group-list">
      <div 
        v-for="group in groups" 
        :key="group.id" 
        class="group-card"
        :class="{ 'is-paused': group.status === 'paused' }"
      >
        <div class="group-main">
          <div class="group-info">
            <div class="group-name-row">
              <span class="group-name">{{ group.name }}</span>
              <el-tag 
                :type="getStatusType(group.status)" 
                size="small"
                class="status-tag"
              >
                {{ getStatusLabel(group.status) }}
              </el-tag>
            </div>
            <div class="group-meta">
              <span class="meta-item">
                <span class="meta-icon">📦</span>
                {{ group.campaigns }} 个广告活动
              </span>
              <span class="meta-item">
                <span class="meta-icon">🎯</span>
                目标ACOS: {{ group.targetAcos }}%
              </span>
              <span class="meta-item">
                <span class="meta-icon">💰</span>
                预算: ${{ formatNumber(group.budget) }}
              </span>
            </div>
          </div>

          <div class="group-metrics">
            <div class="metric">
              <span class="metric-label">当前ACOS</span>
              <span class="metric-value" :class="getAcosClass(group.currentAcos, group.targetAcos)">
                {{ group.currentAcos }}%
              </span>
            </div>
            <div class="metric">
              <span class="metric-label">花费</span>
              <span class="metric-value">${{ formatNumber(group.spend) }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">销售额</span>
              <span class="metric-value">${{ formatNumber(group.sales) }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">订单</span>
              <span class="metric-value">{{ group.orders }}</span>
            </div>
          </div>
        </div>

        <!-- AI Settings -->
        <div class="group-settings">
          <div class="setting-item">
            <span class="setting-label">AI目标</span>
            <span class="setting-value goal" :class="group.goal">
              {{ group.goal === 'growth' ? '🚀 推动增长' : '⚖️ 保持稳定' }}
            </span>
          </div>
          <div class="setting-item">
            <span class="setting-label">AI人格</span>
            <div class="personality-bar">
              <div 
                class="personality-indicator" 
                :style="{ left: `${(group.personality - 1) * 25}%` }"
              ></div>
              <span class="personality-label start">保守</span>
              <span class="personality-label end">激进</span>
            </div>
            <span class="personality-value">{{ group.personality }}</span>
          </div>
          <div class="setting-item actions">
            <el-button size="small" text @click="editGroup(group)">
              <span class="action-icon">✏️</span>
              编辑
            </el-button>
            <el-button size="small" text @click="viewDetails(group)">
              <span class="action-icon">📊</span>
              详情
            </el-button>
            <el-button 
              size="small" 
              text 
              :class="group.status === 'active' ? 'pause-btn' : 'start-btn'"
              @click="toggleStatus(group)"
            >
              <span class="action-icon">{{ group.status === 'active' ? '⏸️' : '▶️' }}</span>
              {{ group.status === 'active' ? '暂停' : '启动' }}
            </el-button>
          </div>
        </div>

        <!-- Learning Progress -->
        <div v-if="group.status === 'learning'" class="learning-progress">
          <div class="progress-header">
            <span class="progress-label">AI学习进度</span>
            <span class="progress-value">{{ group.learningProgress }}%</span>
          </div>
          <div class="progress-bar">
            <div 
              class="progress-fill" 
              :style="{ width: `${group.learningProgress}%` }"
            ></div>
          </div>
          <span class="progress-tip">预计还需 {{ group.learningDays }} 天完成学习</span>
        </div>
      </div>
    </div>

    <!-- Create Dialog -->
    <el-dialog
      v-model="showCreateDialog"
      title="创建AI托管组"
      width="600px"
      class="create-dialog"
    >
      <el-form :model="newGroup" label-width="100px">
        <el-form-item label="托管组名称">
          <el-input v-model="newGroup.name" placeholder="输入托管组名称" />
        </el-form-item>
        <el-form-item label="AI目标">
          <el-radio-group v-model="newGroup.goal">
            <el-radio label="growth">🚀 推动增长</el-radio>
            <el-radio label="stable">⚖️ 保持稳定</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="目标ACOS">
          <el-input-number v-model="newGroup.targetAcos" :min="1" :max="100" />
          <span class="input-suffix">%</span>
        </el-form-item>
        <el-form-item label="AI人格">
          <el-slider v-model="newGroup.personality" :min="1" :max="5" :step="1" show-stops />
          <div class="personality-labels">
            <span>保守</span>
            <span>中性</span>
            <span>激进</span>
          </div>
        </el-form-item>
        <el-form-item label="月度预算">
          <el-input-number v-model="newGroup.budget" :min="100" :step="100" />
          <span class="input-suffix">USD</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button type="primary" @click="createGroup">创建</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface AIGroup {
  id: string
  name: string
  status: 'active' | 'paused' | 'learning'
  goal: 'growth' | 'stable'
  personality: number
  targetAcos: number
  currentAcos: number
  budget: number
  spend: number
  sales: number
  orders: number
  campaigns: number
  learningProgress?: number
  learningDays?: number
}

const groups = ref<AIGroup[]>([
  {
    id: '1',
    name: '主力款托管组',
    status: 'active',
    goal: 'growth',
    personality: 4,
    targetAcos: 25,
    currentAcos: 22.5,
    budget: 5000,
    spend: 3250,
    sales: 14500,
    orders: 145,
    campaigns: 12
  },
  {
    id: '2',
    name: '利润款托管组',
    status: 'active',
    goal: 'stable',
    personality: 2,
    targetAcos: 18,
    currentAcos: 16.8,
    budget: 2000,
    spend: 1580,
    sales: 9400,
    orders: 78,
    campaigns: 8
  },
  {
    id: '3',
    name: '新品测试组',
    status: 'learning',
    goal: 'growth',
    personality: 3,
    targetAcos: 35,
    currentAcos: 42.1,
    budget: 1500,
    spend: 890,
    sales: 2100,
    orders: 21,
    campaigns: 4,
    learningProgress: 45,
    learningDays: 12
  },
  {
    id: '4',
    name: '清仓款托管组',
    status: 'paused',
    goal: 'stable',
    personality: 1,
    targetAcos: 40,
    currentAcos: 38.5,
    budget: 800,
    spend: 450,
    sales: 1170,
    orders: 15,
    campaigns: 3
  }
])

const showCreateDialog = ref(false)
const newGroup = ref({
  name: '',
  goal: 'growth',
  targetAcos: 25,
  personality: 3,
  budget: 1000
})

const activeGroups = computed(() => groups.value.filter(g => g.status === 'active').length)
const pausedGroups = computed(() => groups.value.filter(g => g.status === 'paused').length)
const learningGroups = computed(() => groups.value.filter(g => g.status === 'learning').length)
const totalBudget = computed(() => groups.value.reduce((sum, g) => sum + g.budget, 0))

const formatNumber = (num: number) => {
  return num.toLocaleString('en-US', { maximumFractionDigits: 0 })
}

const getStatusType = (status: string) => {
  const types: Record<string, string> = {
    active: 'success',
    paused: 'info',
    learning: 'warning'
  }
  return types[status] || 'info'
}

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    active: '运行中',
    paused: '已暂停',
    learning: '学习中'
  }
  return labels[status] || status
}

const getAcosClass = (current: number, target: number) => {
  if (current <= target) return 'good'
  if (current <= target * 1.2) return 'warning'
  return 'bad'
}

const editGroup = (group: AIGroup) => {
  console.log('Edit group:', group.id)
}

const viewDetails = (group: AIGroup) => {
  console.log('View details:', group.id)
}

const toggleStatus = (group: AIGroup) => {
  group.status = group.status === 'active' ? 'paused' : 'active'
}

const createGroup = () => {
  // Create new group logic
  showCreateDialog.value = false
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.ai-hosting-group {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-6;
}

.group-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $space-6;
  
  .header-left {
    display: flex;
    align-items: center;
    gap: $space-3;
  }
  
  .header-icon {
    font-size: $text-h3;
  }
  
  .header-title {
    font-family: $font-heading;
    font-size: $text-h4;
    font-weight: 600;
    color: $color-text;
    margin: 0;
  }
  
  .group-count {
    font-size: $text-small;
    color: $color-secondary;
    background: rgba($color-gold, 0.1);
    padding: $space-1 $space-3;
    border-radius: $radius-full;
  }
  
  .create-btn {
    background: $color-gold;
    border-color: $color-gold;
    
    &:hover {
      background: $color-gold-dark;
      border-color: $color-gold-dark;
    }
    
    .btn-icon {
      margin-right: $space-1;
    }
  }
}

.stats-overview {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $space-4;
  margin-bottom: $space-6;
  
  .stat-card {
    background: $color-surface;
    border: 1px solid $color-border;
    border-radius: $radius-md;
    padding: $space-4;
    text-align: center;
    
    &.highlight {
      border-color: $color-gold;
      background: rgba($color-gold, 0.05);
    }
    
    .stat-value {
      font-family: $font-heading;
      font-size: $text-h3;
      font-weight: 700;
      color: $color-text;
    }
    
    .stat-label {
      font-size: $text-small;
      color: $color-secondary;
      margin-top: $space-1;
    }
  }
}

.group-list {
  display: flex;
  flex-direction: column;
  gap: $space-4;
}

.group-card {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-5;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: $color-gold;
    box-shadow: 0 4px 12px rgba($color-gold, 0.1);
  }
  
  &.is-paused {
    opacity: 0.7;
  }
}

.group-main {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: $space-4;
  padding-bottom: $space-4;
  border-bottom: 1px solid $color-border;
}

.group-info {
  .group-name-row {
    display: flex;
    align-items: center;
    gap: $space-3;
    margin-bottom: $space-2;
  }
  
  .group-name {
    font-family: $font-heading;
    font-size: $text-body;
    font-weight: 600;
    color: $color-text;
  }
  
  .status-tag {
    font-size: $text-caption;
  }
  
  .group-meta {
    display: flex;
    gap: $space-4;
    
    .meta-item {
      font-size: $text-small;
      color: $color-secondary;
      display: flex;
      align-items: center;
      gap: $space-1;
    }
  }
}

.group-metrics {
  display: flex;
  gap: $space-6;
  
  .metric {
    text-align: right;
    
    .metric-label {
      display: block;
      font-size: $text-caption;
      color: $color-secondary;
      margin-bottom: $space-1;
    }
    
    .metric-value {
      font-family: $font-heading;
      font-size: $text-body;
      font-weight: 600;
      color: $color-text;
      
      &.good { color: $color-gold; }
      &.warning { color: $color-warning; }
      &.bad { color: $color-error; }
    }
  }
}

.group-settings {
  display: flex;
  align-items: center;
  gap: $space-6;
  
  .setting-item {
    display: flex;
    align-items: center;
    gap: $space-2;
    
    &.actions {
      margin-left: auto;
    }
    
    .setting-label {
      font-size: $text-small;
      color: $color-secondary;
    }
    
    .setting-value {
      font-size: $text-small;
      font-weight: 500;
      
      &.goal {
        &.growth { color: $color-gold; }
        &.stable { color: $color-secondary; }
      }
    }
  }
  
  .personality-bar {
    position: relative;
    width: 80px;
    height: 4px;
    background: $color-border;
    border-radius: $radius-full;
    
    .personality-indicator {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 12px;
      height: 12px;
      background: $color-gold;
      border-radius: 50%;
      border: 2px solid $color-bg;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }
    
    .personality-label {
      position: absolute;
      top: 8px;
      font-size: 10px;
      color: $color-muted;
      
      &.start { left: 0; }
      &.end { right: 0; }
    }
  }
  
  .personality-value {
    font-family: $font-heading;
    font-weight: 600;
    color: $color-gold;
    min-width: 20px;
  }
  
  .pause-btn { color: $color-warning; }
  .start-btn { color: $color-gold; }
}

.learning-progress {
  margin-top: $space-4;
  padding-top: $space-4;
  border-top: 1px dashed $color-border;
  
  .progress-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: $space-2;
    
    .progress-label {
      font-size: $text-small;
      color: $color-secondary;
    }
    
    .progress-value {
      font-size: $text-small;
      font-weight: 600;
      color: $color-gold;
    }
  }
  
  .progress-bar {
    height: 6px;
    background: $color-border;
    border-radius: $radius-full;
    overflow: hidden;
    
    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, $color-gold, $color-gold-light);
      border-radius: $radius-full;
      transition: width 0.3s ease;
    }
  }
  
  .progress-tip {
    display: block;
    margin-top: $space-2;
    font-size: $text-caption;
    color: $color-muted;
  }
}

.create-dialog {
  .personality-labels {
    display: flex;
    justify-content: space-between;
    margin-top: $space-2;
    font-size: $text-caption;
    color: $color-secondary;
  }
  
  .input-suffix {
    margin-left: $space-2;
    color: $color-secondary;
  }
}
</style>

<template>
  <div class="time-based-strategy">
    <!-- Header -->
    <div class="strategy-header">
      <div class="header-left">
        <el-button text @click="$emit('back')">
          <span class="back-icon">←</span>
        </el-button>
        <span class="header-icon">⏰</span>
        <h3 class="header-title">{{ strategyType === 'budget' ? '分时预算' : '分时调价' }}</h3>
      </div>
      <div class="header-right">
        <span class="timezone-label">规则执行时区:</span>
        <span class="timezone-value">{{ timezone }}</span>
      </div>
    </div>

    <!-- Template Name -->
    <div class="template-name-section">
      <label class="field-label required">模板名称</label>
      <el-input 
        v-model="templateName" 
        placeholder="填写方便自己记住相应设置的模板名称"
        class="name-input"
      />
    </div>

    <!-- Budget Rules (for 分时预算) -->
    <div v-if="strategyType === 'budget'" class="budget-rules">
      <div class="rule-options">
        <el-checkbox v-model="rules.decreasePercent" class="rule-checkbox">
          <span class="rule-icon decrease">▼</span>
          基于原始预算降低（百分比）
        </el-checkbox>
        <el-checkbox v-model="rules.increasePercent" class="rule-checkbox">
          <span class="rule-icon increase">▲</span>
          基于原始预算升高（百分比）
        </el-checkbox>
        <el-checkbox v-model="rules.decreaseFixed" class="rule-checkbox">
          <span class="rule-icon decrease-fixed">▼</span>
          基于原始预算降低（数值）
        </el-checkbox>
        <el-checkbox v-model="rules.increaseFixed" class="rule-checkbox">
          <span class="rule-icon increase-fixed">▲</span>
          基于原始预算升高（数值）
        </el-checkbox>
        <el-checkbox v-model="rules.fixed" class="rule-checkbox">
          <span class="rule-icon fixed">■</span>
          固定预算
        </el-checkbox>
      </div>
    </div>

    <!-- Time Matrix -->
    <div class="time-matrix">
      <div class="matrix-header">
        <span class="time-label">星期 / 时间</span>
        <div class="time-periods">
          <span class="period">00:00 - 12:00</span>
          <span class="period">12:00 - 24:00</span>
        </div>
      </div>
      
      <div class="matrix-body">
        <div class="hours-row">
          <span class="row-label"></span>
          <div class="hours-cells">
            <span 
              v-for="hour in 24" 
              :key="hour" 
              class="hour-label"
            >
              {{ hour - 1 }}
            </span>
          </div>
        </div>
        
        <div 
          v-for="day in weekdays" 
          :key="day.value" 
          class="day-row"
        >
          <span class="row-label">{{ day.label }}</span>
          <div class="hour-cells">
            <div 
              v-for="hour in 24" 
              :key="hour"
              class="hour-cell"
              :class="{ 
                selected: isCellSelected(day.value, hour - 1),
                'has-value': getCellValue(day.value, hour - 1)
              }"
              @click="toggleCell(day.value, hour - 1)"
              @mousedown="startDrag(day.value, hour - 1)"
              @mouseenter="onDrag(day.value, hour - 1)"
              @mouseup="endDrag"
            >
              <span v-if="getCellValue(day.value, hour - 1)" class="cell-value">
                {{ getCellValue(day.value, hour - 1) }}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="matrix-footer">
        <span class="hint-text">可拖动鼠标选择时间段</span>
        <el-button text type="primary" @click="resetMatrix">全部重置</el-button>
      </div>
    </div>

    <!-- Value Input -->
    <div v-if="selectedCells.length > 0" class="value-input-section">
      <div class="input-card">
        <span class="input-label">设置选中时段的{{ strategyType === 'budget' ? '预算' : '竞价' }}系数</span>
        <div class="input-row">
          <el-input-number 
            v-model="inputValue" 
            :min="0" 
            :max="strategyType === 'budget' ? 10 : 5"
            :step="0.1"
            :precision="2"
          />
          <span class="input-suffix">{{ strategyType === 'budget' ? '倍' : 'x' }}</span>
          <el-button type="primary" @click="applyValue">应用</el-button>
        </div>
      </div>
    </div>

    <!-- Bidding Strategy (for 分时调价) -->
    <div v-if="strategyType === 'bidding'" class="bidding-options">
      <div class="quick-set">
        <span class="section-title">快速设置</span>
        <div class="quick-row">
          <el-select v-model="quickDay" placeholder="选择周天" class="quick-select">
            <el-option label="所有天" value="all" />
            <el-option v-for="day in weekdays" :key="day.value" :label="day.label" :value="day.value" />
          </el-select>
          <el-select v-model="quickHour" placeholder="选择时间" class="quick-select">
            <el-option label="所有时间" value="all" />
            <el-option v-for="h in 24" :key="h" :label="`${h-1}:00 - ${h}:00`" :value="h-1" />
          </el-select>
          <el-input-number v-model="quickValue" :min="0" :max="5" :step="0.1" />
          <el-button type="primary" @click="applyQuickSet">应用</el-button>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="action-buttons">
      <el-button @click="$emit('cancel')">取消</el-button>
      <el-button type="primary" @click="saveTemplate">保存</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

interface Props {
  strategyType?: 'budget' | 'bidding'
}

const props = withDefaults(defineProps<Props>(), {
  strategyType: 'budget'
})

defineEmits(['back', 'cancel', 'save'])

const templateName = ref('dayparting_0-3AM_low_CVR_0.5')
const timezone = ref('PDT')
const inputValue = ref(0.5)
const quickDay = ref('all')
const quickHour = ref('all')
const quickValue = ref(1.0)

const rules = reactive({
  decreasePercent: true,
  increasePercent: false,
  decreaseFixed: false,
  increaseFixed: false,
  fixed: false
})

const weekdays = [
  { value: 'mon', label: '星期一' },
  { value: 'tue', label: '星期二' },
  { value: 'wed', label: '星期三' },
  { value: 'thu', label: '星期四' },
  { value: 'fri', label: '星期五' },
  { value: 'sat', label: '星期六' },
  { value: 'sun', label: '星期日' }
]

// Matrix data: day -> hour -> value
const matrixData = reactive<Record<string, Record<number, number | null>>>({
  mon: {},
  tue: {},
  wed: {},
  thu: {},
  fri: {},
  sat: {},
  sun: {}
})

const selectedCells = ref<Array<{day: string, hour: number}>>([])
const isDragging = ref(false)
const dragStart = ref<{day: string, hour: number} | null>(null)

const isCellSelected = (day: string, hour: number) => {
  return selectedCells.value.some(c => c.day === day && c.hour === hour)
}

const getCellValue = (day: string, hour: number) => {
  return matrixData[day]?.[hour]
}

const toggleCell = (day: string, hour: number) => {
  const index = selectedCells.value.findIndex(c => c.day === day && c.hour === hour)
  if (index >= 0) {
    selectedCells.value.splice(index, 1)
  } else {
    selectedCells.value.push({ day, hour })
  }
}

const startDrag = (day: string, hour: number) => {
  isDragging.value = true
  dragStart.value = { day, hour }
  selectedCells.value = [{ day, hour }]
}

const onDrag = (day: string, hour: number) => {
  if (!isDragging.value || !dragStart.value) return
  
  const startDayIndex = weekdays.findIndex(d => d.value === dragStart.value!.day)
  const endDayIndex = weekdays.findIndex(d => d.value === day)
  const startHour = dragStart.value.hour
  const endHour = hour
  
  selectedCells.value = []
  
  const minDay = Math.min(startDayIndex, endDayIndex)
  const maxDay = Math.max(startDayIndex, endDayIndex)
  const minHour = Math.min(startHour, endHour)
  const maxHour = Math.max(startHour, endHour)
  
  for (let d = minDay; d <= maxDay; d++) {
    for (let h = minHour; h <= maxHour; h++) {
      selectedCells.value.push({ day: weekdays[d].value, hour: h })
    }
  }
}

const endDrag = () => {
  isDragging.value = false
}

const applyValue = () => {
  selectedCells.value.forEach(cell => {
    if (!matrixData[cell.day]) {
      matrixData[cell.day] = {}
    }
    matrixData[cell.day][cell.hour] = inputValue.value
  })
  selectedCells.value = []
}

const applyQuickSet = () => {
  const days = quickDay.value === 'all' ? weekdays.map(d => d.value) : [quickDay.value]
  const hours = quickHour.value === 'all' ? Array.from({ length: 24 }, (_, i) => i) : [quickHour.value as number]
  
  days.forEach(day => {
    hours.forEach(hour => {
      if (!matrixData[day]) {
        matrixData[day] = {}
      }
      matrixData[day][hour] = quickValue.value
    })
  })
}

const resetMatrix = () => {
  Object.keys(matrixData).forEach(day => {
    matrixData[day] = {}
  })
  selectedCells.value = []
}

const saveTemplate = () => {
  console.log('Saving template:', {
    name: templateName.value,
    type: props.strategyType,
    data: matrixData
  })
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.time-based-strategy {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-6;
}

.strategy-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $space-6;
  
  .header-left {
    display: flex;
    align-items: center;
    gap: $space-3;
    
    .back-icon {
      font-size: $text-h4;
    }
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
  
  .header-right {
    font-size: $text-small;
    color: $color-secondary;
    
    .timezone-value {
      font-weight: 600;
      color: $color-text;
      margin-left: $space-2;
    }
  }
}

.template-name-section {
  margin-bottom: $space-6;
  
  .field-label {
    display: block;
    font-size: $text-small;
    font-weight: 500;
    color: $color-text;
    margin-bottom: $space-2;
    
    &.required::before {
      content: '*';
      color: $color-error;
      margin-right: $space-1;
    }
  }
  
  .name-input {
    max-width: 400px;
  }
}

.budget-rules {
  margin-bottom: $space-6;
  
  .rule-options {
    display: flex;
    flex-wrap: wrap;
    gap: $space-4;
  }
  
  .rule-checkbox {
    .rule-icon {
      display: inline-block;
      width: 16px;
      height: 16px;
      line-height: 16px;
      text-align: center;
      border-radius: $radius-sm;
      margin-right: $space-2;
      font-size: 10px;
      
      &.decrease {
        background: rgba($color-error, 0.1);
        color: $color-error;
      }
      
      &.increase {
        background: rgba($color-gold, 0.1);
        color: $color-gold;
      }
      
      &.decrease-fixed {
        background: rgba($color-warning, 0.1);
        color: $color-warning;
      }
      
      &.increase-fixed {
        background: rgba($color-gold, 0.2);
        color: $color-gold-dark;
      }
      
      &.fixed {
        background: $color-border;
        color: $color-secondary;
      }
    }
  }
}

.time-matrix {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-5;
  margin-bottom: $space-6;
  
  .matrix-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $space-4;
    
    .time-label {
      font-size: $text-small;
      font-weight: 600;
      color: $color-text;
    }
    
    .time-periods {
      display: flex;
      gap: $space-8;
      
      .period {
        font-size: $text-small;
        color: $color-secondary;
      }
    }
  }
  
  .matrix-body {
    overflow-x: auto;
  }
  
  .hours-row {
    display: flex;
    margin-bottom: $space-2;
    
    .row-label {
      flex: 0 0 80px;
    }
    
    .hours-cells {
      display: flex;
      gap: 2px;
      
      .hour-label {
        width: 28px;
        text-align: center;
        font-size: 10px;
        color: $color-muted;
      }
    }
  }
  
  .day-row {
    display: flex;
    margin-bottom: 2px;
    
    .row-label {
      flex: 0 0 80px;
      font-size: $text-small;
      color: $color-text;
      display: flex;
      align-items: center;
    }
    
    .hour-cells {
      display: flex;
      gap: 2px;
    }
    
    .hour-cell {
      width: 28px;
      height: 28px;
      background: $color-bg;
      border: 1px solid $color-border;
      border-radius: $radius-sm;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
      
      &:hover {
        border-color: $color-gold;
      }
      
      &.selected {
        background: rgba($color-gold, 0.2);
        border-color: $color-gold;
      }
      
      &.has-value {
        background: $color-gold;
        border-color: $color-gold;
        
        .cell-value {
          color: white;
          font-size: 9px;
          font-weight: 600;
        }
      }
    }
  }
  
  .matrix-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: $space-4;
    padding-top: $space-3;
    border-top: 1px solid $color-border;
    
    .hint-text {
      font-size: $text-small;
      color: $color-muted;
    }
  }
}

.value-input-section {
  margin-bottom: $space-6;
  
  .input-card {
    background: rgba($color-gold, 0.05);
    border: 1px solid rgba($color-gold, 0.2);
    border-radius: $radius-lg;
    padding: $space-4;
    
    .input-label {
      display: block;
      font-size: $text-small;
      color: $color-text;
      margin-bottom: $space-3;
    }
    
    .input-row {
      display: flex;
      align-items: center;
      gap: $space-3;
      
      .input-suffix {
        font-size: $text-small;
        color: $color-secondary;
      }
    }
  }
}

.bidding-options {
  margin-bottom: $space-6;
  
  .quick-set {
    background: $color-surface;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    padding: $space-5;
    
    .section-title {
      display: block;
      font-size: $text-small;
      font-weight: 600;
      color: $color-text;
      margin-bottom: $space-4;
    }
    
    .quick-row {
      display: flex;
      align-items: center;
      gap: $space-3;
      
      .quick-select {
        width: 160px;
      }
    }
  }
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: $space-4;
  padding-top: $space-6;
  border-top: 1px solid $color-border;
  
  .el-button {
    min-width: 120px;
    
    &.el-button--primary {
      background: $color-gold;
      border-color: $color-gold;
      
      &:hover {
        background: $color-gold-dark;
        border-color: $color-gold-dark;
      }
    }
  }
}
</style>

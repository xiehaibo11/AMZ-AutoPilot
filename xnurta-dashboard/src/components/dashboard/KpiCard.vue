<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  label: string
  value: number
  format?: 'currency' | 'percent' | 'number'
  trend?: number
  trendType?: 'up' | 'down' | 'neutral'
  icon?: string
  currency?: string
}

const props = withDefaults(defineProps<Props>(), {
  format: 'number',
  trendType: 'neutral',
  currency: 'USD'
})

const formattedValue = computed(() => {
  const num = props.value
  
  switch (props.format) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: props.currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(num)
    
    case 'percent':
      return `${num.toFixed(2)}%`
    
    case 'number':
    default:
      return new Intl.NumberFormat('en-US').format(num)
  }
})

const trendClass = computed(() => {
  if (props.trendType === 'up') return 'trend-up'
  if (props.trendType === 'down') return 'trend-down'
  return 'trend-neutral'
})

const trendIcon = computed(() => {
  if (props.trendType === 'up') return '↑'
  if (props.trendType === 'down') return '↓'
  return '→'
})
</script>

<template>
  <div class="kpi-card">
    <div class="kpi-header">
      <div class="kpi-icon" v-if="icon">
        <el-icon :size="18">
          <component :is="icon" />
        </el-icon>
      </div>
      <span class="kpi-label">{{ label }}</span>
    </div>
    
    <div class="kpi-value">{{ formattedValue }}</div>
    
    <div v-if="trend !== undefined" class="kpi-trend" :class="trendClass">
      <span class="trend-icon">{{ trendIcon }}</span>
      <span class="trend-value">{{ Math.abs(trend).toFixed(1) }}%</span>
      <span class="trend-period">较上期</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.kpi-card {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--color-border-gold);
    box-shadow: var(--shadow-md);
  }
}

.kpi-header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.kpi-icon {
  width: 32px;
  height: 32px;
  background: var(--color-surface);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-cta);
}

.kpi-label {
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.kpi-value {
  font-family: var(--font-mono);
  font-size: 26px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.2;
  margin-bottom: var(--space-1);
}

.kpi-trend {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: 13px;
  font-weight: 600;
}

.trend-icon {
  font-size: 14px;
}

.trend-period {
  color: var(--color-text-muted);
  font-weight: 400;
  margin-left: var(--space-1);
}

// 趋势颜色 - 使用金色替代绿色，深灰替代红色
.trend-up {
  color: var(--color-positive); // 金色 #D4AF37
}

.trend-down {
  color: var(--color-negative); // 深灰 #57534E
}

.trend-neutral {
  color: var(--color-neutral); // 中灰 #A8A29E
}
</style>

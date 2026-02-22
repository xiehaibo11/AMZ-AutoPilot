<script setup lang="ts">
import { ref, computed } from 'vue'
import TrendChart from '@/components/charts/TrendChart.vue'

interface Props {
  data: {
    dates: string[]
    totalSales: number[]
    adSpend: number[]
  }
}

const props = defineProps<Props>()

const chartData = computed(() => ({
  xAxis: props.data.dates,
  series: [
    {
      name: '总销售额',
      data: props.data.totalSales,
      color: '#CA8A04' // 金色
    },
    {
      name: '广告花费',
      data: props.data.adSpend,
      color: '#1C1917' // 黑色
    }
  ]
}))
</script>

<template>
  <div class="sales-overview">
    <div class="card-header">
      <h3 class="card-title">销售总览</h3>
      <div class="card-actions">
        <el-radio-group size="small">
          <el-radio-button label="日" />
          <el-radio-button label="周" />
          <el-radio-button label="月" />
        </el-radio-group>
      </div>
    </div>
    
    <div class="chart-container">
      <TrendChart :data="chartData" height="320px" />
    </div>
    
    <div class="legend">
      <div class="legend-item">
        <span class="legend-dot" style="background: #CA8A04;"></span>
        <span class="legend-label">总销售额</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot" style="background: #1C1917;"></span>
        <span class="legend-label">广告花费</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.sales-overview {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-5);
}

.card-title {
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.chart-container {
  margin-bottom: var(--space-4);
}

.legend {
  display: flex;
  justify-content: center;
  gap: var(--space-6);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.legend-label {
  font-size: 13px;
  color: var(--color-text-secondary);
}
</style>

<template>
  <div class="scatter-chart">
    <div class="chart-header">
      <div class="chart-title">
        <i class="chart-icon">📍</i>
        <span>散点透视图</span>
        <el-tooltip content="快速定位值得关注的广告" placement="top">
          <i class="info-icon">ⓘ</i>
        </el-tooltip>
      </div>
      <div class="chart-controls">
        <el-select v-model="xAxisMetric" size="small" placeholder="X轴指标">
          <el-option label="花费" value="spend" />
          <el-option label="销售额" value="sales" />
          <el-option label="曝光量" value="impressions" />
        </el-select>
        <el-select v-model="yAxisMetric" size="small" placeholder="Y轴指标">
          <el-option label="ACOS" value="acos" />
          <el-option label="转化率" value="conversionRate" />
          <el-option label="ROAS" value="roas" />
        </el-select>
        <el-input 
          v-model="searchQuery" 
          size="small" 
          placeholder="搜索广告活动/ASIN..."
          class="search-input"
        >
          <template #prefix>🔍</template>
        </el-input>
      </div>
    </div>
    <div class="chart-body">
      <v-chart class="chart" :option="chartOption" autoresize @click="handleClick" />
    </div>
    <div class="chart-legend">
      <div class="legend-item high-efficiency">
        <span class="legend-dot"></span>
        <span>高效：高花费/销售 + 低ACOS</span>
      </div>
      <div class="legend-item potential">
        <span class="legend-dot"></span>
        <span>潜力：低花费 + 低ACOS</span>
      </div>
      <div class="legend-item warning">
        <span class="legend-dot"></span>
        <span>预警：高花费 + 高ACOS</span>
      </div>
      <div class="legend-item low-efficiency">
        <span class="legend-dot"></span>
        <span>低效：低花费/销售 + 高ACOS</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import VChart from 'vue-echarts'
import type { EChartsOption } from 'echarts'

interface ScatterDataPoint {
  name: string
  type: 'SP' | 'SB' | 'SD'
  spend: number
  sales: number
  acos: number
  roas: number
  impressions: number
  conversionRate: number
  store?: string
}

interface Props {
  data?: ScatterDataPoint[]
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [
    { name: 'Campaign A', type: 'SP', spend: 15000, sales: 60000, acos: 25, roas: 4, impressions: 500000, conversionRate: 15.2, store: 'US' },
    { name: 'Campaign B', type: 'SP', spend: 8000, sales: 28000, acos: 28.6, roas: 3.5, impressions: 280000, conversionRate: 12.8, store: 'US' },
    { name: 'Campaign C', type: 'SB', spend: 12000, sales: 48000, acos: 25, roas: 4, impressions: 420000, conversionRate: 14.5, store: 'UK' },
    { name: 'Campaign D', type: 'SD', spend: 5000, sales: 12500, acos: 40, roas: 2.5, impressions: 180000, conversionRate: 8.5, store: 'DE' },
    { name: 'Campaign E', type: 'SP', spend: 20000, sales: 55000, acos: 36.4, roas: 2.75, impressions: 650000, conversionRate: 10.2, store: 'US' },
    { name: 'Campaign F', type: 'SB', spend: 3000, sales: 15000, acos: 20, roas: 5, impressions: 120000, conversionRate: 18.5, store: 'JP' },
    { name: 'Campaign G', type: 'SP', spend: 18000, sales: 90000, acos: 20, roas: 5, impressions: 580000, conversionRate: 16.8, store: 'US' },
    { name: 'Campaign H', type: 'SD', spend: 7000, sales: 14000, acos: 50, roas: 2, impressions: 250000, conversionRate: 6.2, store: 'CA' },
    { name: 'Campaign I', type: 'SP', spend: 2500, sales: 8750, acos: 28.6, roas: 3.5, impressions: 95000, conversionRate: 13.1, store: 'UK' },
    { name: 'Campaign J', type: 'SB', spend: 9500, sales: 47500, acos: 20, roas: 5, impressions: 320000, conversionRate: 17.2, store: 'US' }
  ]
})

const xAxisMetric = ref('spend')
const yAxisMetric = ref('acos')
const searchQuery = ref('')

const emit = defineEmits(['point-click'])

const filteredData = computed(() => {
  if (!searchQuery.value) return props.data
  const query = searchQuery.value.toLowerCase()
  return props.data.filter(d => 
    d.name.toLowerCase().includes(query) || 
    d.store?.toLowerCase().includes(query)
  )
})

function getPointColor(item: ScatterDataPoint): string {
  const xVal = item[xAxisMetric.value as keyof ScatterDataPoint] as number
  const yVal = item[yAxisMetric.value as keyof ScatterDataPoint] as number
  
  // Determine quadrant based on median values
  const xMedian = getMedian(filteredData.value.map(d => d[xAxisMetric.value as keyof ScatterDataPoint] as number))
  const yMedian = getMedian(filteredData.value.map(d => d[yAxisMetric.value as keyof ScatterDataPoint] as number))
  
  const isHighX = xVal >= xMedian
  const isHighY = yVal >= yMedian
  
  // For ACOS, lower is better (invert logic)
  const yInverted = yAxisMetric.value === 'acos'
  const isGoodY = yInverted ? !isHighY : isHighY
  
  if (isHighX && isGoodY) return '#CA8A04' // High efficiency - Gold
  if (!isHighX && isGoodY) return '#D4AF37' // Potential - Light Gold
  if (isHighX && !isGoodY) return '#78716C' // Warning - Gray
  return '#A8A29E' // Low efficiency - Light Gray
}

function getMedian(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

const chartOption = computed<EChartsOption>(() => {
  const xMedian = getMedian(filteredData.value.map(d => d[xAxisMetric.value as keyof ScatterDataPoint] as number))
  const yMedian = getMedian(filteredData.value.map(d => d[yAxisMetric.value as keyof ScatterDataPoint] as number))

  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#1C1917',
      borderColor: '#44403C',
      textStyle: {
        color: '#FAFAF9'
      },
      formatter: (params: any) => {
        const data = params.data.item as ScatterDataPoint
        return `<div style="font-family: 'Cormorant Garamond', serif;">
          <div style="color: #D4AF37; font-weight: 600; margin-bottom: 4px;">${data.name}</div>
          <div style="display: flex; gap: 8px;">
            <span style="background: ${data.type === 'SP' ? '#CA8A04' : data.type === 'SB' ? '#1C1917' : '#78716C'}; color: white; padding: 1px 6px; border-radius: 4px; font-size: 10px;">${data.type}</span>
            ${data.store ? `<span style="color: #78716C;">${data.store}</span>` : ''}
          </div>
          <div style="margin-top: 8px;">
            <div>花费: $${data.spend.toLocaleString()}</div>
            <div>销售额: $${data.sales.toLocaleString()}</div>
            <div>ACOS: ${data.acos}%</div>
            <div>ROAS: ${data.roas}</div>
            <div>转化率: ${data.conversionRate}%</div>
          </div>
        </div>`
      }
    },
    grid: {
      left: '10%',
      right: '5%',
      bottom: '15%',
      top: '10%'
    },
    xAxis: {
      type: 'value',
      name: getAxisLabel(xAxisMetric.value),
      nameLocation: 'middle',
      nameGap: 30,
      nameTextStyle: {
        color: '#44403C',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 12
      },
      axisLine: {
        lineStyle: {
          color: '#D6D3D1'
        }
      },
      splitLine: {
        lineStyle: {
          color: '#E7E5E4',
          type: 'dashed'
        }
      },
      axisLabel: {
        color: '#78716C',
        formatter: (value: number) => formatAxisValue(value, xAxisMetric.value)
      }
    },
    yAxis: {
      type: 'value',
      name: getAxisLabel(yAxisMetric.value),
      nameLocation: 'middle',
      nameGap: 40,
      nameTextStyle: {
        color: '#44403C',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 12
      },
      axisLine: {
        show: false
      },
      splitLine: {
        lineStyle: {
          color: '#E7E5E4',
          type: 'dashed'
        }
      },
      axisLabel: {
        color: '#78716C',
        formatter: (value: number) => formatAxisValue(value, yAxisMetric.value)
      }
    },
    series: [
      {
        type: 'scatter',
        symbolSize: (data: any) => {
          // Size based on sales
          const sales = data[2].sales
          const maxSales = Math.max(...filteredData.value.map(d => d.sales))
          return Math.max(15, Math.min(50, (sales / maxSales) * 50))
        },
        data: filteredData.value.map(item => ({
          value: [
            item[xAxisMetric.value as keyof ScatterDataPoint],
            item[yAxisMetric.value as keyof ScatterDataPoint],
            item
          ],
          item,
          itemStyle: {
            color: getPointColor(item),
            borderColor: '#1C1917',
            borderWidth: 1
          }
        })),
        emphasis: {
          itemStyle: {
            shadowBlur: 15,
            shadowColor: 'rgba(0, 0, 0, 0.3)'
          }
        }
      },
      // Median lines
      {
        type: 'line',
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: {
            color: '#D6D3D1',
            type: 'dashed',
            width: 1
          },
          data: [
            { xAxis: xMedian },
            { yAxis: yMedian }
          ],
          label: {
            show: false
          }
        }
      }
    ]
  }
})

function getAxisLabel(metric: string): string {
  const labels: Record<string, string> = {
    spend: '花费 ($)',
    sales: '销售额 ($)',
    acos: 'ACOS (%)',
    roas: 'ROAS',
    impressions: '曝光量',
    conversionRate: '转化率 (%)'
  }
  return labels[metric] || metric
}

function formatAxisValue(value: number, metric: string): string {
  if (metric === 'acos' || metric === 'conversionRate') {
    return value + '%'
  }
  if (metric === 'spend' || metric === 'sales') {
    if (value >= 1000) {
      return '$' + (value / 1000).toFixed(0) + 'K'
    }
    return '$' + value
  }
  if (metric === 'impressions') {
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + 'M'
    }
    if (value >= 1000) {
      return (value / 1000).toFixed(0) + 'K'
    }
  }
  return value.toString()
}

function handleClick(params: any) {
  if (params.data?.item) {
    emit('point-click', params.data.item)
  }
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.scatter-chart {
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  display: flex;
  flex-direction: column;

  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: $spacing-md;
    margin-bottom: $spacing-md;

    .chart-title {
      display: flex;
      align-items: center;
      gap: $spacing-xs;
      font-family: $font-heading;
      font-size: $text-lg;
      font-weight: 600;
      color: $color-text;

      .chart-icon {
        font-size: $text-xl;
      }

      .info-icon {
        font-size: $text-sm;
        color: $color-secondary;
        cursor: help;
      }
    }

    .chart-controls {
      display: flex;
      gap: $spacing-sm;
      flex-wrap: wrap;

      .el-select {
        width: 100px;
      }

      .search-input {
        width: 180px;
      }
    }
  }

  .chart-body {
    height: 380px;

    .chart {
      width: 100%;
      height: 100%;
    }
  }

  .chart-legend {
    display: flex;
    justify-content: center;
    gap: $spacing-lg;
    flex-wrap: wrap;
    margin-top: $spacing-md;
    padding-top: $spacing-md;
    border-top: 1px solid $color-border;

    .legend-item {
      display: flex;
      align-items: center;
      gap: $spacing-xs;
      font-size: $text-xs;
      color: $color-secondary;

      .legend-dot {
        width: 10px;
        height: 10px;
        border-radius: $radius-full;
      }

      &.high-efficiency .legend-dot { background: #CA8A04; }
      &.potential .legend-dot { background: #D4AF37; }
      &.warning .legend-dot { background: #78716C; }
      &.low-efficiency .legend-dot { background: #A8A29E; }
    }
  }
}
</style>

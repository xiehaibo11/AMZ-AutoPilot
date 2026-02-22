<template>
  <div class="productivity-chart">
    <div class="chart-header">
      <div class="chart-title">
        <i class="chart-icon">⚡</i>
        <span>Xnurta 生产力</span>
      </div>
    </div>
    <div class="chart-body">
      <div class="pie-section">
        <v-chart class="chart" :option="chartOption" autoresize />
      </div>
      <div class="legend-section">
        <div 
          v-for="item in legendData" 
          :key="item.name"
          class="legend-item"
          @mouseenter="highlightItem(item.name)"
          @mouseleave="unhighlightItem"
        >
          <div class="legend-color" :style="{ background: item.color }"></div>
          <div class="legend-content">
            <div class="legend-name">{{ item.name }}</div>
            <div class="legend-values">
              <span class="value">花费: ${{ formatNumber(item.spend) }}</span>
              <span class="percentage">{{ item.percentage }}%</span>
            </div>
            <div class="legend-metrics">
              <span>销售额: ${{ formatNumber(item.sales) }}</span>
              <span>ACOS: {{ item.acos }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import VChart from 'vue-echarts'
import type { EChartsOption } from 'echarts'

interface ProductivityData {
  name: string
  spend: number
  sales: number
  acos: number
  campaigns: number
  color: string
}

interface Props {
  data?: ProductivityData[]
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [
    { name: 'AI 托管', spend: 45000, sales: 180000, acos: 25, campaigns: 42, color: '#CA8A04' },
    { name: '策略与建议', spend: 28000, sales: 98000, acos: 28.6, campaigns: 15, color: '#D4AF37' },
    { name: '自动化规则 & 广告卡位', spend: 18000, sales: 72000, acos: 25, campaigns: 28, color: '#1C1917' },
    { name: '常规广告', spend: 35000, sales: 105000, acos: 33.3, campaigns: 65, color: '#78716C' }
  ]
})

const highlightedItem = ref<string | null>(null)

const totalSpend = computed(() => props.data.reduce((sum, item) => sum + item.spend, 0))

const legendData = computed(() => 
  props.data.map(item => ({
    ...item,
    percentage: ((item.spend / totalSpend.value) * 100).toFixed(1)
  }))
)

const chartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    backgroundColor: '#1C1917',
    borderColor: '#44403C',
    textStyle: {
      color: '#FAFAF9'
    },
    formatter: (params: any) => {
      const data = props.data.find(d => d.name === params.name)
      if (!data) return ''
      return `<div style="font-family: 'Cormorant Garamond', serif;">
        <div style="color: #D4AF37; font-weight: 600; margin-bottom: 4px;">${data.name}</div>
        <div>广告活动数: ${data.campaigns}</div>
        <div>花费: $${formatNumber(data.spend)} (${params.percent}%)</div>
        <div>销售额: $${formatNumber(data.sales)}</div>
        <div>ACOS: ${data.acos}%</div>
      </div>`
    }
  },
  series: [
    {
      type: 'pie',
      radius: ['50%', '80%'],
      center: ['50%', '50%'],
      avoidLabelOverlap: false,
      label: {
        show: false
      },
      emphasis: {
        scale: true,
        scaleSize: 8,
        itemStyle: {
          shadowBlur: 20,
          shadowColor: 'rgba(0, 0, 0, 0.2)'
        }
      },
      data: props.data.map(item => ({
        name: item.name,
        value: item.spend,
        itemStyle: {
          color: item.color,
          opacity: highlightedItem.value && highlightedItem.value !== item.name ? 0.3 : 1
        }
      }))
    }
  ]
}))

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

function highlightItem(name: string) {
  highlightedItem.value = name
}

function unhighlightItem() {
  highlightedItem.value = null
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.productivity-chart {
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $spacing-lg;

  .chart-header {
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
    }
  }

  .chart-body {
    display: flex;
    gap: $spacing-lg;

    .pie-section {
      flex: 0 0 40%;
      height: 220px;

      .chart {
        width: 100%;
        height: 100%;
      }
    }

    .legend-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: $spacing-sm;
      overflow-y: auto;

      .legend-item {
        display: flex;
        align-items: flex-start;
        gap: $spacing-sm;
        padding: $spacing-sm;
        border-radius: $radius-md;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover {
          background: rgba(212, 175, 55, 0.05);
        }

        .legend-color {
          width: 12px;
          height: 12px;
          border-radius: $radius-sm;
          flex-shrink: 0;
          margin-top: 4px;
        }

        .legend-content {
          flex: 1;

          .legend-name {
            font-family: $font-body;
            font-size: $text-sm;
            font-weight: 600;
            color: $color-text;
            margin-bottom: 2px;
          }

          .legend-values {
            display: flex;
            justify-content: space-between;
            font-size: $text-xs;
            color: $color-secondary;

            .percentage {
              color: $color-cta;
              font-weight: 600;
            }
          }

          .legend-metrics {
            display: flex;
            gap: $spacing-md;
            font-size: $text-xs;
            color: $color-secondary;
            margin-top: 2px;
          }
        }
      }
    }
  }
}
</style>

<template>
  <div class="hourly-orders-chart">
    <div class="chart-header">
      <div class="chart-title">
        <i class="chart-icon">⏰</i>
        <span>分时出单</span>
        <el-tooltip content="店铺内订单数按下单时间划分到0-23时" placement="top">
          <i class="info-icon">ⓘ</i>
        </el-tooltip>
      </div>
    </div>
    <div class="chart-body">
      <v-chart class="chart" :option="chartOption" autoresize />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import type { EChartsOption } from 'echarts'

interface Props {
  data?: number[]
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [
    120, 65, 45, 38, 55, 162, 298, 402, 510, 545, 
    568, 556, 542, 535, 548, 552, 612, 598, 545, 485,
    452, 328, 215, 178
  ]
})

const chartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#1C1917',
    borderColor: '#44403C',
    textStyle: {
      color: '#FAFAF9'
    },
    formatter: (params: any) => {
      const data = params[0]
      return `<div style="font-family: 'Cormorant Garamond', serif;">
        <div style="color: #D4AF37; font-weight: 600;">${data.name}:00</div>
        <div>订单数: <span style="color: #CA8A04; font-weight: 600;">${data.value}</span></div>
      </div>`
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: Array.from({ length: 24 }, (_, i) => i.toString()),
    axisLine: {
      lineStyle: {
        color: '#D6D3D1'
      }
    },
    axisTick: {
      show: false
    },
    axisLabel: {
      color: '#44403C',
      fontSize: 11,
      fontFamily: "'DM Sans', sans-serif"
    }
  },
  yAxis: {
    type: 'value',
    axisLine: {
      show: false
    },
    axisTick: {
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
      fontSize: 11,
      fontFamily: "'DM Sans', sans-serif"
    }
  },
  series: [
    {
      type: 'bar',
      data: props.data,
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#CA8A04' },
            { offset: 1, color: '#D4AF37' }
          ]
        },
        borderRadius: [4, 4, 0, 0]
      },
      emphasis: {
        itemStyle: {
          color: '#D4AF37'
        }
      },
      barWidth: '60%'
    }
  ]
}))
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.hourly-orders-chart {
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

      .info-icon {
        font-size: $text-sm;
        color: $color-secondary;
        cursor: help;
      }
    }
  }

  .chart-body {
    height: 280px;

    .chart {
      width: 100%;
      height: 100%;
    }
  }
}
</style>

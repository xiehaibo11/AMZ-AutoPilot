<template>
  <div class="weekday-analysis">
    <div class="chart-header">
      <div class="chart-title">
        <i class="chart-icon">📊</i>
        <span>周天分析</span>
      </div>
      <el-select v-model="displayMetric" size="small" class="metric-select">
        <el-option label="总销售额" value="sales" />
        <el-option label="总销量" value="units" />
      </el-select>
    </div>
    <div class="chart-body">
      <v-chart class="chart" :option="chartOption" autoresize />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import VChart from 'vue-echarts'
import type { EChartsOption } from 'echarts'

interface WeekdayData {
  day: string
  adSales: number
  organicSales: number
}

interface Props {
  data?: WeekdayData[]
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [
    { day: '周一', adSales: 15000, organicSales: 28000 },
    { day: '周二', adSales: 18000, organicSales: 32000 },
    { day: '周三', adSales: 16500, organicSales: 29000 },
    { day: '周四', adSales: 22000, organicSales: 35000 },
    { day: '周五', adSales: 19500, organicSales: 31000 },
    { day: '周六', adSales: 12000, organicSales: 22000 },
    { day: '周日', adSales: 14000, organicSales: 25000 }
  ]
})

const displayMetric = ref('sales')

const chartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#1C1917',
    borderColor: '#44403C',
    textStyle: {
      color: '#FAFAF9'
    },
    formatter: (params: any) => {
      const adData = params[0]
      const organicData = params[1]
      const total = adData.value + organicData.value
      return `<div style="font-family: 'Cormorant Garamond', serif;">
        <div style="color: #D4AF37; font-weight: 600; margin-bottom: 4px;">${adData.name}</div>
        <div style="display: flex; align-items: center; gap: 6px;">
          <span style="width: 8px; height: 8px; background: #CA8A04; border-radius: 50%;"></span>
          广告销售额: <span style="font-weight: 600;">$${adData.value.toLocaleString()}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 6px;">
          <span style="width: 8px; height: 8px; background: #D4AF37; border-radius: 50%;"></span>
          自然销售额: <span style="font-weight: 600;">$${organicData.value.toLocaleString()}</span>
        </div>
        <div style="margin-top: 4px; padding-top: 4px; border-top: 1px solid #44403C;">
          总计: <span style="color: #D4AF37; font-weight: 600;">$${total.toLocaleString()}</span>
        </div>
      </div>`
    }
  },
  legend: {
    data: ['广告销售额', '自然销售额'],
    bottom: 0,
    textStyle: {
      color: '#44403C',
      fontFamily: "'DM Sans', sans-serif"
    },
    itemStyle: {
      borderWidth: 0
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '15%',
    top: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: props.data.map(d => d.day),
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
      fontSize: 12,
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
      fontFamily: "'DM Sans', sans-serif",
      formatter: (value: number) => {
        if (value >= 1000) {
          return '$' + (value / 1000) + 'K'
        }
        return '$' + value
      }
    }
  },
  series: [
    {
      name: '广告销售额',
      type: 'bar',
      stack: 'total',
      data: props.data.map(d => d.adSales),
      itemStyle: {
        color: '#CA8A04',
        borderRadius: [0, 0, 0, 0]
      },
      barWidth: '50%'
    },
    {
      name: '自然销售额',
      type: 'bar',
      stack: 'total',
      data: props.data.map(d => d.organicSales),
      itemStyle: {
        color: '#D4AF37',
        borderRadius: [4, 4, 0, 0]
      },
      barWidth: '50%'
    }
  ]
}))
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.weekday-analysis {
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $spacing-lg;

  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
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

    .metric-select {
      width: 120px;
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

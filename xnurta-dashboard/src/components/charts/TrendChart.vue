<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import * as echarts from 'echarts'

interface SeriesData {
  name: string
  data: number[]
  color: string
}

interface Props {
  data: {
    xAxis: string[]
    series: SeriesData[]
  }
  height?: string
}

const props = withDefaults(defineProps<Props>(), {
  height: '300px'
})

const chartRef = ref<HTMLDivElement>()
let chartInstance: echarts.ECharts | null = null

// Chart Color Palette (黑金灰 - 禁止蓝紫红绿)
const colorPalette = [
  '#CA8A04', // 主金色
  '#1C1917', // 炭黑
  '#78716C', // 暖灰
  '#D4AF37', // 亮金
  '#44403C', // 石灰
  '#A16207'  // 深金
]

const chartOptions = computed(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#1C1917',
    borderColor: '#44403C',
    textStyle: {
      color: '#FAFAF9',
      fontFamily: 'Jost, sans-serif',
      fontSize: 13
    },
    axisPointer: {
      type: 'cross',
      crossStyle: {
        color: '#A8A29E'
      }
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
    data: props.data.xAxis,
    axisLine: {
      lineStyle: {
        color: '#D6D3D1'
      }
    },
    axisLabel: {
      color: '#78716C',
      fontFamily: 'Jost, sans-serif',
      fontSize: 12
    },
    axisTick: {
      show: false
    }
  },
  yAxis: props.data.series.map((series, index) => ({
    type: 'value',
    name: series.name,
    position: index === 0 ? 'left' : 'right',
    axisLine: {
      show: true,
      lineStyle: {
        color: series.color
      }
    },
    axisLabel: {
      color: '#78716C',
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: 11,
      formatter: (value: number) => {
        if (value >= 1000) {
          return `$${(value / 1000).toFixed(0)}k`
        }
        return `$${value}`
      }
    },
    splitLine: {
      lineStyle: {
        color: '#E7E5E4',
        type: 'dashed'
      }
    }
  })),
  series: props.data.series.map((series, index) => ({
    name: series.name,
    type: 'line',
    yAxisIndex: index,
    data: series.data,
    smooth: true,
    showSymbol: false,
    lineStyle: {
      width: 3,
      color: series.color
    },
    areaStyle: {
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: `${series.color}30` },
        { offset: 1, color: `${series.color}05` }
      ])
    },
    emphasis: {
      focus: 'series',
      itemStyle: {
        shadowBlur: 10,
        shadowColor: `${series.color}50`
      }
    }
  }))
}))

const initChart = () => {
  if (!chartRef.value) return
  
  chartInstance = echarts.init(chartRef.value)
  chartInstance.setOption(chartOptions.value)
}

const resizeChart = () => {
  chartInstance?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

watch(() => props.data, () => {
  chartInstance?.setOption(chartOptions.value)
}, { deep: true })
</script>

<template>
  <div 
    ref="chartRef" 
    class="trend-chart"
    :style="{ height }"
  ></div>
</template>

<style lang="scss" scoped>
.trend-chart {
  width: 100%;
}
</style>

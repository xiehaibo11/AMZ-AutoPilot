<template>
  <div class="keyword-recommendation">
    <!-- Header -->
    <div class="recommendation-header">
      <div class="header-left">
        <span class="header-icon">💡</span>
        <h3 class="header-title">关键词推荐</h3>
      </div>
      <div class="header-right">
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          format="YYYY-MM-DD"
        />
      </div>
    </div>

    <!-- ASIN Selector -->
    <div class="asin-selector">
      <span class="selector-label">ASIN</span>
      <el-input 
        v-model="selectedAsin" 
        placeholder="输入ASIN" 
        class="asin-input"
      >
        <template #append>
          <el-button @click="searchKeywords">搜索</el-button>
        </template>
      </el-input>
    </div>

    <!-- Source Filters -->
    <div class="source-filters">
      <div class="source-title">七大来源</div>
      <div class="source-cards">
        <div 
          v-for="source in sources" 
          :key="source.id" 
          class="source-card"
          :class="{ active: source.enabled }"
          @click="toggleSource(source)"
        >
          <el-checkbox v-model="source.enabled" @click.stop />
          <div class="source-icon">{{ source.icon }}</div>
          <span class="source-name">{{ source.name }}</span>
        </div>
      </div>
      <div class="source-actions">
        <el-button type="primary" size="small" @click="confirmSources">确定</el-button>
        <el-button size="small" @click="resetSources">重置</el-button>
      </div>
    </div>

    <!-- Results Summary -->
    <div class="results-summary">
      <span class="summary-text">
        共为您获取到 <span class="count">{{ totalKeywords }}</span> 个推荐关键词
      </span>
      <span class="update-info">
        数据更新周期: {{ updatePeriod }}
      </span>
    </div>

    <!-- Trend Chart -->
    <div class="trend-chart-section">
      <div class="chart-legend">
        <span class="legend-item current">
          <span class="legend-dot"></span>
          本周期
        </span>
        <span class="legend-item previous">
          <span class="legend-dot"></span>
          上周期
        </span>
      </div>
      <div class="chart-container" ref="chartRef"></div>
    </div>

    <!-- Keyword Table -->
    <div class="keyword-table">
      <div class="table-header">
        <el-checkbox v-model="selectAll" @change="toggleSelectAll" />
        <span class="col keyword">关键词</span>
        <span class="col source">来源</span>
        <span class="col sp-ads">SP已投放广告数</span>
        <span class="col sb-ads">SB已投放广告数</span>
        <span class="col aba">ABA排名 ▼</span>
        <span class="col click-share">点击集中度</span>
        <span class="col conv-share">转化集中度</span>
        <span class="col spend">广告历史花费</span>
        <span class="col sales">广告历史销售额</span>
        <span class="col acos">广告历史ACOS</span>
        <span class="col actions">操作</span>
      </div>
      
      <div 
        v-for="kw in keywords" 
        :key="kw.id" 
        class="table-row"
      >
        <el-checkbox v-model="kw.selected" />
        <span class="col keyword">
          <span class="keyword-text">{{ kw.keyword }}</span>
        </span>
        <span class="col source">
          <el-tag size="small" :type="getSourceType(kw.source)">
            {{ getSourceLabel(kw.source) }}
          </el-tag>
        </span>
        <span class="col sp-ads">
          <span :class="{ 'no-ads': kw.spAdsCount === 0 }">
            {{ kw.spAdsCount || '未投放' }}
          </span>
        </span>
        <span class="col sb-ads">
          <span :class="{ 'no-ads': kw.sbAdsCount === 0 }">
            {{ kw.sbAdsCount || '未投放' }}
          </span>
        </span>
        <span class="col aba">{{ formatNumber(kw.abaRank) }}</span>
        <span class="col click-share">{{ kw.clickShare ? kw.clickShare + '%' : '--' }}</span>
        <span class="col conv-share">{{ kw.convShare ? kw.convShare + '%' : '--' }}</span>
        <span class="col spend">${{ formatNumber(kw.spend) }}</span>
        <span class="col sales">${{ formatNumber(kw.sales) }}</span>
        <span class="col acos" :class="getAcosClass(kw.acos)">
          {{ kw.acos ? kw.acos + '%' : '--' }}
        </span>
        <span class="col actions">
          <el-button size="small" text type="primary" @click="addToLibrary(kw)">
            📚
          </el-button>
          <el-button size="small" text type="primary" @click="createAd(kw)">
            ➕
          </el-button>
        </span>
      </div>
    </div>

    <!-- Batch Actions -->
    <div v-if="selectedKeywords.length > 0" class="batch-actions">
      <span class="selected-count">已选中 {{ selectedKeywords.length }} 个关键词</span>
      <el-button type="primary" size="small" @click="batchAddToLibrary">
        添加到词库
      </el-button>
      <el-button size="small" @click="batchCreateAd">
        创建广告
      </el-button>
      <el-button size="small" @click="batchAddNegative">
        添加否定
      </el-button>
    </div>

    <!-- Pagination -->
    <div class="pagination-wrapper">
      <span class="total">共 {{ keywords.length }} 条</span>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[20, 50, 100]"
        layout="sizes, prev, pager, next"
        :total="keywords.length"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import * as echarts from 'echarts'

interface Source {
  id: string
  name: string
  icon: string
  enabled: boolean
}

interface Keyword {
  id: string
  keyword: string
  source: string
  spAdsCount: number
  sbAdsCount: number
  abaRank: number
  clickShare?: number
  convShare?: number
  spend: number
  sales: number
  acos?: number
  selected: boolean
}

const dateRange = ref<[Date, Date] | null>(null)
const selectedAsin = ref('B00NJ2M43M')
const selectAll = ref(false)
const currentPage = ref(1)
const pageSize = ref(50)
const chartRef = ref<HTMLElement | null>(null)

const sources = ref<Source[]>([
  { id: 'history', name: '历史高转化词', icon: '📊', enabled: true },
  { id: 'category', name: '品类词', icon: '📦', enabled: true },
  { id: 'competitor', name: '竞品高频词', icon: '🎯', enabled: true },
  { id: 'aba', name: 'ABA搜索词', icon: '🔍', enabled: false },
  { id: 'amazon', name: '亚马逊推荐词', icon: '⭐', enabled: true },
  { id: 'root', name: '词根拓词', icon: '🌳', enabled: true },
  { id: 'brand', name: '品牌词', icon: '👑', enabled: false }
])

const keywords = ref<Keyword[]>([
  { id: '1', keyword: 'wireless earbuds', source: 'history', spAdsCount: 5, sbAdsCount: 2, abaRank: 156, clickShare: 45, convShare: 38, spend: 2500, sales: 8500, acos: 29.4, selected: false },
  { id: '2', keyword: 'bluetooth earphones', source: 'category', spAdsCount: 3, sbAdsCount: 0, abaRank: 289, clickShare: 32, convShare: 28, spend: 1800, sales: 5200, acos: 34.6, selected: false },
  { id: '3', keyword: 'noise canceling earbuds', source: 'competitor', spAdsCount: 0, sbAdsCount: 0, abaRank: 512, clickShare: 18, convShare: 15, spend: 0, sales: 0, selected: false },
  { id: '4', keyword: 'wireless headphones', source: 'amazon', spAdsCount: 4, sbAdsCount: 1, abaRank: 98, clickShare: 52, convShare: 45, spend: 3200, sales: 12500, acos: 25.6, selected: false },
  { id: '5', keyword: 'true wireless earbuds', source: 'root', spAdsCount: 2, sbAdsCount: 0, abaRank: 234, clickShare: 28, convShare: 22, spend: 890, sales: 2800, acos: 31.8, selected: false }
])

const totalKeywords = computed(() => 203)
const updatePeriod = computed(() => '2023-10-15~2023-10-21 上周期: 2023-10-08~2023-10-14')

const selectedKeywords = computed(() => 
  keywords.value.filter(kw => kw.selected)
)

const formatNumber = (num: number) => {
  if (!num) return '--'
  return num.toLocaleString('en-US')
}

const getSourceType = (source: string) => {
  const types: Record<string, string> = {
    history: 'success',
    category: '',
    competitor: 'warning',
    aba: 'info',
    amazon: 'danger',
    root: '',
    brand: 'info'
  }
  return types[source] || ''
}

const getSourceLabel = (source: string) => {
  const labels: Record<string, string> = {
    history: '历史高转化',
    category: '品类词',
    competitor: '竞品高频',
    aba: 'ABA搜索',
    amazon: '亚马逊推荐',
    root: '词根拓词',
    brand: '品牌词'
  }
  return labels[source] || source
}

const getAcosClass = (acos: number | undefined) => {
  if (!acos) return ''
  if (acos < 25) return 'good'
  if (acos < 35) return 'warning'
  return 'bad'
}

const toggleSource = (source: Source) => {
  source.enabled = !source.enabled
}

const confirmSources = () => {
  console.log('Confirm sources:', sources.value.filter(s => s.enabled).map(s => s.id))
}

const resetSources = () => {
  sources.value.forEach(s => s.enabled = false)
}

const searchKeywords = () => {
  console.log('Search keywords for ASIN:', selectedAsin.value)
}

const toggleSelectAll = () => {
  keywords.value.forEach(kw => {
    kw.selected = selectAll.value
  })
}

const addToLibrary = (kw: Keyword) => {
  console.log('Add to library:', kw.keyword)
}

const createAd = (kw: Keyword) => {
  console.log('Create ad for:', kw.keyword)
}

const batchAddToLibrary = () => {
  console.log('Batch add to library:', selectedKeywords.value.map(k => k.keyword))
}

const batchCreateAd = () => {
  console.log('Batch create ad')
}

const batchAddNegative = () => {
  console.log('Batch add negative')
}

onMounted(() => {
  if (chartRef.value) {
    const chart = echarts.init(chartRef.value)
    chart.setOption({
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        top: '10%',
        containLabel: true
      },
      xAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: '#E5E7EB' } }
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: '#E5E7EB' } }
      },
      series: [
        {
          name: '本周期',
          type: 'line',
          smooth: true,
          data: [[0, 16], [1000, 50], [2000, 48], [3000, 26], [4000, 18], [5000, 16], [6000, 14], [7000, 13], [8000, 12], [9000, 11], [10000, 10]],
          lineStyle: { color: '#3B82F6' },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(59, 130, 246, 0.3)' },
              { offset: 1, color: 'rgba(59, 130, 246, 0.05)' }
            ])
          }
        },
        {
          name: '上周期',
          type: 'line',
          smooth: true,
          data: [[0, 14], [1000, 45], [2000, 50], [3000, 35], [4000, 22], [5000, 18], [6000, 15], [7000, 14], [8000, 13], [9000, 12], [10000, 11]],
          lineStyle: { color: '#F59E0B', type: 'dashed' }
        }
      ]
    })
  }
})
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.keyword-recommendation {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-6;
}

.recommendation-header {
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
}

.asin-selector {
  display: flex;
  align-items: center;
  gap: $space-4;
  margin-bottom: $space-6;
  
  .selector-label {
    font-size: $text-small;
    font-weight: 600;
    color: $color-secondary;
  }
  
  .asin-input {
    max-width: 400px;
  }
}

.source-filters {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-5;
  margin-bottom: $space-6;
  
  .source-title {
    font-size: $text-small;
    font-weight: 600;
    color: $color-error;
    margin-bottom: $space-4;
  }
  
  .source-cards {
    display: flex;
    flex-wrap: wrap;
    gap: $space-4;
    margin-bottom: $space-4;
  }
  
  .source-card {
    display: flex;
    align-items: center;
    gap: $space-2;
    padding: $space-3 $space-4;
    border: 2px solid $color-border;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: all 0.15s ease;
    
    &:hover {
      border-color: $color-gold;
    }
    
    &.active {
      border-color: $color-gold;
      background: rgba($color-gold, 0.05);
    }
    
    .source-icon {
      font-size: $text-h4;
    }
    
    .source-name {
      font-size: $text-small;
      font-weight: 500;
      color: $color-text;
    }
  }
  
  .source-actions {
    display: flex;
    gap: $space-3;
    
    .el-button--primary {
      background: $color-gold;
      border-color: $color-gold;
      
      &:hover {
        background: $color-gold-dark;
        border-color: $color-gold-dark;
      }
    }
  }
}

.results-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $space-4;
  
  .summary-text {
    font-size: $text-small;
    color: $color-text;
    
    .count {
      font-weight: 700;
      color: $color-gold;
    }
  }
  
  .update-info {
    font-size: $text-caption;
    color: $color-muted;
  }
}

.trend-chart-section {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-5;
  margin-bottom: $space-6;
  
  .chart-legend {
    display: flex;
    justify-content: flex-end;
    gap: $space-4;
    margin-bottom: $space-3;
    
    .legend-item {
      display: flex;
      align-items: center;
      gap: $space-2;
      font-size: $text-small;
      color: $color-secondary;
      
      .legend-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
      
      &.current .legend-dot {
        background: #3B82F6;
      }
      
      &.previous .legend-dot {
        background: #F59E0B;
      }
    }
  }
  
  .chart-container {
    height: 200px;
  }
}

.keyword-table {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  overflow: hidden;
  margin-bottom: $space-4;
  
  .table-header {
    display: flex;
    align-items: center;
    padding: $space-3 $space-4;
    background: $color-bg;
    border-bottom: 1px solid $color-border;
    gap: $space-2;
    
    .col {
      font-size: $text-caption;
      font-weight: 600;
      color: $color-secondary;
    }
  }
  
  .table-row {
    display: flex;
    align-items: center;
    padding: $space-3 $space-4;
    border-bottom: 1px solid $color-border;
    gap: $space-2;
    
    &:last-child {
      border-bottom: none;
    }
    
    &:hover {
      background: rgba($color-gold, 0.02);
    }
  }
  
  .col {
    font-size: $text-small;
    color: $color-text;
    
    &.keyword {
      flex: 1;
      min-width: 150px;
      
      .keyword-text {
        font-weight: 500;
      }
    }
    
    &.source {
      width: 100px;
    }
    
    &.sp-ads,
    &.sb-ads {
      width: 100px;
      text-align: center;
      
      .no-ads {
        color: $color-muted;
        font-size: $text-caption;
      }
    }
    
    &.aba {
      width: 80px;
      text-align: right;
    }
    
    &.click-share,
    &.conv-share {
      width: 80px;
      text-align: right;
    }
    
    &.spend,
    &.sales {
      width: 100px;
      text-align: right;
    }
    
    &.acos {
      width: 80px;
      text-align: right;
      
      &.good { color: $color-gold; }
      &.warning { color: $color-warning; }
      &.bad { color: $color-error; }
    }
    
    &.actions {
      width: 80px;
      display: flex;
      gap: $space-1;
    }
  }
}

.batch-actions {
  display: flex;
  align-items: center;
  gap: $space-3;
  padding: $space-4;
  background: rgba($color-gold, 0.05);
  border: 1px solid rgba($color-gold, 0.2);
  border-radius: $radius-lg;
  margin-bottom: $space-4;
  
  .selected-count {
    font-size: $text-small;
    font-weight: 600;
    color: $color-gold;
  }
  
  .el-button--primary {
    background: $color-gold;
    border-color: $color-gold;
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .total {
    font-size: $text-small;
    color: $color-secondary;
  }
}
</style>

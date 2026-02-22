<template>
  <div class="keyword-ranking">
    <div class="card-header">
      <div class="card-title">
        <i class="card-icon">🔑</i>
        <span>关键词榜单</span>
      </div>
      <div class="header-actions">
        <el-select v-model="selectedMetric" size="small" class="metric-select">
          <el-option label="花费" value="spend" />
          <el-option label="销售额" value="sales" />
          <el-option label="订单数" value="orders" />
          <el-option label="ACOS" value="acos" />
        </el-select>
        <el-button size="small" class="fullscreen-btn" @click="$emit('fullscreen')">
          ⛶
        </el-button>
      </div>
    </div>
    <div class="card-body">
      <div class="keyword-list">
        <div 
          v-for="(keyword, index) in sortedKeywords" 
          :key="keyword.keyword"
          class="keyword-item"
          @click="showKeywordDetail(keyword)"
        >
          <div class="keyword-rank">{{ index + 1 }}</div>
          <div class="keyword-info">
            <div class="keyword-text">{{ keyword.keyword }}</div>
            <div class="keyword-meta">
              <span class="match-types">
                <el-tag 
                  v-for="match in keyword.matchTypes" 
                  :key="match" 
                  size="small" 
                  :type="getMatchTypeTagType(match)"
                >
                  {{ match }}
                </el-tag>
              </span>
            </div>
          </div>
          <div class="keyword-metrics">
            <div class="metric-primary">
              {{ formatMetricValue(keyword[selectedMetric]) }}
            </div>
            <div class="metric-secondary">
              <span>点击: {{ formatNumber(keyword.clicks) }}</span>
              <span>转化率: {{ keyword.conversionRate }}%</span>
            </div>
          </div>
          <div class="keyword-change" :class="keyword.change >= 0 ? 'up' : 'down'">
            {{ keyword.change >= 0 ? '↑' : '↓' }} {{ Math.abs(keyword.change) }}%
          </div>
        </div>
      </div>
    </div>
    
    <!-- Keyword Detail Dialog -->
    <el-dialog 
      v-model="showDetailDialog" 
      :title="selectedKeyword?.keyword" 
      width="800px"
      class="keyword-detail-dialog"
    >
      <div v-if="selectedKeyword" class="detail-content">
        <div class="detail-summary">
          <div class="summary-item">
            <span class="label">总花费</span>
            <span class="value">${{ formatNumber(selectedKeyword.spend) }}</span>
          </div>
          <div class="summary-item">
            <span class="label">总销售额</span>
            <span class="value">${{ formatNumber(selectedKeyword.sales) }}</span>
          </div>
          <div class="summary-item">
            <span class="label">总订单数</span>
            <span class="value">{{ selectedKeyword.orders }}</span>
          </div>
          <div class="summary-item">
            <span class="label">ACOS</span>
            <span class="value">{{ selectedKeyword.acos }}%</span>
          </div>
        </div>
        <div class="detail-breakdown">
          <h4>各店铺/广告组明细</h4>
          <el-table :data="selectedKeyword.breakdown" stripe>
            <el-table-column prop="store" label="店铺" />
            <el-table-column prop="campaign" label="广告活动" />
            <el-table-column prop="matchType" label="匹配类型" width="100" />
            <el-table-column prop="spend" label="花费" width="100">
              <template #default="{ row }">
                ${{ formatNumber(row.spend) }}
              </template>
            </el-table-column>
            <el-table-column prop="sales" label="销售额" width="100">
              <template #default="{ row }">
                ${{ formatNumber(row.sales) }}
              </template>
            </el-table-column>
            <el-table-column prop="acos" label="ACOS" width="80">
              <template #default="{ row }">
                {{ row.acos }}%
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface KeywordBreakdown {
  store: string
  campaign: string
  matchType: string
  spend: number
  sales: number
  acos: number
}

interface KeywordData {
  keyword: string
  matchTypes: string[]
  spend: number
  sales: number
  orders: number
  clicks: number
  conversionRate: number
  acos: number
  change: number
  breakdown: KeywordBreakdown[]
}

interface Props {
  keywords?: KeywordData[]
}

const props = withDefaults(defineProps<Props>(), {
  keywords: () => [
    { 
      keyword: 'wireless earbuds', 
      matchTypes: ['精准', '广泛'], 
      spend: 15800, 
      sales: 52000, 
      orders: 520, 
      clicks: 4200, 
      conversionRate: 12.4, 
      acos: 30.4,
      change: 18.5,
      breakdown: [
        { store: 'US Store', campaign: 'SP-Main-Exact', matchType: '精准', spend: 8500, sales: 32000, acos: 26.6 },
        { store: 'US Store', campaign: 'SP-Main-Broad', matchType: '广泛', spend: 7300, sales: 20000, acos: 36.5 }
      ]
    },
    { 
      keyword: 'bluetooth headphones', 
      matchTypes: ['精准', '词组'], 
      spend: 12500, 
      sales: 48000, 
      orders: 480, 
      clicks: 3800, 
      conversionRate: 12.6, 
      acos: 26.0,
      change: 12.3,
      breakdown: []
    },
    { 
      keyword: 'noise cancelling earbuds', 
      matchTypes: ['精准'], 
      spend: 9800, 
      sales: 38000, 
      orders: 380, 
      clicks: 2900, 
      conversionRate: 13.1, 
      acos: 25.8,
      change: -5.2,
      breakdown: []
    },
    { 
      keyword: 'true wireless earbuds', 
      matchTypes: ['广泛'], 
      spend: 8500, 
      sales: 28000, 
      orders: 280, 
      clicks: 2500, 
      conversionRate: 11.2, 
      acos: 30.4,
      change: 8.7,
      breakdown: []
    },
    { 
      keyword: 'earbuds with microphone', 
      matchTypes: ['词组'], 
      spend: 6200, 
      sales: 22000, 
      orders: 220, 
      clicks: 1800, 
      conversionRate: 12.2, 
      acos: 28.2,
      change: 22.1,
      breakdown: []
    }
  ]
})

defineEmits(['fullscreen'])

const selectedMetric = ref('spend')
const showDetailDialog = ref(false)
const selectedKeyword = ref<KeywordData | null>(null)

const sortedKeywords = computed(() => {
  return [...props.keywords].sort((a, b) => {
    const aVal = a[selectedMetric.value as keyof KeywordData] as number
    const bVal = b[selectedMetric.value as keyof KeywordData] as number
    if (selectedMetric.value === 'acos') {
      return aVal - bVal // Lower ACOS is better
    }
    return bVal - aVal
  })
})

function formatMetricValue(value: number): string {
  if (selectedMetric.value === 'acos' || selectedMetric.value === 'conversionRate') {
    return value.toFixed(1) + '%'
  }
  if (selectedMetric.value === 'orders') {
    return value.toString()
  }
  return '$' + formatNumber(value)
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

function getMatchTypeTagType(matchType: string): '' | 'success' | 'warning' | 'info' {
  switch (matchType) {
    case '精准': return ''
    case '词组': return 'warning'
    case '广泛': return 'info'
    default: return 'info'
  }
}

function showKeywordDetail(keyword: KeywordData) {
  selectedKeyword.value = keyword
  showDetailDialog.value = true
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.keyword-ranking {
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $spacing-lg;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-lg;

    .card-title {
      display: flex;
      align-items: center;
      gap: $spacing-xs;
      font-family: $font-heading;
      font-size: $text-lg;
      font-weight: 600;
      color: $color-text;

      .card-icon {
        font-size: $text-xl;
      }
    }

    .header-actions {
      display: flex;
      gap: $spacing-sm;

      .metric-select {
        width: 100px;
      }

      .fullscreen-btn {
        padding: 5px 10px;
        border-color: $color-border;
        
        &:hover {
          border-color: $color-cta;
          color: $color-cta;
        }
      }
    }
  }

  .card-body {
    .keyword-list {
      display: flex;
      flex-direction: column;
      gap: $spacing-xs;

      .keyword-item {
        display: flex;
        align-items: center;
        gap: $spacing-md;
        padding: $spacing-sm $spacing-md;
        border-radius: $radius-md;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover {
          background: rgba(212, 175, 55, 0.05);
        }

        .keyword-rank {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: $radius-full;
          font-size: $text-xs;
          font-weight: 600;
          background: $color-border;
          color: $color-secondary;
          flex-shrink: 0;
        }

        &:first-child .keyword-rank {
          background: $color-cta;
          color: white;
        }

        .keyword-info {
          flex: 1;
          min-width: 0;

          .keyword-text {
            font-family: $font-body;
            font-size: $text-sm;
            font-weight: 500;
            color: $color-text;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .keyword-meta {
            margin-top: 4px;

            .match-types {
              display: flex;
              gap: 4px;

              :deep(.el-tag) {
                height: 18px;
                line-height: 16px;
                font-size: 10px;
                padding: 0 6px;
              }
            }
          }
        }

        .keyword-metrics {
          text-align: right;

          .metric-primary {
            font-family: $font-heading;
            font-size: $text-base;
            font-weight: 600;
            color: $color-text;
          }

          .metric-secondary {
            display: flex;
            gap: $spacing-sm;
            font-size: $text-xs;
            color: $color-secondary;
            margin-top: 2px;
          }
        }

        .keyword-change {
          flex: 0 0 50px;
          text-align: right;
          font-size: $text-xs;
          font-weight: 600;

          &.up { color: $color-accent; }
          &.down { color: $color-secondary; }
        }
      }
    }
  }
}

.keyword-detail-dialog {
  .detail-content {
    .detail-summary {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: $spacing-md;
      margin-bottom: $spacing-xl;

      .summary-item {
        text-align: center;
        padding: $spacing-md;
        background: rgba(212, 175, 55, 0.05);
        border-radius: $radius-md;

        .label {
          display: block;
          font-size: $text-sm;
          color: $color-secondary;
          margin-bottom: $spacing-xs;
        }

        .value {
          font-family: $font-heading;
          font-size: $text-xl;
          font-weight: 600;
          color: $color-text;
        }
      }
    }

    .detail-breakdown {
      h4 {
        font-family: $font-heading;
        font-size: $text-base;
        font-weight: 600;
        color: $color-text;
        margin-bottom: $spacing-md;
      }
    }
  }
}
</style>

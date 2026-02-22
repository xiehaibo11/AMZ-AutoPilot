<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  title: string
  type: 'campaign' | 'keyword'
}

const props = defineProps<Props>()

const selectedMetric = ref('spend')
const metrics = [
  { value: 'spend', label: '花费' },
  { value: 'sales', label: '销售额' },
  { value: 'orders', label: '订单数' },
  { value: 'acos', label: 'ACOS' }
]

// Mock Data
const campaignData = ref([
  { id: 1, name: 'SP-Brand Defense', type: 'SP', spend: 2580.00, sales: 8650.00, orders: 125, acos: 29.8 },
  { id: 2, name: 'SP-Auto Discovery', type: 'SP', spend: 1850.00, sales: 5420.00, orders: 89, acos: 34.1 },
  { id: 3, name: 'SB-Video Showcase', type: 'SB', spend: 1620.00, sales: 4890.00, orders: 72, acos: 33.1 },
  { id: 4, name: 'SD-Retargeting', type: 'SD', spend: 1280.00, sales: 3650.00, orders: 58, acos: 35.1 },
  { id: 5, name: 'SP-Competitor KW', type: 'SP', spend: 980.00, sales: 2180.00, orders: 35, acos: 45.0 }
])

const keywordData = ref([
  { id: 1, keyword: 'wireless headphones', match: 'exact', spend: 850.00, sales: 3250.00, orders: 45, acos: 26.2 },
  { id: 2, keyword: 'bluetooth earbuds', match: 'phrase', spend: 720.00, sales: 2580.00, orders: 38, acos: 27.9 },
  { id: 3, keyword: 'noise cancelling', match: 'broad', spend: 650.00, sales: 1980.00, orders: 32, acos: 32.8 },
  { id: 4, keyword: 'over ear headphones', match: 'exact', spend: 580.00, sales: 1650.00, orders: 28, acos: 35.2 },
  { id: 5, keyword: 'gaming headset', match: 'phrase', spend: 420.00, sales: 980.00, orders: 18, acos: 42.9 }
])

const displayData = computed(() => {
  return props.type === 'campaign' ? campaignData.value : keywordData.value
})

const getAdTypeClass = (type: string) => {
  switch (type) {
    case 'SP': return 'ad-type-sp'
    case 'SB': return 'ad-type-sb'
    case 'SD': return 'ad-type-sd'
    default: return ''
  }
}

const getMatchBadge = (match: string) => {
  switch (match) {
    case 'exact': return { label: '精准', class: 'match-exact' }
    case 'phrase': return { label: '词组', class: 'match-phrase' }
    case 'broad': return { label: '广泛', class: 'match-broad' }
    default: return { label: match, class: '' }
  }
}
</script>

<template>
  <div class="ad-ranking">
    <div class="card-header">
      <h3 class="card-title">{{ title }}</h3>
      <el-select v-model="selectedMetric" size="small" class="metric-select">
        <el-option
          v-for="m in metrics"
          :key="m.value"
          :label="m.label"
          :value="m.value"
        />
      </el-select>
    </div>
    
    <div class="ranking-list">
      <!-- Campaign Ranking -->
      <template v-if="type === 'campaign'">
        <div
          v-for="(item, index) in displayData"
          :key="item.id"
          class="ranking-item"
          :class="getAdTypeClass((item as any).type)"
        >
          <div class="rank-number">{{ index + 1 }}</div>
          <div class="item-info">
            <div class="item-name">{{ item.name }}</div>
            <div class="item-meta">
              <span class="ad-type-badge">{{ (item as any).type }}</span>
              <span class="item-stat">ACOS: {{ item.acos.toFixed(1) }}%</span>
            </div>
          </div>
          <div class="item-value">
            <template v-if="selectedMetric === 'spend'">
              ${{ item.spend.toLocaleString() }}
            </template>
            <template v-else-if="selectedMetric === 'sales'">
              ${{ item.sales.toLocaleString() }}
            </template>
            <template v-else-if="selectedMetric === 'orders'">
              {{ item.orders }}
            </template>
            <template v-else>
              {{ item.acos.toFixed(2) }}%
            </template>
          </div>
        </div>
      </template>
      
      <!-- Keyword Ranking -->
      <template v-else>
        <div
          v-for="(item, index) in displayData"
          :key="item.id"
          class="ranking-item"
        >
          <div class="rank-number">{{ index + 1 }}</div>
          <div class="item-info">
            <div class="item-name">{{ (item as any).keyword }}</div>
            <div class="item-meta">
              <span 
                class="match-badge" 
                :class="getMatchBadge((item as any).match).class"
              >
                {{ getMatchBadge((item as any).match).label }}
              </span>
              <span class="item-stat">ACOS: {{ item.acos.toFixed(1) }}%</span>
            </div>
          </div>
          <div class="item-value">
            <template v-if="selectedMetric === 'spend'">
              ${{ item.spend.toLocaleString() }}
            </template>
            <template v-else-if="selectedMetric === 'sales'">
              ${{ item.sales.toLocaleString() }}
            </template>
            <template v-else-if="selectedMetric === 'orders'">
              {{ item.orders }}
            </template>
            <template v-else>
              {{ item.acos.toFixed(2) }}%
            </template>
          </div>
        </div>
      </template>
    </div>
    
    <div class="card-footer">
      <el-button type="primary" text size="small">
        查看 TOP50 <el-icon class="el-icon--right"><ArrowRight /></el-icon>
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ad-ranking {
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

.metric-select {
  width: 100px;
}

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  background: var(--color-surface);
  border-radius: var(--radius-md);
  border-left: 4px solid transparent;
  transition: all 0.2s ease;
  cursor: pointer;
  
  &:hover {
    background: var(--color-muted);
  }
  
  &.ad-type-sp {
    border-left-color: var(--color-cta);
  }
  
  &.ad-type-sb {
    border-left-color: var(--color-primary);
  }
  
  &.ad-type-sd {
    border-left-color: var(--color-text-muted);
  }
}

.rank-number {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-muted);
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-secondary);
  
  .ranking-item:nth-child(1) & {
    background: var(--color-cta);
    color: white;
  }
  
  .ranking-item:nth-child(2) & {
    background: var(--color-secondary);
    color: white;
  }
  
  .ranking-item:nth-child(3) & {
    background: var(--color-text-muted);
    color: white;
  }
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: var(--space-1);
}

.item-meta {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.ad-type-badge {
  padding: 2px 6px;
  background: rgba(202, 138, 4, 0.15);
  border-radius: var(--radius-sm);
  font-size: 10px;
  font-weight: 700;
  color: var(--color-cta);
}

.match-badge {
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  font-size: 10px;
  font-weight: 600;
  
  &.match-exact {
    background: rgba(202, 138, 4, 0.15);
    color: var(--color-cta);
  }
  
  &.match-phrase {
    background: var(--color-muted);
    color: var(--color-text-secondary);
  }
  
  &.match-broad {
    background: var(--color-surface);
    color: var(--color-text-muted);
  }
}

.item-stat {
  font-size: 12px;
  color: var(--color-text-muted);
}

.item-value {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  text-align: right;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border-subtle);
}
</style>

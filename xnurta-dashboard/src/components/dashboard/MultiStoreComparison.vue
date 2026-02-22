<template>
  <div class="multi-store-comparison">
    <div class="card-header">
      <div class="card-title">
        <i class="card-icon">🏪</i>
        <span>多店铺对比</span>
      </div>
      <el-select v-model="selectedMetric" size="small" class="metric-select">
        <el-option label="总销售额" value="totalSales" />
        <el-option label="总销量" value="totalUnits" />
        <el-option label="广告销售额" value="adSales" />
        <el-option label="平均 TACOS" value="tacos" />
        <el-option label="平均 ACOS" value="acos" />
      </el-select>
    </div>
    <div class="card-body">
      <div class="store-list">
        <div 
          v-for="(store, index) in sortedStores" 
          :key="store.id"
          class="store-item"
        >
          <div class="store-rank">{{ index + 1 }}</div>
          <div class="store-info">
            <div class="store-name">
              <span class="country-flag">{{ store.flag }}</span>
              {{ store.name }}
            </div>
            <div class="store-marketplace">{{ store.marketplace }}</div>
          </div>
          <div class="store-metric">
            <div class="metric-value">
              {{ formatMetricValue(store[selectedMetric]) }}
            </div>
            <div class="metric-bar">
              <div 
                class="bar-fill" 
                :style="{ width: getBarWidth(store[selectedMetric]) + '%' }"
              ></div>
            </div>
          </div>
          <div class="store-change" :class="store.change >= 0 ? 'up' : 'down'">
            {{ store.change >= 0 ? '↑' : '↓' }} {{ Math.abs(store.change) }}%
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface StoreData {
  id: string
  name: string
  marketplace: string
  flag: string
  totalSales: number
  totalUnits: number
  adSales: number
  tacos: number
  acos: number
  change: number
}

interface Props {
  stores?: StoreData[]
}

const props = withDefaults(defineProps<Props>(), {
  stores: () => [
    { id: '1', name: 'US Store', marketplace: 'Amazon.com', flag: '🇺🇸', totalSales: 12500000, totalUnits: 85000, adSales: 4200000, tacos: 9.5, acos: 18.2, change: 15.3 },
    { id: '2', name: 'UK Store', marketplace: 'Amazon.co.uk', flag: '🇬🇧', totalSales: 4800000, totalUnits: 32000, adSales: 1680000, tacos: 12.1, acos: 22.5, change: 8.7 },
    { id: '3', name: 'DE Store', marketplace: 'Amazon.de', flag: '🇩🇪', totalSales: 3200000, totalUnits: 21000, adSales: 1120000, tacos: 10.8, acos: 19.8, change: -2.3 },
    { id: '4', name: 'JP Store', marketplace: 'Amazon.co.jp', flag: '🇯🇵', totalSales: 2100000, totalUnits: 15000, adSales: 840000, tacos: 14.2, acos: 25.3, change: 22.1 },
    { id: '5', name: 'CA Store', marketplace: 'Amazon.ca', flag: '🇨🇦', totalSales: 1650000, totalUnits: 11000, adSales: 578000, tacos: 11.5, acos: 21.0, change: 5.8 }
  ]
})

const selectedMetric = ref('totalSales')

const sortedStores = computed(() => {
  return [...props.stores].sort((a, b) => {
    const aVal = a[selectedMetric.value as keyof StoreData] as number
    const bVal = b[selectedMetric.value as keyof StoreData] as number
    // For TACOS/ACOS, lower is better, so reverse sort
    if (selectedMetric.value === 'tacos' || selectedMetric.value === 'acos') {
      return aVal - bVal
    }
    return bVal - aVal
  }).slice(0, 5)
})

const maxValue = computed(() => {
  const values = sortedStores.value.map(s => s[selectedMetric.value as keyof StoreData] as number)
  return Math.max(...values)
})

function formatMetricValue(value: number): string {
  if (selectedMetric.value === 'tacos' || selectedMetric.value === 'acos') {
    return value.toFixed(1) + '%'
  }
  if (selectedMetric.value === 'totalUnits') {
    if (value >= 1000) {
      return (value / 1000).toFixed(1) + 'K'
    }
    return value.toString()
  }
  // Currency values
  if (value >= 1000000) {
    return '$' + (value / 1000000).toFixed(2) + 'M'
  }
  if (value >= 1000) {
    return '$' + (value / 1000).toFixed(1) + 'K'
  }
  return '$' + value.toFixed(2)
}

function getBarWidth(value: number): number {
  return (value / maxValue.value) * 100
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.multi-store-comparison {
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

    .metric-select {
      width: 140px;
    }
  }

  .card-body {
    .store-list {
      display: flex;
      flex-direction: column;
      gap: $spacing-sm;

      .store-item {
        display: flex;
        align-items: center;
        gap: $spacing-md;
        padding: $spacing-sm $spacing-md;
        border-radius: $radius-md;
        transition: all 0.2s ease;

        &:hover {
          background: rgba(212, 175, 55, 0.03);
        }

        &:first-child {
          .store-rank {
            background: linear-gradient(135deg, $color-cta 0%, $color-accent 100%);
            color: white;
          }
        }

        &:nth-child(2) {
          .store-rank {
            background: linear-gradient(135deg, $color-secondary 0%, #57534E 100%);
            color: white;
          }
        }

        &:nth-child(3) {
          .store-rank {
            background: linear-gradient(135deg, #A16207 0%, #78716C 100%);
            color: white;
          }
        }

        .store-rank {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: $radius-full;
          font-family: $font-body;
          font-size: $text-sm;
          font-weight: 600;
          background: $color-border;
          color: $color-secondary;
          flex-shrink: 0;
        }

        .store-info {
          flex: 0 0 160px;

          .store-name {
            display: flex;
            align-items: center;
            gap: $spacing-xs;
            font-family: $font-body;
            font-size: $text-sm;
            font-weight: 600;
            color: $color-text;

            .country-flag {
              font-size: $text-base;
            }
          }

          .store-marketplace {
            font-size: $text-xs;
            color: $color-secondary;
            margin-top: 2px;
          }
        }

        .store-metric {
          flex: 1;

          .metric-value {
            font-family: $font-heading;
            font-size: $text-base;
            font-weight: 600;
            color: $color-text;
            margin-bottom: 4px;
          }

          .metric-bar {
            height: 6px;
            background: $color-border;
            border-radius: $radius-full;
            overflow: hidden;

            .bar-fill {
              height: 100%;
              background: linear-gradient(90deg, $color-cta 0%, $color-accent 100%);
              border-radius: $radius-full;
              transition: width 0.3s ease;
            }
          }
        }

        .store-change {
          flex: 0 0 60px;
          text-align: right;
          font-size: $text-sm;
          font-weight: 600;

          &.up {
            color: $color-accent;
          }

          &.down {
            color: $color-secondary;
          }
        }
      }
    }
  }
}
</style>

<template>
  <div class="conversion-efficiency">
    <div class="card-header">
      <div class="card-title">
        <i class="card-icon">🎯</i>
        <span>转化效率</span>
      </div>
      <el-select v-model="selectedAdType" size="small" class="ad-type-select">
        <el-option label="全部广告类型" value="all" />
        <el-option label="SP 商品推广" value="SP" />
        <el-option label="SB 品牌推广" value="SB" />
        <el-option label="SD 展示推广" value="SD" />
      </el-select>
    </div>
    <div class="card-body">
      <div class="metrics-flow">
        <!-- 曝光量 -->
        <div class="flow-item">
          <div class="flow-icon impressions">👁️</div>
          <div class="flow-content">
            <div class="flow-value">{{ formatNumber(data.impressions) }}</div>
            <div class="flow-label">曝光量</div>
            <div class="flow-change" :class="data.impressionsChange >= 0 ? 'up' : 'down'">
              {{ data.impressionsChange >= 0 ? '↑' : '↓' }} {{ Math.abs(data.impressionsChange) }}%
            </div>
          </div>
        </div>
        
        <div class="flow-arrow">→</div>
        
        <!-- 点击量 -->
        <div class="flow-item">
          <div class="flow-icon clicks">👆</div>
          <div class="flow-content">
            <div class="flow-value">{{ formatNumber(data.clicks) }}</div>
            <div class="flow-label">点击量</div>
            <div class="flow-change" :class="data.clicksChange >= 0 ? 'up' : 'down'">
              {{ data.clicksChange >= 0 ? '↑' : '↓' }} {{ Math.abs(data.clicksChange) }}%
            </div>
          </div>
          <div class="flow-rate">
            <span class="rate-label">点击率</span>
            <span class="rate-value">{{ data.ctr }}%</span>
          </div>
        </div>
        
        <div class="flow-arrow">→</div>
        
        <!-- 订单数 -->
        <div class="flow-item">
          <div class="flow-icon orders">📦</div>
          <div class="flow-content">
            <div class="flow-value">{{ formatNumber(data.orders) }}</div>
            <div class="flow-label">广告订单数</div>
            <div class="flow-change" :class="data.ordersChange >= 0 ? 'up' : 'down'">
              {{ data.ordersChange >= 0 ? '↑' : '↓' }} {{ Math.abs(data.ordersChange) }}%
            </div>
          </div>
          <div class="flow-rate">
            <span class="rate-label">转化率</span>
            <span class="rate-value highlight">{{ data.conversionRate }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface ConversionData {
  impressions: number
  impressionsChange: number
  clicks: number
  clicksChange: number
  ctr: number
  orders: number
  ordersChange: number
  conversionRate: number
}

interface Props {
  data?: ConversionData
}

const props = withDefaults(defineProps<Props>(), {
  data: () => ({
    impressions: 498160963,
    impressionsChange: 12.5,
    clicks: 1650054,
    clicksChange: 8.2,
    ctr: 0.33,
    orders: 347146,
    ordersChange: 15.3,
    conversionRate: 21.04
  })
})

const selectedAdType = ref('all')

function formatNumber(num: number): string {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(2) + 'B'
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.conversion-efficiency {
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

    .ad-type-select {
      width: 140px;
    }
  }

  .card-body {
    .metrics-flow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: $spacing-md;

      @media (max-width: 768px) {
        flex-direction: column;
        
        .flow-arrow {
          transform: rotate(90deg);
        }
      }

      .flow-arrow {
        color: $color-border;
        font-size: $text-2xl;
        font-weight: 300;
      }

      .flow-item {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: $spacing-md;
        background: linear-gradient(135deg, rgba(28, 25, 23, 0.02) 0%, rgba(212, 175, 55, 0.03) 100%);
        border: 1px solid $color-border;
        border-radius: $radius-md;
        position: relative;

        .flow-icon {
          font-size: $text-3xl;
          margin-bottom: $spacing-sm;

          &.impressions { filter: grayscale(0.3); }
          &.clicks { filter: grayscale(0.2); }
          &.orders { filter: grayscale(0); }
        }

        .flow-content {
          .flow-value {
            font-family: $font-heading;
            font-size: $text-xl;
            font-weight: 700;
            color: $color-text;
          }

          .flow-label {
            font-size: $text-sm;
            color: $color-secondary;
            margin: $spacing-xs 0;
          }

          .flow-change {
            font-size: $text-xs;
            font-weight: 600;
            padding: 2px 8px;
            border-radius: $radius-sm;

            &.up {
              color: $color-accent;
              background: rgba(212, 175, 55, 0.1);
            }

            &.down {
              color: $color-secondary;
              background: rgba(87, 83, 78, 0.1);
            }
          }
        }

        .flow-rate {
          position: absolute;
          bottom: -12px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: $spacing-xs;
          padding: 4px 12px;
          background: $color-primary;
          border-radius: $radius-full;
          white-space: nowrap;

          .rate-label {
            font-size: $text-xs;
            color: rgba(255, 255, 255, 0.7);
          }

          .rate-value {
            font-size: $text-xs;
            font-weight: 600;
            color: $color-background;

            &.highlight {
              color: $color-accent;
            }
          }
        }
      }
    }
  }
}
</style>

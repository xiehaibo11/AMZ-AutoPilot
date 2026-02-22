<template>
  <div class="channel-analysis">
    <div class="card-header">
      <div class="card-title">
        <i class="card-icon">📈</i>
        <span>全渠道分析</span>
      </div>
    </div>
    <div class="card-body">
      <div class="channel-grid">
        <!-- 总销售额 -->
        <div class="channel-item total">
          <div class="channel-label">总销售额</div>
          <div class="channel-value">${{ formatNumber(totalSales) }}</div>
        </div>
        
        <!-- SP 广告 -->
        <div class="channel-item">
          <div class="channel-label">
            <span class="ad-type-tag sp">SP</span>
            商品推广
          </div>
          <div class="channel-metrics">
            <div class="metric">
              <span class="metric-label">销售额</span>
              <span class="metric-value">${{ formatNumber(spData.sales) }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">花费</span>
              <span class="metric-value">${{ formatNumber(spData.spend) }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">ACOS</span>
              <span class="metric-value" :class="getAcosClass(spData.acos)">{{ spData.acos }}%</span>
            </div>
          </div>
        </div>
        
        <!-- SB 广告 -->
        <div class="channel-item">
          <div class="channel-label">
            <span class="ad-type-tag sb">SB</span>
            品牌推广
          </div>
          <div class="channel-metrics">
            <div class="metric">
              <span class="metric-label">销售额</span>
              <span class="metric-value">${{ formatNumber(sbData.sales) }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">花费</span>
              <span class="metric-value">${{ formatNumber(sbData.spend) }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">ACOS</span>
              <span class="metric-value" :class="getAcosClass(sbData.acos)">{{ sbData.acos }}%</span>
            </div>
          </div>
        </div>
        
        <!-- SD 广告 -->
        <div class="channel-item">
          <div class="channel-label">
            <span class="ad-type-tag sd">SD</span>
            展示推广
          </div>
          <div class="channel-metrics">
            <div class="metric">
              <span class="metric-label">销售额</span>
              <span class="metric-value">${{ formatNumber(sdData.sales) }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">花费</span>
              <span class="metric-value">${{ formatNumber(sdData.spend) }}</span>
            </div>
            <div class="metric">
              <span class="metric-label">ACOS</span>
              <span class="metric-value" :class="getAcosClass(sdData.acos)">{{ sdData.acos }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface AdTypeData {
  sales: number
  spend: number
  acos: number
}

interface Props {
  totalSales?: number
  spData?: AdTypeData
  sbData?: AdTypeData
  sdData?: AdTypeData
}

const props = withDefaults(defineProps<Props>(), {
  totalSales: 24253435.50,
  spData: () => ({ sales: 8500000, spend: 1200000, acos: 14.1 }),
  sbData: () => ({ sales: 1200000, spend: 380000, acos: 31.7 }),
  sdData: () => ({ sales: 839333, spend: 218258, acos: 26.0 })
})

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toFixed(2)
}

function getAcosClass(acos: number): string {
  if (acos < 20) return 'good'
  if (acos < 35) return 'normal'
  return 'warning'
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.channel-analysis {
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $spacing-lg;

  .card-header {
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
  }

  .card-body {
    .channel-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: $spacing-md;

      @media (max-width: 1200px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }

      .channel-item {
        background: linear-gradient(135deg, rgba(28, 25, 23, 0.02) 0%, rgba(212, 175, 55, 0.03) 100%);
        border: 1px solid $color-border;
        border-radius: $radius-md;
        padding: $spacing-md;

        &.total {
          background: linear-gradient(135deg, $color-primary 0%, #2D2926 100%);
          border-color: $color-primary;
          
          .channel-label {
            color: rgba(255, 255, 255, 0.7);
          }

          .channel-value {
            color: $color-accent;
            font-size: $text-2xl;
            font-weight: 700;
          }
        }

        .channel-label {
          display: flex;
          align-items: center;
          gap: $spacing-xs;
          font-size: $text-sm;
          color: $color-secondary;
          margin-bottom: $spacing-sm;

          .ad-type-tag {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 2px 6px;
            border-radius: $radius-sm;
            font-size: $text-xs;
            font-weight: 600;
            color: white;

            &.sp { background: $color-cta; }
            &.sb { background: $color-primary; }
            &.sd { background: $color-secondary; }
          }
        }

        .channel-value {
          font-family: $font-heading;
          font-size: $text-xl;
          font-weight: 600;
          color: $color-text;
        }

        .channel-metrics {
          display: flex;
          flex-direction: column;
          gap: $spacing-xs;

          .metric {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .metric-label {
              font-size: $text-xs;
              color: $color-secondary;
            }

            .metric-value {
              font-family: $font-body;
              font-size: $text-sm;
              font-weight: 600;
              color: $color-text;

              &.good { color: $color-accent; }
              &.normal { color: $color-cta; }
              &.warning { color: $color-secondary; }
            }
          }
        }
      }
    }
  }
}
</style>

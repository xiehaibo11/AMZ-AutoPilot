<template>
  <div class="new-to-brand">
    <div class="card-header">
      <div class="card-title">
        <i class="card-icon">✨</i>
        <span>品牌新客</span>
      </div>
      <el-tooltip content="统计 SB、SD 广告的 NewtoBrand 数据" placement="top">
        <i class="info-icon">ⓘ</i>
      </el-tooltip>
    </div>
    <div class="card-body">
      <div class="metrics-grid">
        <!-- 新客销售额 -->
        <div class="metric-card primary">
          <div class="metric-icon">💰</div>
          <div class="metric-content">
            <div class="metric-label">新客销售额</div>
            <div class="metric-value">${{ formatNumber(data.newCustomerSales) }}</div>
            <div class="metric-ratio">
              <span class="ratio-label">占比</span>
              <span class="ratio-value">{{ data.newCustomerSalesRatio }}%</span>
            </div>
          </div>
          <div class="metric-change" :class="data.salesChange >= 0 ? 'up' : 'down'">
            {{ data.salesChange >= 0 ? '↑' : '↓' }} {{ Math.abs(data.salesChange) }}%
          </div>
        </div>

        <!-- 新客订单数 -->
        <div class="metric-card">
          <div class="metric-icon">📦</div>
          <div class="metric-content">
            <div class="metric-label">新客订单数</div>
            <div class="metric-value">{{ formatNumber(data.newCustomerOrders) }}</div>
            <div class="metric-ratio">
              <span class="ratio-label">占比</span>
              <span class="ratio-value">{{ data.newCustomerOrdersRatio }}%</span>
            </div>
          </div>
          <div class="metric-change" :class="data.ordersChange >= 0 ? 'up' : 'down'">
            {{ data.ordersChange >= 0 ? '↑' : '↓' }} {{ Math.abs(data.ordersChange) }}%
          </div>
        </div>

        <!-- 新客销量 -->
        <div class="metric-card">
          <div class="metric-icon">📊</div>
          <div class="metric-content">
            <div class="metric-label">新客销量</div>
            <div class="metric-value">{{ formatNumber(data.newCustomerUnits) }}</div>
            <div class="metric-ratio">
              <span class="ratio-label">占比</span>
              <span class="ratio-value">{{ data.newCustomerUnitsRatio }}%</span>
            </div>
          </div>
          <div class="metric-change" :class="data.unitsChange >= 0 ? 'up' : 'down'">
            {{ data.unitsChange >= 0 ? '↑' : '↓' }} {{ Math.abs(data.unitsChange) }}%
          </div>
        </div>
      </div>

      <!-- 广告类型分布 -->
      <div class="ad-type-breakdown">
        <div class="breakdown-title">广告类型分布</div>
        <div class="breakdown-chart">
          <div class="chart-bar">
            <div 
              class="bar-segment sb" 
              :style="{ width: data.sbRatio + '%' }"
              :title="'SB: ' + data.sbRatio + '%'"
            >
              <span v-if="data.sbRatio > 15">SB {{ data.sbRatio }}%</span>
            </div>
            <div 
              class="bar-segment sd" 
              :style="{ width: data.sdRatio + '%' }"
              :title="'SD: ' + data.sdRatio + '%'"
            >
              <span v-if="data.sdRatio > 15">SD {{ data.sdRatio }}%</span>
            </div>
          </div>
          <div class="chart-legend">
            <div class="legend-item">
              <span class="legend-color sb"></span>
              <span class="legend-label">品牌推广 (SB)</span>
              <span class="legend-value">${{ formatNumber(data.sbNewCustomerSales) }}</span>
            </div>
            <div class="legend-item">
              <span class="legend-color sd"></span>
              <span class="legend-label">展示推广 (SD)</span>
              <span class="legend-value">${{ formatNumber(data.sdNewCustomerSales) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface NewToBrandData {
  newCustomerSales: number
  newCustomerSalesRatio: number
  salesChange: number
  newCustomerOrders: number
  newCustomerOrdersRatio: number
  ordersChange: number
  newCustomerUnits: number
  newCustomerUnitsRatio: number
  unitsChange: number
  sbRatio: number
  sdRatio: number
  sbNewCustomerSales: number
  sdNewCustomerSales: number
}

interface Props {
  data?: NewToBrandData
}

const props = withDefaults(defineProps<Props>(), {
  data: () => ({
    newCustomerSales: 2850000,
    newCustomerSalesRatio: 42.5,
    salesChange: 18.3,
    newCustomerOrders: 28500,
    newCustomerOrdersRatio: 38.2,
    ordersChange: 12.8,
    newCustomerUnits: 35200,
    newCustomerUnitsRatio: 40.1,
    unitsChange: 15.5,
    sbRatio: 65,
    sdRatio: 35,
    sbNewCustomerSales: 1852500,
    sdNewCustomerSales: 997500
  })
})

function formatNumber(num: number): string {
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

.new-to-brand {
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $spacing-lg;

  .card-header {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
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

    .info-icon {
      font-size: $text-sm;
      color: $color-secondary;
      cursor: help;
    }
  }

  .card-body {
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: $spacing-md;
      margin-bottom: $spacing-lg;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }

      .metric-card {
        display: flex;
        align-items: flex-start;
        gap: $spacing-sm;
        padding: $spacing-md;
        background: linear-gradient(135deg, rgba(28, 25, 23, 0.02) 0%, rgba(212, 175, 55, 0.03) 100%);
        border: 1px solid $color-border;
        border-radius: $radius-md;
        position: relative;

        &.primary {
          background: linear-gradient(135deg, $color-primary 0%, #2D2926 100%);
          border-color: $color-primary;

          .metric-content {
            .metric-label {
              color: rgba(255, 255, 255, 0.7);
            }

            .metric-value {
              color: $color-accent;
            }

            .metric-ratio {
              .ratio-label {
                color: rgba(255, 255, 255, 0.5);
              }

              .ratio-value {
                color: $color-cta;
              }
            }
          }

          .metric-change {
            &.up {
              color: $color-accent;
              background: rgba(212, 175, 55, 0.2);
            }

            &.down {
              color: rgba(255, 255, 255, 0.6);
              background: rgba(255, 255, 255, 0.1);
            }
          }
        }

        .metric-icon {
          font-size: $text-2xl;
          flex-shrink: 0;
        }

        .metric-content {
          flex: 1;

          .metric-label {
            font-size: $text-sm;
            color: $color-secondary;
            margin-bottom: $spacing-xs;
          }

          .metric-value {
            font-family: $font-heading;
            font-size: $text-xl;
            font-weight: 700;
            color: $color-text;
          }

          .metric-ratio {
            display: flex;
            align-items: center;
            gap: $spacing-xs;
            margin-top: $spacing-xs;

            .ratio-label {
              font-size: $text-xs;
              color: $color-secondary;
            }

            .ratio-value {
              font-size: $text-sm;
              font-weight: 600;
              color: $color-cta;
            }
          }
        }

        .metric-change {
          position: absolute;
          top: $spacing-sm;
          right: $spacing-sm;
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
    }

    .ad-type-breakdown {
      .breakdown-title {
        font-family: $font-body;
        font-size: $text-sm;
        font-weight: 600;
        color: $color-text;
        margin-bottom: $spacing-sm;
      }

      .breakdown-chart {
        .chart-bar {
          display: flex;
          height: 24px;
          border-radius: $radius-md;
          overflow: hidden;
          margin-bottom: $spacing-sm;

          .bar-segment {
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: $text-xs;
            font-weight: 600;
            color: white;
            transition: all 0.3s ease;

            &.sb {
              background: $color-primary;
            }

            &.sd {
              background: $color-cta;
            }
          }
        }

        .chart-legend {
          display: flex;
          gap: $spacing-lg;

          .legend-item {
            display: flex;
            align-items: center;
            gap: $spacing-xs;

            .legend-color {
              width: 12px;
              height: 12px;
              border-radius: $radius-sm;

              &.sb { background: $color-primary; }
              &.sd { background: $color-cta; }
            }

            .legend-label {
              font-size: $text-xs;
              color: $color-secondary;
            }

            .legend-value {
              font-size: $text-sm;
              font-weight: 600;
              color: $color-text;
            }
          }
        }
      }
    }
  }
}
</style>

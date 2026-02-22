<script setup lang="ts">
import { ref, computed } from 'vue'
import KpiCard from '@/components/dashboard/KpiCard.vue'
import SalesOverview from '@/components/dashboard/SalesOverview.vue'
import CoreFocus from '@/components/dashboard/CoreFocus.vue'
import AdRanking from '@/components/dashboard/AdRanking.vue'
import TrendChart from '@/components/charts/TrendChart.vue'
import HourlyOrdersChart from '@/components/dashboard/HourlyOrdersChart.vue'
import WeekdayAnalysis from '@/components/dashboard/WeekdayAnalysis.vue'
import ProductivityChart from '@/components/dashboard/ProductivityChart.vue'
import ChannelAnalysis from '@/components/dashboard/ChannelAnalysis.vue'
import ConversionEfficiency from '@/components/dashboard/ConversionEfficiency.vue'
import MultiStoreComparison from '@/components/dashboard/MultiStoreComparison.vue'
import KeywordRanking from '@/components/dashboard/KeywordRanking.vue'
import NewToBrand from '@/components/dashboard/NewToBrand.vue'
import ScatterChart from '@/components/charts/ScatterChart.vue'
import DataSyncStatus from '@/components/common/DataSyncStatus.vue'
import PreferencesDialog from '@/components/common/PreferencesDialog.vue'

// KPI Data (Mock)
const kpiData = ref([
  { 
    id: 'total-sales',
    label: '总销售额', 
    value: 125680.50, 
    format: 'currency',
    trend: 12.5, 
    trendType: 'up' as const,
    icon: 'Money'
  },
  { 
    id: 'ad-spend',
    label: '广告花费', 
    value: 18450.00, 
    format: 'currency',
    trend: 8.2, 
    trendType: 'up' as const,
    icon: 'Promotion'
  },
  { 
    id: 'ad-sales',
    label: '广告销售额', 
    value: 45680.00, 
    format: 'currency',
    trend: 15.8, 
    trendType: 'up' as const,
    icon: 'ShoppingCart'
  },
  { 
    id: 'orders',
    label: '广告订单数', 
    value: 1256, 
    format: 'number',
    trend: 5.3, 
    trendType: 'up' as const,
    icon: 'Box'
  },
  { 
    id: 'tacos',
    label: 'TACOS', 
    value: 14.68, 
    format: 'percent',
    trend: -2.1, 
    trendType: 'down' as const,
    icon: 'TrendCharts'
  },
  { 
    id: 'acos',
    label: 'ACOS', 
    value: 40.39, 
    format: 'percent',
    trend: -3.5, 
    trendType: 'down' as const,
    icon: 'DataLine'
  }
])

// Hourly Orders Data (24 hours)
const hourlyOrdersData = ref([
  120, 65, 45, 38, 55, 162, 298, 402, 510, 545, 
  568, 556, 542, 535, 548, 552, 612, 598, 545, 485,
  452, 328, 215, 178
])

// Weekday Analysis Data
const weekdayData = ref([
  { day: '周日', adSales: 5500, organicSales: 13000 },
  { day: '周一', adSales: 7200, organicSales: 14800 },
  { day: '周二', adSales: 8000, organicSales: 16500 },
  { day: '周三', adSales: 8500, organicSales: 16500 },
  { day: '周四', adSales: 9000, organicSales: 17500 },
  { day: '周五', adSales: 9800, organicSales: 18200 },
  { day: '周六', adSales: 6500, organicSales: 14500 }
])

// Productivity Data
const productivityData = ref([
  { name: 'AI 托管', spend: 45000, sales: 180000, acos: 28.5, campaigns: 42, color: '#CA8A04' },
  { name: '策略与建议', spend: 28000, sales: 87000, acos: 32.1, campaigns: 15, color: '#D4AF37' },
  { name: '自动化规则', spend: 18000, sales: 50000, acos: 35.8, campaigns: 28, color: '#1C1917' },
  { name: '常规广告', spend: 35000, sales: 82500, acos: 42.3, campaigns: 65, color: '#78716C' }
])

// Channel Analysis Data
const channelTotalSales = ref(125680)
const spData = ref({ sales: 85000, spend: 12500, acos: 39.1 })
const sbData = ref({ sales: 28000, spend: 3800, acos: 40.0 })
const sdData = ref({ sales: 12680, spend: 2150, acos: 51.4 })

// Conversion Efficiency Data
const conversionData = ref({
  impressions: 2850000,
  impressionsChange: 12.5,
  clicks: 45600,
  clicksChange: 8.2,
  ctr: 1.6,
  orders: 1256,
  ordersChange: 15.3,
  conversionRate: 2.75
})

// Multi-Store Comparison Data
const storesData = ref([
  { id: '1', name: '美国站 - 主店', marketplace: 'Amazon.com', flag: '🇺🇸', totalSales: 12500000, totalUnits: 85000, adSales: 4200000, tacos: 9.5, acos: 18.2, change: 15.3 },
  { id: '2', name: '美国站 - 副店', marketplace: 'Amazon.com', flag: '🇺🇸', totalSales: 4800000, totalUnits: 32000, adSales: 1680000, tacos: 12.1, acos: 22.5, change: 8.7 },
  { id: '3', name: '加拿大站', marketplace: 'Amazon.ca', flag: '🇨🇦', totalSales: 1650000, totalUnits: 11000, adSales: 578000, tacos: 11.5, acos: 21.0, change: 5.8 },
  { id: '4', name: '欧洲站 - UK', marketplace: 'Amazon.co.uk', flag: '🇬🇧', totalSales: 850000, totalUnits: 6200, adSales: 298000, tacos: 14.2, acos: 25.3, change: -2.3 }
])

// Scatter Chart Data (Ads Performance)
const scatterData = ref([
  { name: 'SP-Auto-01', type: 'SP' as const, spend: 2500, sales: 7700, acos: 32.5, roas: 3.08, impressions: 180000, conversionRate: 12.5, store: 'US' },
  { name: 'SP-Manual-KW', type: 'SP' as const, spend: 4200, sales: 14850, acos: 28.3, roas: 3.54, impressions: 320000, conversionRate: 14.2, store: 'US' },
  { name: 'SP-Product-Target', type: 'SP' as const, spend: 1800, sales: 3980, acos: 45.2, roas: 2.21, impressions: 95000, conversionRate: 8.5, store: 'US' },
  { name: 'SB-Brand', type: 'SB' as const, spend: 3500, sales: 9780, acos: 35.8, roas: 2.79, impressions: 220000, conversionRate: 11.8, store: 'US' },
  { name: 'SD-Retarget', type: 'SD' as const, spend: 1200, sales: 2300, acos: 52.1, roas: 1.92, impressions: 85000, conversionRate: 6.2, store: 'US' },
  { name: 'SP-Exact-Core', type: 'SP' as const, spend: 5800, sales: 25780, acos: 22.5, roas: 4.44, impressions: 420000, conversionRate: 16.8, store: 'US' },
  { name: 'SP-Broad-Test', type: 'SP' as const, spend: 980, sales: 1680, acos: 58.3, roas: 1.71, impressions: 65000, conversionRate: 5.5, store: 'US' }
])

// Sales Trend Data
const salesTrendData = ref({
  dates: ['1/1', '1/5', '1/10', '1/15', '1/20', '1/25', '1/30'],
  totalSales: [15000, 18000, 22000, 19000, 25000, 28000, 32000],
  adSpend: [2000, 2500, 3000, 2800, 3500, 4000, 4500]
})

// Data Sync Status
const syncStatus = ref({
  salesReport: { lastSync: '2026-02-04 10:30:00', status: 'success' },
  adReport: { lastSync: '2026-02-04 10:25:00', status: 'success' }
})

// Preferences Dialog
const showPreferences = ref(false)
const preferences = ref({
  displayMode: 'acos',
  weekStartDay: 'monday'
})

const handleManualSync = (type: string) => {
  console.log('Manual sync triggered:', type)
}

const handleSavePreferences = (prefs: any) => {
  preferences.value = prefs
  showPreferences.value = false
}
</script>

<template>
  <div class="dashboard-home">
    <!-- Top Bar: Data Sync & Preferences -->
    <section class="top-bar">
      <DataSyncStatus 
        :sales-report="syncStatus.salesReport" 
        :ad-report="syncStatus.adReport"
        @sync="handleManualSync"
      />
      <el-button type="default" @click="showPreferences = true">
        <el-icon><Setting /></el-icon>
        偏好设置
      </el-button>
    </section>

    <!-- KPI Cards -->
    <section class="kpi-section">
      <div class="kpi-grid">
        <KpiCard
          v-for="kpi in kpiData"
          :key="kpi.id"
          :label="kpi.label"
          :value="kpi.value"
          :format="kpi.format"
          :trend="kpi.trend"
          :trend-type="kpi.trendType"
          :icon="kpi.icon"
        />
      </div>
    </section>
    
    <!-- Sales Overview -->
    <section class="section">
      <SalesOverview :data="salesTrendData" />
    </section>

    <!-- Time Analysis: Hourly Orders + Weekday Analysis -->
    <section class="section">
      <h2 class="section-title">时间维度分析</h2>
      <div class="time-analysis-grid">
        <HourlyOrdersChart :data="hourlyOrdersData" />
        <WeekdayAnalysis :data="weekdayData" />
      </div>
    </section>

    <!-- Xnurta Productivity + Channel Analysis -->
    <section class="section">
      <h2 class="section-title">广告效能分析</h2>
      <div class="efficiency-grid">
        <ProductivityChart :data="productivityData" />
        <ChannelAnalysis 
          :total-sales="channelTotalSales"
          :sp-data="spData"
          :sb-data="sbData"
          :sd-data="sdData"
        />
      </div>
    </section>

    <!-- Conversion Efficiency -->
    <section class="section">
      <ConversionEfficiency :data="conversionData" />
    </section>

    <!-- Scatter Plot: Ads Performance -->
    <section class="section">
      <ScatterChart 
        :data="scatterData"
        x-label="广告花费 ($)"
        y-label="ACOS (%)"
      />
    </section>
    
    <!-- Core Focus: Alerts & Opportunities -->
    <section class="section">
      <CoreFocus />
    </section>
    
    <!-- Rankings: Campaign + Keywords -->
    <section class="section rankings-section">
      <h2 class="section-title">广告榜单</h2>
      <div class="rankings-grid">
        <AdRanking title="广告活动榜单" type="campaign" />
        <KeywordRanking />
      </div>
    </section>

    <!-- New-to-Brand Metrics (SB/SD) -->
    <section class="section">
      <NewToBrand />
    </section>

    <!-- Multi-Store Comparison -->
    <section class="section">
      <MultiStoreComparison :stores="storesData" />
    </section>

    <!-- Preferences Dialog -->
    <PreferencesDialog
      v-model:visible="showPreferences"
      :preferences="preferences"
      @save="handleSavePreferences"
    />
  </div>
</template>

<style lang="scss" scoped>
.dashboard-home {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  padding-bottom: var(--space-8);
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-3) var(--space-4);
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
}

.kpi-section {
  margin-bottom: var(--space-2);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: var(--space-4);
  
  @media (max-width: 1400px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.section {
  animation: slideUp 0.4s ease;
}

.section-title {
  font-family: var(--font-heading);
  font-size: var(--font-xl);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-2);
  border-bottom: 2px solid var(--color-cta);
  display: inline-block;
}

.chart-card {
  background: var(--color-background);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  padding: var(--space-5);
  transition: box-shadow 0.3s ease, transform 0.2s ease;
  
  &:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }
}

.card-title {
  font-family: var(--font-heading);
  font-size: var(--font-lg);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--space-4);
}

.card-description {
  font-size: var(--font-sm);
  color: var(--color-secondary);
  margin-bottom: var(--space-3);
}

.time-analysis-grid,
.efficiency-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
}

.scatter-card {
  min-height: 450px;
}

.rankings-section {
  margin-top: var(--space-2);
}

.rankings-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// Dark mode support
:root[data-theme='dark'] {
  .top-bar,
  .chart-card {
    background: var(--color-dark-surface);
    border-color: rgba(255, 255, 255, 0.1);
  }
  
  .card-title {
    color: var(--color-dark-text);
  }
  
  .section-title {
    color: var(--color-dark-text);
  }
}
</style>

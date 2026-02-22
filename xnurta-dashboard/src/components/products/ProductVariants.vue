<template>
  <div class="product-variants">
    <!-- Header -->
    <div class="variants-header">
      <div class="header-left">
        <span class="header-icon">📦</span>
        <h3 class="header-title">商品列表</h3>
      </div>
      <div class="header-right">
        <el-select v-model="productType" placeholder="全部商品" class="type-select">
          <el-option label="全部商品" value="" />
          <el-option label="在售" value="active" />
          <el-option label="停售" value="inactive" />
        </el-select>
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          format="YYYY-MM-DD"
        />
        <el-button text type="primary">如何使用商品中心?</el-button>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="search-bar">
      <el-input 
        v-model="searchQuery" 
        placeholder="搜索父ASIN/ASIN/SKU" 
        class="search-input"
        prefix-icon="Search"
      />
      <span class="data-note">
        ⓘ 商品中心广告数据统计不包含SB广告
      </span>
    </div>

    <div class="variants-content">
      <!-- Left Sidebar - Product Lines -->
      <div class="product-sidebar">
        <div class="sidebar-section">
          <div 
            class="product-line-item all"
            :class="{ active: selectedLine === 'all' }"
            @click="selectLine('all')"
          >
            <div class="line-info">
              <span class="line-name">全部商品</span>
              <span class="line-amount">${{ formatNumber(totalSales) }}</span>
              <span class="line-label">总销售额</span>
            </div>
            <div class="line-progress">
              <div class="progress-ring" :style="{ '--progress': '100' }">
                <span class="progress-text">100%</span>
              </div>
            </div>
          </div>
        </div>

        <div class="sidebar-section">
          <div class="section-header">
            <el-button text type="primary" size="small">+ 创建产品线</el-button>
          </div>
          
          <div 
            v-for="line in productLines" 
            :key="line.id"
            class="product-line-item"
            :class="{ active: selectedLine === line.id }"
            @click="selectLine(line.id)"
          >
            <div class="line-info">
              <span class="line-name">{{ line.name }}</span>
              <span class="line-amount">${{ formatNumber(line.sales) }}</span>
              <span class="line-label">总销售额</span>
            </div>
            <div class="line-progress">
              <div 
                class="progress-ring" 
                :style="{ '--progress': line.percentage }"
              >
                <span class="progress-text">{{ line.percentage }}%</span>
              </div>
            </div>
          </div>
        </div>

        <div class="sidebar-section other">
          <div class="product-line-item">
            <div class="line-info">
              <span class="line-name">其他</span>
              <span class="line-amount">${{ formatNumber(otherSales) }}</span>
              <span class="line-label">总销售额</span>
            </div>
            <div class="line-progress">
              <div class="progress-ring" :style="{ '--progress': otherPercentage }">
                <span class="progress-text">{{ otherPercentage }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content - Product Table -->
      <div class="product-main">
        <!-- Toolbar -->
        <div class="product-toolbar">
          <el-button size="small" disabled>批量处理</el-button>
          <div class="toolbar-right">
            <span class="view-label">产品线</span>
            <el-radio-group v-model="viewLevel" size="small">
              <el-radio-button label="parentAsin">父ASIN</el-radio-button>
              <el-radio-button label="asin">ASIN</el-radio-button>
              <el-radio-button label="sku">SKU</el-radio-button>
            </el-radio-group>
            <span class="data-compare">数据对比</span>
            <el-switch v-model="showCompare" />
            <el-button size="small" text>📊</el-button>
            <el-button size="small" text>↔️</el-button>
            <el-button size="small" text>📥</el-button>
            <el-button size="small" text>⚙️</el-button>
          </div>
        </div>

        <!-- Product Table -->
        <div class="product-table">
          <div class="table-header">
            <el-checkbox v-model="selectAll" @change="toggleSelectAll" />
            <span class="col asin">ASIN</span>
            <span class="col total-sales">总销售额 ▼</span>
            <span class="col total-orders">总订单数 ▼</span>
            <span class="col ad-orders">广告订单数 ▼</span>
            <span class="col spend">花费</span>
            <span class="col acos">ACOS ▼</span>
            <span class="col roas">ROAS ▼</span>
            <span class="col tacos">TACOS ▼</span>
            <span class="col alert-tacos">预警TACOS</span>
            <span class="col cvr">转化率 ▼</span>
            <span class="col ctr">点击率 ▼</span>
            <span class="col order-cost">总订单成本 ▼</span>
            <span class="col actions">操作</span>
          </div>

          <div 
            v-for="product in products" 
            :key="product.id"
            class="table-row"
          >
            <el-checkbox v-model="product.selected" />
            <div class="col asin">
              <img :src="product.image" class="product-image" />
              <div class="product-info">
                <span class="product-asin">{{ product.asin }}</span>
              </div>
            </div>
            <div class="col total-sales">
              <span class="value">${{ formatNumber(product.totalSales) }}</span>
              <span class="change" :class="getChangeClass(product.salesChange)">
                {{ formatChange(product.salesChange) }}
              </span>
            </div>
            <div class="col total-orders">
              <span class="value">{{ product.totalOrders }}</span>
              <span class="change" :class="getChangeClass(product.ordersChange)">
                {{ formatChange(product.ordersChange) }}
              </span>
            </div>
            <div class="col ad-orders">
              <span class="value">{{ product.adOrders }}</span>
              <span class="change" :class="getChangeClass(product.adOrdersChange)">
                {{ formatChange(product.adOrdersChange) }}
              </span>
            </div>
            <div class="col spend">
              <span class="value">${{ formatNumber(product.spend) }}</span>
              <span class="change" :class="getChangeClass(product.spendChange)">
                {{ formatChange(product.spendChange) }}
              </span>
            </div>
            <div class="col acos">
              <span class="value" :class="getAcosClass(product.acos)">
                {{ product.acos.toFixed(2) }}%
              </span>
              <span class="change" :class="getChangeClass(-product.acosChange)">
                {{ formatChange(product.acosChange) }}
              </span>
            </div>
            <div class="col roas">
              <span class="value">{{ product.roas.toFixed(2) }}</span>
              <span class="change" :class="getChangeClass(product.roasChange)">
                {{ formatChange(product.roasChange) }}
              </span>
            </div>
            <div class="col tacos">
              <span class="value" :class="getTacosClass(product.tacos, product.alertTacos)">
                {{ product.tacos.toFixed(2) }}%
              </span>
              <span class="change" :class="getChangeClass(-product.tacosChange)">
                {{ formatChange(product.tacosChange) }}
              </span>
            </div>
            <div class="col alert-tacos">
              <span class="value">{{ product.alertTacos ? product.alertTacos + '%' : '--' }}</span>
            </div>
            <div class="col cvr">
              <span class="value">{{ product.cvr.toFixed(2) }}%</span>
              <span class="change" :class="getChangeClass(product.cvrChange)">
                {{ formatChange(product.cvrChange) }}
              </span>
            </div>
            <div class="col ctr">
              <span class="value">{{ product.ctr.toFixed(2) }}%</span>
              <span class="change" :class="getChangeClass(product.ctrChange)">
                {{ formatChange(product.ctrChange) }}
              </span>
            </div>
            <div class="col order-cost">
              <span class="value">${{ product.orderCost.toFixed(2) }}</span>
            </div>
            <div class="col actions">
              <el-button size="small" text type="primary">📊</el-button>
            </div>
          </div>
        </div>

        <!-- Summary Row -->
        <div class="table-summary">
          <span class="summary-label">合计</span>
          <span class="summary-value">${{ formatNumber(summaryData.totalSales) }}</span>
          <span class="summary-value">{{ summaryData.totalOrders }}</span>
          <span class="summary-value">{{ summaryData.adOrders }}</span>
          <span class="summary-value">${{ formatNumber(summaryData.spend) }}</span>
          <span class="summary-value">{{ summaryData.acos.toFixed(2) }}%</span>
          <span class="summary-value">{{ summaryData.roas.toFixed(2) }}</span>
          <span class="summary-value">{{ summaryData.tacos.toFixed(2) }}%</span>
          <span class="summary-value">--</span>
          <span class="summary-value">{{ summaryData.cvr.toFixed(2) }}%</span>
          <span class="summary-value">{{ summaryData.ctr.toFixed(2) }}%</span>
          <span class="summary-value">${{ summaryData.orderCost.toFixed(2) }}</span>
        </div>

        <!-- Pagination -->
        <div class="pagination-wrapper">
          <span class="total">共 {{ products.length }} 条</span>
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[20, 50, 100]"
            layout="sizes, prev, pager, next"
            :total="products.length"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface ProductLine {
  id: string
  name: string
  sales: number
  percentage: number
}

interface Product {
  id: string
  asin: string
  image: string
  totalSales: number
  salesChange: number
  totalOrders: number
  ordersChange: number
  adOrders: number
  adOrdersChange: number
  spend: number
  spendChange: number
  acos: number
  acosChange: number
  roas: number
  roasChange: number
  tacos: number
  tacosChange: number
  alertTacos?: number
  cvr: number
  cvrChange: number
  ctr: number
  ctrChange: number
  orderCost: number
  selected: boolean
}

const searchQuery = ref('')
const productType = ref('')
const dateRange = ref<[Date, Date] | null>(null)
const selectedLine = ref('all')
const viewLevel = ref('asin')
const showCompare = ref(false)
const selectAll = ref(false)
const currentPage = ref(1)
const pageSize = ref(50)

const totalSales = ref(642459.93)
const otherSales = ref(628155.81)
const otherPercentage = ref(98)

const productLines = ref<ProductLine[]>([
  { id: '1', name: '主力产品线', sales: 14304.12, percentage: 2 }
])

// 占位图片 SVG Data URL
const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"%3E%3Crect fill="%23E7E5E4" width="40" height="40" rx="4"/%3E%3Cpath fill="%23A8A29E" d="M15 14h10v12H15z"/%3E%3Ccircle fill="%23A8A29E" cx="20" cy="18" r="3"/%3E%3C/svg%3E'

const products = ref<Product[]>([
  {
    id: '1',
    asin: 'B0XXXXXXXX',
    image: placeholderImage,
    totalSales: 12358.70,
    salesChange: -7.76,
    totalOrders: 154,
    ordersChange: -7.23,
    adOrders: 199,
    adOrdersChange: 36.30,
    spend: 2553.86,
    spendChange: 41.83,
    acos: 15.65,
    acosChange: 4.96,
    roas: 6.39,
    roasChange: -4.77,
    tacos: 20.66,
    tacosChange: 53.72,
    alertTacos: undefined,
    cvr: 12.25,
    cvrChange: 0.66,
    ctr: 1.45,
    ctrChange: 64.77,
    orderCost: 1.57,
    selected: false
  },
  {
    id: '2',
    asin: 'B0YYYYYYYY',
    image: placeholderImage,
    totalSales: 9637.94,
    salesChange: -46.46,
    totalOrders: 121,
    ordersChange: -45.50,
    adOrders: 137,
    adOrdersChange: -39.91,
    spend: 2972.59,
    spendChange: -27.25,
    acos: 26.06,
    acosChange: 21.95,
    roas: 3.84,
    roasChange: -17.95,
    tacos: 30.84,
    tacosChange: 35.86,
    alertTacos: undefined,
    cvr: 6.95,
    cvrChange: -10.78,
    ctr: 1.15,
    ctrChange: 58.90,
    orderCost: 1.51,
    selected: false
  },
  {
    id: '3',
    asin: 'B0ZZZZZZZZ',
    image: placeholderImage,
    totalSales: 5351.82,
    salesChange: -39.66,
    totalOrders: 66,
    ordersChange: -40.54,
    adOrders: 9,
    adOrdersChange: -35.71,
    spend: 172.54,
    spendChange: -44.33,
    acos: 20.76,
    acosChange: -23.42,
    roas: 4.82,
    roasChange: 30.62,
    tacos: 3.22,
    tacosChange: -7.74,
    alertTacos: undefined,
    cvr: 7.09,
    cvrChange: 11.48,
    ctr: 0.29,
    ctrChange: -3.33,
    orderCost: 1.36,
    selected: false
  },
  {
    id: '4',
    asin: 'B0AAAAAAAA',
    image: placeholderImage,
    totalSales: 4312.45,
    salesChange: -27.11,
    totalOrders: 53,
    ordersChange: -26.39,
    adOrders: 20,
    adOrdersChange: -20.00,
    spend: 412.52,
    spendChange: -13.65,
    acos: 23.78,
    acosChange: 2.94,
    roas: 4.21,
    roasChange: -2.77,
    tacos: 9.57,
    tacosChange: 18.59,
    alertTacos: undefined,
    cvr: 6.90,
    cvrChange: 3.45,
    ctr: 0.21,
    ctrChange: -16.00,
    orderCost: 1.42,
    selected: false
  },
  {
    id: '5',
    asin: 'B0BBBBBBBB',
    image: placeholderImage,
    totalSales: 4144.78,
    salesChange: -8.74,
    totalOrders: 52,
    ordersChange: -7.14,
    adOrders: 15,
    adOrdersChange: -11.76,
    spend: 272.62,
    spendChange: -17.80,
    acos: 22.31,
    acosChange: -5.18,
    roas: 4.48,
    roasChange: 5.41,
    tacos: 6.58,
    tacosChange: -9.86,
    alertTacos: undefined,
    cvr: 11.11,
    cvrChange: 30.09,
    ctr: 0.34,
    ctrChange: 30.77,
    orderCost: 3.02,
    selected: false
  }
])

const summaryData = computed(() => ({
  totalSales: products.value.reduce((sum, p) => sum + p.totalSales, 0),
  totalOrders: products.value.reduce((sum, p) => sum + p.totalOrders, 0),
  adOrders: products.value.reduce((sum, p) => sum + p.adOrders, 0),
  spend: products.value.reduce((sum, p) => sum + p.spend, 0),
  acos: 20.41,
  roas: 4.90,
  tacos: 13.90,
  cvr: 9.06,
  ctr: 0.66,
  orderCost: 1.54
}))

const formatNumber = (num: number) => {
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const formatChange = (change: number) => {
  if (change === 0) return '--'
  const prefix = change > 0 ? '↑' : '↓'
  return `${prefix} ${Math.abs(change).toFixed(2)}%`
}

const getChangeClass = (change: number) => {
  if (change > 0) return 'positive'
  if (change < 0) return 'negative'
  return ''
}

const getAcosClass = (acos: number) => {
  if (acos < 20) return 'good'
  if (acos < 30) return 'warning'
  return 'bad'
}

const getTacosClass = (tacos: number, alertTacos?: number) => {
  if (alertTacos && tacos > alertTacos) return 'bad'
  if (tacos < 15) return 'good'
  if (tacos < 25) return 'warning'
  return 'bad'
}

const selectLine = (lineId: string) => {
  selectedLine.value = lineId
}

const toggleSelectAll = () => {
  products.value.forEach(p => {
    p.selected = selectAll.value
  })
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.product-variants {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  min-height: 700px;
}

.variants-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $space-4 $space-6;
  border-bottom: 1px solid $color-border;
  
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
  
  .header-right {
    display: flex;
    align-items: center;
    gap: $space-3;
    
    .type-select {
      width: 120px;
    }
  }
}

.search-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $space-4 $space-6;
  border-bottom: 1px solid $color-border;
  
  .search-input {
    width: 300px;
  }
  
  .data-note {
    font-size: $text-caption;
    color: $color-muted;
  }
}

.variants-content {
  display: flex;
}

.product-sidebar {
  width: 280px;
  border-right: 1px solid $color-border;
  padding: $space-4;
  
  .sidebar-section {
    margin-bottom: $space-4;
    
    &.other {
      border-top: 1px solid $color-border;
      padding-top: $space-4;
    }
    
    .section-header {
      margin-bottom: $space-3;
    }
  }
  
  .product-line-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $space-4;
    background: $color-surface;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    cursor: pointer;
    margin-bottom: $space-2;
    transition: all 0.15s ease;
    
    &:hover {
      border-color: $color-gold;
    }
    
    &.active {
      border-color: $color-gold;
      background: rgba($color-gold, 0.05);
    }
    
    &.all {
      background: rgba($color-gold, 0.1);
      border-color: rgba($color-gold, 0.3);
    }
    
    .line-info {
      display: flex;
      flex-direction: column;
      gap: $space-1;
      
      .line-name {
        font-size: $text-small;
        font-weight: 600;
        color: $color-text;
      }
      
      .line-amount {
        font-family: $font-heading;
        font-size: $text-body;
        font-weight: 700;
        color: $color-gold;
      }
      
      .line-label {
        font-size: $text-caption;
        color: $color-muted;
      }
    }
    
    .progress-ring {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: conic-gradient(
        $color-gold calc(var(--progress) * 1%),
        $color-border calc(var(--progress) * 1%)
      );
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        width: 38px;
        height: 38px;
        background: $color-surface;
        border-radius: 50%;
      }
      
      .progress-text {
        position: relative;
        font-size: $text-caption;
        font-weight: 600;
        color: $color-text;
      }
    }
  }
}

.product-main {
  flex: 1;
  padding: $space-4;
  overflow: auto;
}

.product-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $space-4;
  
  .toolbar-right {
    display: flex;
    align-items: center;
    gap: $space-3;
    
    .view-label,
    .data-compare {
      font-size: $text-small;
      color: $color-secondary;
    }
  }
}

.product-table {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  overflow-x: auto;
  
  .table-header {
    display: flex;
    align-items: center;
    padding: $space-3 $space-4;
    background: $color-bg;
    border-bottom: 1px solid $color-border;
    min-width: 1400px;
    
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
    min-width: 1400px;
    
    &:last-child {
      border-bottom: none;
    }
    
    &:hover {
      background: rgba($color-gold, 0.02);
    }
  }
  
  .col {
    font-size: $text-small;
    padding: 0 $space-2;
    
    &.asin {
      flex: 0 0 180px;
      display: flex;
      align-items: center;
      gap: $space-3;
      
      .product-image {
        width: 40px;
        height: 40px;
        border-radius: $radius-sm;
        object-fit: cover;
      }
      
      .product-asin {
        font-weight: 500;
        color: $color-text;
      }
    }
    
    &.total-sales,
    &.total-orders,
    &.ad-orders,
    &.spend,
    &.acos,
    &.roas,
    &.tacos,
    &.alert-tacos,
    &.cvr,
    &.ctr,
    &.order-cost {
      flex: 0 0 90px;
      text-align: right;
      
      .value {
        display: block;
        font-weight: 500;
        color: $color-text;
        
        &.good { color: $color-gold; }
        &.warning { color: $color-warning; }
        &.bad { color: $color-error; }
      }
      
      .change {
        display: block;
        font-size: $text-caption;
        
        &.positive { color: $color-gold; }
        &.negative { color: $color-error; }
      }
    }
    
    &.actions {
      flex: 0 0 60px;
      text-align: center;
    }
  }
}

.table-summary {
  display: flex;
  align-items: center;
  padding: $space-3 $space-4;
  background: rgba($color-gold, 0.05);
  border: 1px solid $color-border;
  border-top: none;
  border-radius: 0 0 $radius-lg $radius-lg;
  min-width: 1400px;
  
  .summary-label {
    flex: 0 0 220px;
    font-size: $text-small;
    font-weight: 600;
    color: $color-text;
    padding-left: $space-8;
  }
  
  .summary-value {
    flex: 0 0 90px;
    text-align: right;
    font-size: $text-small;
    font-weight: 600;
    color: $color-gold;
    padding: 0 $space-2;
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: $space-4;
  
  .total {
    font-size: $text-small;
    color: $color-secondary;
  }
}
</style>

<template>
  <div class="products-view">
    <!-- Page Header -->
    <header class="page-header">
      <div class="header-content">
        <div class="title-section">
          <h1 class="page-title">
            <span class="title-icon">📦</span>
            商品中心
          </h1>
          <p class="page-subtitle">管理商品数据，分析产品销售与广告表现</p>
        </div>
        <div class="header-actions">
          <el-button type="primary">
            <span class="btn-icon">+</span>
            创建产品线
          </el-button>
        </div>
      </div>
      
      <!-- Quick Stats -->
      <div class="quick-stats">
        <div class="stat-card">
          <div class="stat-icon products">📦</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.totalProducts }}</span>
            <span class="stat-label">商品总数</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon sales">💰</div>
          <div class="stat-info">
            <span class="stat-value">${{ formatNumber(stats.totalSales) }}</span>
            <span class="stat-label">总销售额</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon ads">📊</div>
          <div class="stat-info">
            <span class="stat-value">${{ formatNumber(stats.adSales) }}</span>
            <span class="stat-label">广告销售额</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon tacos">📈</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.avgTacos }}%</span>
            <span class="stat-label">平均TACOS</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <ProductVariants />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ProductVariants from '@/components/products/ProductVariants.vue'

const stats = ref({
  totalProducts: 156,
  totalSales: 642459.93,
  adSales: 185420.50,
  avgTacos: 12.8
})

const formatNumber = (num: number) => {
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.products-view {
  min-height: 100vh;
  background: $color-bg;
}

.page-header {
  background: linear-gradient(135deg, $color-bg 0%, rgba($color-gold, 0.05) 100%);
  border-bottom: 1px solid $color-border;
  padding: $space-6 $space-8;
  
  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: $space-6;
  }
  
  .title-section {
    .page-title {
      font-family: $font-heading;
      font-size: $text-h2;
      font-weight: 700;
      color: $color-text;
      margin: 0 0 $space-2;
      display: flex;
      align-items: center;
      gap: $space-3;
      
      .title-icon {
        font-size: $text-h1;
      }
    }
    
    .page-subtitle {
      font-size: $text-body;
      color: $color-secondary;
      margin: 0;
    }
  }
  
  .header-actions {
    .btn-icon {
      margin-right: $space-2;
    }
  }
}

.quick-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $space-4;
  
  .stat-card {
    background: $color-surface;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    padding: $space-4 $space-5;
    display: flex;
    align-items: center;
    gap: $space-4;
    transition: all 0.2s ease;
    
    &:hover {
      border-color: rgba($color-gold, 0.3);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: $radius-lg;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      
      &.products { background: rgba($color-gold, 0.15); }
      &.sales { background: rgba(#10B981, 0.15); }
      &.ads { background: rgba(#8B5CF6, 0.15); }
      &.tacos { background: rgba(#F59E0B, 0.15); }
    }
    
    .stat-info {
      display: flex;
      flex-direction: column;
      
      .stat-value {
        font-family: $font-heading;
        font-size: $text-h3;
        font-weight: 700;
        color: $color-gold;
      }
      
      .stat-label {
        font-size: $text-small;
        color: $color-secondary;
      }
    }
  }
}

.main-content {
  padding: $space-6 $space-8;
}

@media (max-width: 1200px) {
  .quick-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: $space-4;
    
    .header-content {
      flex-direction: column;
      gap: $space-4;
    }
  }
  
  .quick-stats {
    grid-template-columns: 1fr;
  }
  
  .main-content {
    padding: $space-4;
  }
}
</style>

<template>
  <div class="smart-creation">
    <!-- Header -->
    <div class="creation-header">
      <h3 class="header-title">智能创建广告</h3>
      <p class="header-desc">基于AI分析推荐，一键批量创建高效广告</p>
    </div>

    <!-- Creation Wizard -->
    <div class="creation-wizard">
      <el-steps :active="currentStep" align-center class="premium-steps">
        <el-step title="选择商品" icon="📦" />
        <el-step title="创建策略" icon="🎯" />
        <el-step title="广告结构" icon="📊" />
        <el-step title="确认创建" icon="✅" />
      </el-steps>
    </div>

    <!-- Step Content -->
    <div class="step-content">
      <!-- Step 1: Select Products -->
      <div v-if="currentStep === 0" class="step-panel">
        <div class="panel-header">
          <h4>选择要创建广告的商品</h4>
          <el-input 
            v-model="productSearch" 
            placeholder="搜索ASIN / SKU / 商品名称"
            prefix-icon="Search"
            class="search-input"
          />
        </div>
        
        <div class="product-grid">
          <div 
            v-for="product in products" 
            :key="product.asin"
            class="product-card"
            :class="{ selected: selectedProducts.includes(product.asin) }"
            @click="toggleProduct(product.asin)"
          >
            <el-checkbox :model-value="selectedProducts.includes(product.asin)" />
            <img :src="product.image" class="product-image" />
            <div class="product-info">
              <span class="product-asin">{{ product.asin }}</span>
              <span class="product-title">{{ product.title }}</span>
              <div class="product-stats">
                <span class="stat">销量: {{ product.sales }}</span>
                <span class="stat">评分: {{ product.rating }}⭐</span>
              </div>
            </div>
            <div class="selection-badge" v-if="selectedProducts.includes(product.asin)">
              ✓
            </div>
          </div>
        </div>
        
        <div class="selected-count">
          已选择 <strong>{{ selectedProducts.length }}</strong> 个商品
        </div>
      </div>

      <!-- Step 2: Creation Strategy -->
      <div v-if="currentStep === 1" class="step-panel">
        <div class="strategy-options">
          <h4>选择创建策略</h4>
          
          <div class="strategy-grid">
            <div 
              v-for="strategy in strategies" 
              :key="strategy.id"
              class="strategy-card"
              :class="{ selected: selectedStrategy === strategy.id }"
              @click="selectedStrategy = strategy.id"
            >
              <div class="strategy-icon">{{ strategy.icon }}</div>
              <div class="strategy-info">
                <span class="strategy-name">{{ strategy.name }}</span>
                <span class="strategy-desc">{{ strategy.description }}</span>
              </div>
              <el-radio :model-value="selectedStrategy" :value="strategy.id" />
            </div>
          </div>
        </div>
        
        <div class="strategy-settings">
          <h4>策略设置</h4>
          
          <div class="settings-grid">
            <div class="setting-item">
              <label>目标ACOS</label>
              <el-input-number v-model="targetAcos" :min="5" :max="100" :step="1" />
              <span class="unit">%</span>
            </div>
            <div class="setting-item">
              <label>日预算</label>
              <el-input-number v-model="dailyBudget" :min="10" :max="10000" :step="10" />
              <span class="unit">$</span>
            </div>
            <div class="setting-item">
              <label>竞价策略</label>
              <el-select v-model="biddingStrategy">
                <el-option label="动态竞价 - 仅降低" value="down" />
                <el-option label="动态竞价 - 提高和降低" value="updown" />
                <el-option label="固定竞价" value="fixed" />
              </el-select>
            </div>
          </div>
        </div>
      </div>

      <!-- Step 3: Ad Structure -->
      <div v-if="currentStep === 2" class="step-panel">
        <div class="structure-preview">
          <h4>广告结构预览</h4>
          
          <div class="structure-tree">
            <div v-for="(product, index) in selectedProductsDetails" :key="product.asin" class="tree-item">
              <div class="tree-header">
                <span class="tree-icon">📦</span>
                <span class="tree-label">{{ product.asin }}</span>
                <span class="tree-badge">{{ product.title }}</span>
              </div>
              
              <div class="tree-children">
                <!-- Auto Campaign -->
                <div class="tree-child">
                  <span class="child-icon auto">🤖</span>
                  <span class="child-label">Auto Campaign - {{ product.asin }}</span>
                  <span class="child-status">自动投放</span>
                </div>
                
                <!-- Brand Keywords -->
                <div class="tree-child">
                  <span class="child-icon brand">🏷️</span>
                  <span class="child-label">Brand - {{ product.asin }}</span>
                  <span class="child-keywords">{{ brandKeywords }} 个关键词</span>
                </div>
                
                <!-- Non-Brand Keywords -->
                <div class="tree-child">
                  <span class="child-icon nonbrand">🔍</span>
                  <span class="child-label">Non-Brand - {{ product.asin }}</span>
                  <span class="child-keywords">{{ nonBrandKeywords }} 个关键词</span>
                </div>
                
                <!-- Competitor Keywords -->
                <div class="tree-child" v-if="selectedStrategy === 'aggressive'">
                  <span class="child-icon competitor">⚔️</span>
                  <span class="child-label">Competitor - {{ product.asin }}</span>
                  <span class="child-keywords">{{ competitorKeywords }} 个关键词</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="structure-summary">
          <div class="summary-item">
            <span class="summary-label">广告活动数</span>
            <span class="summary-value">{{ totalCampaigns }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">广告组数</span>
            <span class="summary-value">{{ totalAdGroups }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">关键词总数</span>
            <span class="summary-value">{{ totalKeywords }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">预计日花费</span>
            <span class="summary-value gold">${{ estimatedDailySpend }}</span>
          </div>
        </div>
      </div>

      <!-- Step 4: Confirm -->
      <div v-if="currentStep === 3" class="step-panel">
        <div class="confirm-summary">
          <div class="confirm-icon">🎉</div>
          <h4>确认创建广告</h4>
          <p class="confirm-desc">请确认以下广告创建信息</p>
          
          <div class="confirm-details">
            <div class="detail-row">
              <span class="detail-label">商品数量</span>
              <span class="detail-value">{{ selectedProducts.length }} 个</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">创建策略</span>
              <span class="detail-value">{{ currentStrategyName }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">目标ACOS</span>
              <span class="detail-value">{{ targetAcos }}%</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">日预算</span>
              <span class="detail-value">${{ dailyBudget }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">广告活动数</span>
              <span class="detail-value">{{ totalCampaigns }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">关键词总数</span>
              <span class="detail-value">{{ totalKeywords }}</span>
            </div>
          </div>
          
          <div class="ai-recommendation">
            <div class="recommendation-header">
              <span class="rec-icon">💡</span>
              <span class="rec-title">AI建议</span>
            </div>
            <p class="rec-content">
              根据您选择的商品和当前市场情况，建议将目标ACOS设置为 <strong>25%</strong>，
              日预算建议 <strong>${{ suggestedBudget }}</strong>，可获得最佳投资回报率。
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Actions -->
    <div class="creation-footer">
      <el-button v-if="currentStep > 0" @click="currentStep--">
        上一步
      </el-button>
      <el-button 
        v-if="currentStep < 3" 
        type="primary" 
        @click="currentStep++"
        :disabled="!canProceed"
      >
        下一步
      </el-button>
      <el-button 
        v-if="currentStep === 3" 
        type="primary" 
        @click="createAds"
        :loading="creating"
      >
        🚀 立即创建
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Product {
  asin: string
  title: string
  image: string
  sales: number
  rating: number
}

interface Strategy {
  id: string
  name: string
  icon: string
  description: string
}

const currentStep = ref(0)
const productSearch = ref('')
const selectedProducts = ref<string[]>([])
const selectedStrategy = ref('balanced')
const targetAcos = ref(25)
const dailyBudget = ref(100)
const biddingStrategy = ref('down')
const creating = ref(false)

// 占位图片 SVG Data URL
const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"%3E%3Crect fill="%23E7E5E4" width="60" height="60" rx="6"/%3E%3Cpath fill="%23A8A29E" d="M20 18h20v24H20z"/%3E%3Ccircle fill="%23A8A29E" cx="30" cy="26" r="5"/%3E%3C/svg%3E'

const products = ref<Product[]>([
  { asin: 'B0XXXXXXXX', title: 'Premium Product A - Wireless...', image: placeholderImage, sales: 1250, rating: 4.8 },
  { asin: 'B0YYYYYYYY', title: 'Best Seller Item B - Bluetooth...', image: placeholderImage, sales: 890, rating: 4.6 },
  { asin: 'B0ZZZZZZZZ', title: 'New Release C - Smart Home...', image: placeholderImage, sales: 560, rating: 4.4 },
  { asin: 'B0AAAAAAAA', title: 'Featured Product D - USB-C...', image: placeholderImage, sales: 430, rating: 4.7 },
  { asin: 'B0BBBBBBBB', title: 'Top Rated E - LED Lighting...', image: placeholderImage, sales: 320, rating: 4.9 }
])

const strategies = ref<Strategy[]>([
  { id: 'conservative', name: '保守型', icon: '🛡️', description: '低风险，稳定ACOS，适合成熟产品' },
  { id: 'balanced', name: '均衡型', icon: '⚖️', description: '平衡增长与成本，适合大多数产品' },
  { id: 'aggressive', name: '激进型', icon: '🚀', description: '追求快速增长，适合新品推广' },
  { id: 'brand-defense', name: '品牌防守', icon: '🏰', description: '保护品牌词，阻止竞争对手' }
])

const selectedProductsDetails = computed(() => {
  return products.value.filter(p => selectedProducts.value.includes(p.asin))
})

const brandKeywords = ref(15)
const nonBrandKeywords = ref(42)
const competitorKeywords = ref(28)

const totalCampaigns = computed(() => selectedProducts.value.length * 3)
const totalAdGroups = computed(() => selectedProducts.value.length * 6)
const totalKeywords = computed(() => {
  const base = (brandKeywords.value + nonBrandKeywords.value) * selectedProducts.value.length
  return selectedStrategy.value === 'aggressive' ? base + competitorKeywords.value * selectedProducts.value.length : base
})
const estimatedDailySpend = computed(() => (dailyBudget.value * selectedProducts.value.length).toFixed(2))
const suggestedBudget = computed(() => Math.round(dailyBudget.value * 1.2))

const currentStrategyName = computed(() => {
  return strategies.value.find(s => s.id === selectedStrategy.value)?.name || ''
})

const canProceed = computed(() => {
  if (currentStep.value === 0) return selectedProducts.value.length > 0
  if (currentStep.value === 1) return selectedStrategy.value !== ''
  return true
})

const toggleProduct = (asin: string) => {
  const index = selectedProducts.value.indexOf(asin)
  if (index === -1) {
    selectedProducts.value.push(asin)
  } else {
    selectedProducts.value.splice(index, 1)
  }
}

const createAds = async () => {
  creating.value = true
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 2000))
  creating.value = false
  // Show success message
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.smart-creation {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-6;
}

.creation-header {
  text-align: center;
  margin-bottom: $space-6;
  
  .header-title {
    font-family: $font-heading;
    font-size: $text-h3;
    font-weight: 700;
    color: $color-text;
    margin: 0 0 $space-2;
  }
  
  .header-desc {
    font-size: $text-body;
    color: $color-secondary;
    margin: 0;
  }
}

.creation-wizard {
  margin-bottom: $space-8;
  
  .premium-steps {
    :deep(.el-step__title) {
      font-size: $text-small;
      color: $color-secondary;
      
      &.is-process,
      &.is-finish {
        color: $color-gold;
      }
    }
    
    :deep(.el-step__icon) {
      background: $color-bg;
      border-color: $color-border;
      
      &.is-process,
      &.is-finish {
        background: rgba($color-gold, 0.1);
        border-color: $color-gold;
        color: $color-gold;
      }
    }
  }
}

.step-content {
  min-height: 400px;
}

.step-panel {
  animation: fadeIn 0.3s ease;
  
  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $space-4;
    
    h4 {
      font-size: $text-h4;
      font-weight: 600;
      color: $color-text;
      margin: 0;
    }
    
    .search-input {
      width: 300px;
    }
  }
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: $space-4;
  margin-bottom: $space-4;
  
  .product-card {
    position: relative;
    display: flex;
    align-items: center;
    gap: $space-3;
    padding: $space-4;
    background: $color-bg;
    border: 2px solid $color-border;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      border-color: rgba($color-gold, 0.3);
    }
    
    &.selected {
      border-color: $color-gold;
      background: rgba($color-gold, 0.05);
    }
    
    .product-image {
      width: 60px;
      height: 60px;
      border-radius: $radius-md;
      object-fit: cover;
    }
    
    .product-info {
      flex: 1;
      min-width: 0;
      
      .product-asin {
        display: block;
        font-size: $text-small;
        font-weight: 600;
        color: $color-gold;
      }
      
      .product-title {
        display: block;
        font-size: $text-small;
        color: $color-text;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      
      .product-stats {
        margin-top: $space-1;
        
        .stat {
          font-size: $text-caption;
          color: $color-secondary;
          margin-right: $space-3;
        }
      }
    }
    
    .selection-badge {
      position: absolute;
      top: -8px;
      right: -8px;
      width: 24px;
      height: 24px;
      background: $color-gold;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: $color-bg;
      font-size: 12px;
      font-weight: bold;
    }
  }
}

.selected-count {
  text-align: center;
  font-size: $text-body;
  color: $color-secondary;
  
  strong {
    color: $color-gold;
  }
}

.strategy-options {
  margin-bottom: $space-6;
  
  h4 {
    font-size: $text-h4;
    font-weight: 600;
    color: $color-text;
    margin: 0 0 $space-4;
  }
}

.strategy-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $space-4;
  
  .strategy-card {
    display: flex;
    align-items: center;
    gap: $space-4;
    padding: $space-4;
    background: $color-bg;
    border: 2px solid $color-border;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      border-color: rgba($color-gold, 0.3);
    }
    
    &.selected {
      border-color: $color-gold;
      background: rgba($color-gold, 0.05);
    }
    
    .strategy-icon {
      font-size: 32px;
    }
    
    .strategy-info {
      flex: 1;
      
      .strategy-name {
        display: block;
        font-size: $text-body;
        font-weight: 600;
        color: $color-text;
      }
      
      .strategy-desc {
        display: block;
        font-size: $text-small;
        color: $color-secondary;
      }
    }
  }
}

.strategy-settings {
  h4 {
    font-size: $text-h4;
    font-weight: 600;
    color: $color-text;
    margin: 0 0 $space-4;
  }
}

.settings-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $space-4;
  
  .setting-item {
    display: flex;
    align-items: center;
    gap: $space-3;
    
    label {
      font-size: $text-small;
      color: $color-secondary;
      min-width: 80px;
    }
    
    .unit {
      font-size: $text-small;
      color: $color-secondary;
    }
  }
}

.structure-preview {
  margin-bottom: $space-6;
  
  h4 {
    font-size: $text-h4;
    font-weight: 600;
    color: $color-text;
    margin: 0 0 $space-4;
  }
}

.structure-tree {
  .tree-item {
    margin-bottom: $space-4;
    
    .tree-header {
      display: flex;
      align-items: center;
      gap: $space-2;
      padding: $space-3;
      background: rgba($color-gold, 0.1);
      border-radius: $radius-md;
      
      .tree-icon {
        font-size: 20px;
      }
      
      .tree-label {
        font-weight: 600;
        color: $color-gold;
      }
      
      .tree-badge {
        font-size: $text-small;
        color: $color-secondary;
        margin-left: auto;
      }
    }
    
    .tree-children {
      padding-left: $space-6;
      border-left: 2px solid $color-border;
      margin-left: $space-4;
      margin-top: $space-2;
    }
    
    .tree-child {
      display: flex;
      align-items: center;
      gap: $space-2;
      padding: $space-2 $space-3;
      margin-bottom: $space-1;
      
      .child-icon {
        width: 28px;
        height: 28px;
        border-radius: $radius-sm;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        
        &.auto { background: rgba(#8B5CF6, 0.15); }
        &.brand { background: rgba($color-gold, 0.15); }
        &.nonbrand { background: rgba(#10B981, 0.15); }
        &.competitor { background: rgba(#EF4444, 0.15); }
      }
      
      .child-label {
        font-size: $text-small;
        color: $color-text;
        flex: 1;
      }
      
      .child-status,
      .child-keywords {
        font-size: $text-caption;
        color: $color-secondary;
      }
    }
  }
}

.structure-summary {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $space-4;
  padding: $space-4;
  background: $color-bg;
  border-radius: $radius-lg;
  
  .summary-item {
    text-align: center;
    
    .summary-label {
      display: block;
      font-size: $text-small;
      color: $color-secondary;
      margin-bottom: $space-1;
    }
    
    .summary-value {
      font-family: $font-heading;
      font-size: $text-h3;
      font-weight: 700;
      color: $color-text;
      
      &.gold {
        color: $color-gold;
      }
    }
  }
}

.confirm-summary {
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
  
  .confirm-icon {
    font-size: 64px;
    margin-bottom: $space-4;
  }
  
  h4 {
    font-family: $font-heading;
    font-size: $text-h3;
    font-weight: 700;
    color: $color-text;
    margin: 0 0 $space-2;
  }
  
  .confirm-desc {
    font-size: $text-body;
    color: $color-secondary;
    margin: 0 0 $space-6;
  }
}

.confirm-details {
  background: $color-bg;
  border-radius: $radius-lg;
  padding: $space-4;
  margin-bottom: $space-4;
  
  .detail-row {
    display: flex;
    justify-content: space-between;
    padding: $space-2 0;
    border-bottom: 1px solid $color-border;
    
    &:last-child {
      border-bottom: none;
    }
    
    .detail-label {
      color: $color-secondary;
    }
    
    .detail-value {
      font-weight: 600;
      color: $color-text;
    }
  }
}

.ai-recommendation {
  background: rgba($color-gold, 0.1);
  border: 1px solid rgba($color-gold, 0.3);
  border-radius: $radius-lg;
  padding: $space-4;
  text-align: left;
  
  .recommendation-header {
    display: flex;
    align-items: center;
    gap: $space-2;
    margin-bottom: $space-2;
    
    .rec-icon {
      font-size: 20px;
    }
    
    .rec-title {
      font-weight: 600;
      color: $color-gold;
    }
  }
  
  .rec-content {
    font-size: $text-small;
    color: $color-secondary;
    margin: 0;
    line-height: 1.6;
    
    strong {
      color: $color-gold;
    }
  }
}

.creation-footer {
  display: flex;
  justify-content: center;
  gap: $space-4;
  margin-top: $space-6;
  padding-top: $space-6;
  border-top: 1px solid $color-border;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

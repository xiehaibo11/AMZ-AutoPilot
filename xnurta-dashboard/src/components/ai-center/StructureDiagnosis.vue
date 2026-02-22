<template>
  <div class="structure-diagnosis">
    <!-- Header -->
    <div class="diagnosis-header">
      <div class="header-left">
        <span class="header-icon">🔍</span>
        <h3 class="header-title">广告结构诊断</h3>
      </div>
      <div class="header-actions">
        <el-select v-model="selectedAsin" placeholder="选择ASIN" class="asin-select">
          <el-option 
            v-for="asin in asinList" 
            :key="asin.value" 
            :label="asin.label" 
            :value="asin.value" 
          />
        </el-select>
        <el-button type="primary" class="diagnose-btn" @click="runDiagnosis">
          开始诊断
        </el-button>
      </div>
    </div>

    <!-- Product Info -->
    <div v-if="productInfo" class="product-info-card">
      <div class="product-image">
        <img :src="productInfo.image" :alt="productInfo.title" />
      </div>
      <div class="product-details">
        <h4 class="product-title">{{ productInfo.title }}</h4>
        <div class="product-meta">
          <span class="meta-item">
            <span class="label">父ASIN:</span>
            <span class="value">{{ productInfo.parentAsin }}</span>
          </span>
          <span class="meta-item">
            <span class="label">价格:</span>
            <span class="value">${{ productInfo.price }}</span>
          </span>
          <span class="meta-item">
            <span class="label">ASIN数:</span>
            <span class="value">{{ productInfo.asinCount }}</span>
          </span>
          <span class="meta-item">
            <span class="label">预算:</span>
            <span class="value">${{ formatNumber(productInfo.budget) }}</span>
          </span>
          <span class="meta-item">
            <span class="label">广告活动:</span>
            <span class="value">{{ productInfo.campaigns }}</span>
          </span>
        </div>
      </div>
      <div class="health-score" :class="getHealthClass(healthScore)">
        <div class="score-icon">{{ getHealthIcon(healthScore) }}</div>
        <div class="score-text">
          <span class="score-label">商品健康度</span>
          <span class="score-value">{{ getHealthText(healthScore) }}</span>
        </div>
      </div>
    </div>

    <!-- Diagnosis Results -->
    <div class="diagnosis-results">
      <div class="results-header">
        <span class="results-icon">📊</span>
        <span class="results-title">广告结构诊断</span>
      </div>
      
      <div class="diagnosis-table">
        <div class="table-header">
          <span class="col type">类型</span>
          <span class="col standard">标准</span>
          <span class="col result">结果</span>
          <span class="col action">操作</span>
        </div>
        
        <div 
          v-for="item in diagnosisItems" 
          :key="item.id" 
          class="table-row"
        >
          <div class="col type">
            <span class="type-name">{{ item.type }}</span>
          </div>
          <div class="col standard">
            <span class="standard-text">{{ item.standard }}</span>
          </div>
          <div class="col result">
            <span 
              class="result-badge" 
              :class="item.status"
            >
              {{ item.status === 'pass' ? '已优化' : '待优化' }}
            </span>
          </div>
          <div class="col action">
            <el-button 
              v-if="item.status === 'pending'" 
              size="small" 
              text 
              type="primary"
              @click="expandItem(item)"
            >
              展开
              <span class="arrow">›</span>
            </el-button>
            <span v-else class="pass-icon">✓</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Structure Visualization -->
    <div class="structure-visualization">
      <div class="viz-header">
        <span class="viz-icon">📐</span>
        <span class="viz-title">推荐广告结构</span>
        <div class="structure-selector">
          <el-radio-group v-model="selectedStructure" size="small">
            <el-radio-button label="standard">标准结构</el-radio-button>
            <el-radio-button label="binary">分组结构</el-radio-button>
            <el-radio-button label="precise">精确结构</el-radio-button>
          </el-radio-group>
        </div>
      </div>
      
      <div class="structure-diagram">
        <!-- Standard Structure -->
        <div v-if="selectedStructure === 'standard'" class="diagram standard">
          <div class="diagram-row">
            <div class="campaign-box">Auto</div>
            <div class="campaign-box">Manual - Broad</div>
            <div class="campaign-box">Manual - Exact</div>
            <div class="campaign-box">Manual - ASIN</div>
          </div>
        </div>
        
        <!-- Binary Structure -->
        <div v-if="selectedStructure === 'binary'" class="diagram binary">
          <div class="diagram-row">
            <div class="campaign-box single">Auto</div>
            <div class="campaign-group">
              <div class="group-label">Manual</div>
              <div class="adgroup-row">
                <div class="adgroup-box">Adgroup - Broad</div>
                <div class="adgroup-box">Adgroup - Exact</div>
                <div class="adgroup-box">Adgroup - ASIN</div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Precise Structure -->
        <div v-if="selectedStructure === 'precise'" class="diagram precise">
          <div class="diagram-col">
            <div class="campaign-box small">Auto - Loose Match</div>
            <div class="campaign-box small">Auto - Close Match</div>
            <div class="campaign-box small">Auto - Substitutes</div>
            <div class="campaign-box small">Auto - Complements</div>
          </div>
          <div class="diagram-col">
            <div class="campaign-box small">Manual - Broad - keyword1</div>
            <div class="campaign-box small">Manual - Broad - keyword2</div>
            <div class="campaign-box small">Manual - Broad - keyword3</div>
            <div class="campaign-box small">Manual - Broad - ...</div>
          </div>
          <div class="diagram-col">
            <div class="campaign-box small">Manual - Exact - keyword1</div>
            <div class="campaign-box small">Manual - Exact - keyword2</div>
            <div class="campaign-box small">Manual - Exact - keyword3</div>
            <div class="campaign-box small">Manual - Exact - ...</div>
          </div>
          <div class="diagram-col">
            <div class="campaign-box small">Manual - ASIN1</div>
            <div class="campaign-box small">Manual - ASIN2</div>
            <div class="campaign-box small">Manual - ASIN3</div>
            <div class="campaign-box small">Manual - ...</div>
          </div>
        </div>
      </div>
      
      <div class="legend">
        <div class="legend-item">
          <span class="legend-color campaign"></span>
          <span class="legend-label">Campaign</span>
        </div>
        <div class="legend-item">
          <span class="legend-color adgroup"></span>
          <span class="legend-label">Adgroup</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface DiagnosisItem {
  id: string
  type: string
  standard: string
  status: 'pass' | 'pending'
}

const selectedAsin = ref('B07J2Z5DBM')
const selectedStructure = ref('standard')

const asinList = ref([
  { value: 'B07J2Z5DBM', label: 'B07J2Z5DBM - TOZO T10 蓝牙耳机' },
  { value: 'B08N5WRWNW', label: 'B08N5WRWNW - 无线充电器' },
  { value: 'B09XYZ1234', label: 'B09XYZ1234 - 手机壳' }
])

const productInfo = ref({
  image: 'https://via.placeholder.com/80x80',
  title: 'TOZO T10 Bluetooth 5.0 Wireless Earbuds with Wireless Charging Case IPX8...',
  parentAsin: 'B07J2Z5DBM',
  price: '32.89',
  asinCount: 1,
  budget: 1520.38,
  campaigns: 10
})

const healthScore = ref('poor') // 'good', 'fair', 'poor'

const diagnosisItems = ref<DiagnosisItem[]>([
  {
    id: '1',
    type: '推广商品拆分投放',
    standard: '同一个广告组内，推广商品仅包含单个父ASIN下的商品',
    status: 'pending'
  },
  {
    id: '2',
    type: '定向匹配方式拆分投放',
    standard: '同一个广告组内，仅包含一种匹配方式的定向',
    status: 'pending'
  },
  {
    id: '3',
    type: '品牌、非品牌定向拆分投放',
    standard: '品牌、非品牌定向，应在不同广告活动内分别投放',
    status: 'pending'
  },
  {
    id: '4',
    type: '策略完整覆盖',
    standard: '预算充足情况下，投放策略应足够完善',
    status: 'pending'
  },
  {
    id: '5',
    type: '定向花费平衡',
    standard: '广告活动内每个定向应有充足预算',
    status: 'pending'
  }
])

const formatNumber = (num: number) => {
  return num.toLocaleString('en-US', { minimumFractionDigits: 2 })
}

const getHealthClass = (score: string) => {
  const classes: Record<string, string> = {
    good: 'health-good',
    fair: 'health-fair',
    poor: 'health-poor'
  }
  return classes[score] || 'health-fair'
}

const getHealthIcon = (score: string) => {
  const icons: Record<string, string> = {
    good: '😊',
    fair: '😐',
    poor: '😞'
  }
  return icons[score] || '😐'
}

const getHealthText = (score: string) => {
  const texts: Record<string, string> = {
    good: '较好',
    fair: '一般',
    poor: '较差'
  }
  return texts[score] || '一般'
}

const runDiagnosis = () => {
  console.log('Running diagnosis for:', selectedAsin.value)
}

const expandItem = (item: DiagnosisItem) => {
  console.log('Expand item:', item.id)
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.structure-diagnosis {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-6;
}

.diagnosis-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $space-6;
  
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
  
  .header-actions {
    display: flex;
    gap: $space-3;
  }
  
  .asin-select {
    width: 280px;
  }
  
  .diagnose-btn {
    background: $color-gold;
    border-color: $color-gold;
    
    &:hover {
      background: $color-gold-dark;
      border-color: $color-gold-dark;
    }
  }
}

.product-info-card {
  display: flex;
  align-items: center;
  gap: $space-5;
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-5;
  margin-bottom: $space-6;
  
  .product-image {
    flex-shrink: 0;
    width: 80px;
    height: 80px;
    border-radius: $radius-md;
    overflow: hidden;
    background: $color-bg;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  
  .product-details {
    flex: 1;
    
    .product-title {
      font-family: $font-heading;
      font-size: $text-body;
      font-weight: 600;
      color: $color-text;
      margin: 0 0 $space-3;
    }
    
    .product-meta {
      display: flex;
      flex-wrap: wrap;
      gap: $space-4;
      
      .meta-item {
        font-size: $text-small;
        
        .label {
          color: $color-secondary;
          margin-right: $space-1;
        }
        
        .value {
          color: $color-text;
          font-weight: 500;
        }
      }
    }
  }
  
  .health-score {
    display: flex;
    align-items: center;
    gap: $space-3;
    padding: $space-4 $space-5;
    border-radius: $radius-lg;
    
    &.health-good {
      background: rgba($color-gold, 0.1);
      .score-value { color: $color-gold; }
    }
    
    &.health-fair {
      background: rgba($color-warning, 0.1);
      .score-value { color: $color-warning; }
    }
    
    &.health-poor {
      background: rgba($color-error, 0.1);
      .score-value { color: $color-error; }
    }
    
    .score-icon {
      font-size: $text-h2;
    }
    
    .score-text {
      display: flex;
      flex-direction: column;
      
      .score-label {
        font-size: $text-caption;
        color: $color-secondary;
      }
      
      .score-value {
        font-family: $font-heading;
        font-size: $text-body;
        font-weight: 600;
      }
    }
  }
}

.diagnosis-results {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-5;
  margin-bottom: $space-6;
  
  .results-header {
    display: flex;
    align-items: center;
    gap: $space-2;
    margin-bottom: $space-4;
    
    .results-icon {
      font-size: $text-h4;
    }
    
    .results-title {
      font-family: $font-heading;
      font-size: $text-body;
      font-weight: 600;
      color: $color-text;
    }
  }
}

.diagnosis-table {
  .table-header {
    display: flex;
    padding: $space-3 $space-4;
    background: $color-bg;
    border-radius: $radius-md;
    margin-bottom: $space-2;
    
    .col {
      font-size: $text-small;
      font-weight: 600;
      color: $color-secondary;
    }
  }
  
  .table-row {
    display: flex;
    padding: $space-4;
    border-bottom: 1px solid $color-border;
    
    &:last-child {
      border-bottom: none;
    }
    
    &:hover {
      background: rgba($color-gold, 0.02);
    }
  }
  
  .col {
    &.type {
      flex: 0 0 180px;
    }
    
    &.standard {
      flex: 1;
    }
    
    &.result {
      flex: 0 0 100px;
      text-align: center;
    }
    
    &.action {
      flex: 0 0 80px;
      text-align: right;
    }
  }
  
  .type-name {
    font-size: $text-small;
    font-weight: 500;
    color: $color-text;
  }
  
  .standard-text {
    font-size: $text-small;
    color: $color-secondary;
  }
  
  .result-badge {
    display: inline-block;
    padding: $space-1 $space-3;
    border-radius: $radius-full;
    font-size: $text-caption;
    font-weight: 500;
    
    &.pass {
      background: rgba($color-gold, 0.1);
      color: $color-gold;
    }
    
    &.pending {
      background: rgba($color-error, 0.1);
      color: $color-error;
    }
  }
  
  .pass-icon {
    color: $color-gold;
  }
  
  .arrow {
    margin-left: $space-1;
  }
}

.structure-visualization {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-5;
  
  .viz-header {
    display: flex;
    align-items: center;
    gap: $space-3;
    margin-bottom: $space-5;
    
    .viz-icon {
      font-size: $text-h4;
    }
    
    .viz-title {
      font-family: $font-heading;
      font-size: $text-body;
      font-weight: 600;
      color: $color-text;
    }
    
    .structure-selector {
      margin-left: auto;
    }
  }
}

.structure-diagram {
  min-height: 200px;
  
  .diagram {
    &.standard {
      .diagram-row {
        display: flex;
        gap: $space-4;
        justify-content: center;
      }
    }
    
    &.binary {
      .diagram-row {
        display: flex;
        gap: $space-6;
        justify-content: center;
        align-items: flex-start;
      }
      
      .campaign-group {
        .group-label {
          background: $color-gold;
          color: white;
          padding: $space-3 $space-6;
          border-radius: $radius-md $radius-md 0 0;
          font-size: $text-small;
          font-weight: 600;
          text-align: center;
        }
        
        .adgroup-row {
          display: flex;
          gap: $space-3;
          padding: $space-4;
          background: rgba($color-gold, 0.1);
          border-radius: 0 0 $radius-md $radius-md;
        }
      }
    }
    
    &.precise {
      display: flex;
      gap: $space-4;
      justify-content: center;
      
      .diagram-col {
        display: flex;
        flex-direction: column;
        gap: $space-2;
      }
    }
  }
  
  .campaign-box {
    background: $color-gold;
    color: white;
    padding: $space-3 $space-5;
    border-radius: $radius-md;
    font-size: $text-small;
    font-weight: 500;
    text-align: center;
    min-width: 140px;
    
    &.single {
      align-self: flex-start;
    }
    
    &.small {
      min-width: 180px;
      padding: $space-2 $space-4;
      font-size: $text-caption;
    }
  }
  
  .adgroup-box {
    background: rgba($color-gold, 0.3);
    color: $color-text;
    padding: $space-2 $space-4;
    border-radius: $radius-sm;
    font-size: $text-caption;
    font-weight: 500;
  }
}

.legend {
  display: flex;
  justify-content: center;
  gap: $space-6;
  margin-top: $space-5;
  padding-top: $space-4;
  border-top: 1px solid $color-border;
  
  .legend-item {
    display: flex;
    align-items: center;
    gap: $space-2;
  }
  
  .legend-color {
    width: 16px;
    height: 16px;
    border-radius: $radius-sm;
    
    &.campaign {
      background: $color-gold;
    }
    
    &.adgroup {
      background: rgba($color-gold, 0.3);
    }
  }
  
  .legend-label {
    font-size: $text-small;
    color: $color-secondary;
  }
}
</style>

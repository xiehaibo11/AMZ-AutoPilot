<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref('ad-warning')

// Mock Data
const adWarnings = ref([
  { id: 1, name: 'SP-Brand Keywords', acos: 65.2, trend: 28.5, spend: 1250.00 },
  { id: 2, name: 'SP-Auto Campaign', acos: 58.3, trend: 22.1, spend: 980.50 },
  { id: 3, name: 'SB-Video Ads', acos: 72.1, trend: 35.8, spend: 560.00 }
])

const adPotentials = ref([
  { id: 1, name: 'SP-New Products', acos: 18.5, trend: -15.2, spend: 450.00 },
  { id: 2, name: 'SD-Retargeting', acos: 22.3, trend: -12.8, spend: 680.00 },
  { id: 3, name: 'SP-Category KW', acos: 25.1, trend: -8.5, spend: 320.00 }
])

const productWarnings = ref([
  { id: 1, asin: 'B08XYZ123', name: '产品A', tacos: 35.5, trend: 45.2, sales: 2500.00 },
  { id: 2, asin: 'B08ABC456', name: '产品B', tacos: 42.1, trend: 38.7, sales: 1800.00 }
])

const productPotentials = ref([
  { id: 1, asin: 'B08DEF789', name: '产品C', tacos: 8.5, trend: -25.3, sales: 5200.00 },
  { id: 2, asin: 'B08GHI012', name: '产品D', tacos: 12.2, trend: -18.6, sales: 3800.00 }
])

const tabs = [
  { name: 'ad-warning', label: '广告预警', count: 3 },
  { name: 'ad-potential', label: '潜力广告', count: 3 },
  { name: 'product-warning', label: '商品预警', count: 2 },
  { name: 'product-potential', label: '潜力商品', count: 2 }
]
</script>

<template>
  <div class="core-focus">
    <div class="card-header">
      <h3 class="card-title">核心关注</h3>
      <span class="card-subtitle">近7天数据</span>
    </div>
    
    <!-- Tabs -->
    <div class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        class="tab-btn"
        :class="{ active: activeTab === tab.name }"
        @click="activeTab = tab.name"
      >
        {{ tab.label }}
        <span class="tab-count">{{ tab.count }}</span>
      </button>
    </div>
    
    <!-- Content -->
    <div class="content">
      <!-- 广告预警 -->
      <div v-if="activeTab === 'ad-warning'" class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>广告活动</th>
              <th>ACOS</th>
              <th>环比</th>
              <th>花费</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in adWarnings" :key="item.id">
              <td class="name-cell">{{ item.name }}</td>
              <td data-type="number">{{ item.acos.toFixed(2) }}%</td>
              <td>
                <span class="trend trend-up">↑ {{ item.trend.toFixed(1) }}%</span>
              </td>
              <td data-type="number">${{ item.spend.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- 潜力广告 -->
      <div v-if="activeTab === 'ad-potential'" class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>广告活动</th>
              <th>ACOS</th>
              <th>环比</th>
              <th>花费</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in adPotentials" :key="item.id">
              <td class="name-cell">{{ item.name }}</td>
              <td data-type="number">{{ item.acos.toFixed(2) }}%</td>
              <td>
                <span class="trend trend-down">↓ {{ Math.abs(item.trend).toFixed(1) }}%</span>
              </td>
              <td data-type="number">${{ item.spend.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- 商品预警 -->
      <div v-if="activeTab === 'product-warning'" class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>ASIN</th>
              <th>商品名称</th>
              <th>TACOS</th>
              <th>环比</th>
              <th>销售额</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in productWarnings" :key="item.id">
              <td class="asin-cell">{{ item.asin }}</td>
              <td class="name-cell">{{ item.name }}</td>
              <td data-type="number">{{ item.tacos.toFixed(2) }}%</td>
              <td>
                <span class="trend trend-up">↑ {{ item.trend.toFixed(1) }}%</span>
              </td>
              <td data-type="number">${{ item.sales.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- 潜力商品 -->
      <div v-if="activeTab === 'product-potential'" class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>ASIN</th>
              <th>商品名称</th>
              <th>TACOS</th>
              <th>环比</th>
              <th>销售额</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in productPotentials" :key="item.id">
              <td class="asin-cell">{{ item.asin }}</td>
              <td class="name-cell">{{ item.name }}</td>
              <td data-type="number">{{ item.tacos.toFixed(2) }}%</td>
              <td>
                <span class="trend trend-down">↓ {{ Math.abs(item.trend).toFixed(1) }}%</span>
              </td>
              <td data-type="number">${{ item.sales.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Footer -->
    <div class="card-footer">
      <el-button type="primary" text>
        查看全部 <el-icon class="el-icon--right"><ArrowRight /></el-icon>
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.core-focus {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
}

.card-header {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

.card-title {
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.card-subtitle {
  font-size: 13px;
  color: var(--color-text-muted);
}

.tabs {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-border-subtle);
  padding-bottom: var(--space-3);
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: var(--color-border-strong);
    color: var(--color-text);
  }
  
  &.active {
    background: var(--color-cta);
    border-color: var(--color-cta);
    color: white;
    
    .tab-count {
      background: rgba(255, 255, 255, 0.2);
      color: white;
    }
  }
}

.tab-count {
  padding: 2px 8px;
  background: var(--color-muted);
  border-radius: 10px;
  font-size: 11px;
  font-weight: 600;
}

.data-table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  
  th {
    background: var(--color-surface);
    font-weight: 600;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--color-text-secondary);
    padding: var(--space-3) var(--space-4);
    text-align: left;
    border-bottom: 1px solid var(--color-border);
  }
  
  td {
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid var(--color-border-subtle);
    font-size: 14px;
    color: var(--color-text);
  }
  
  td[data-type="number"] {
    text-align: right;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }
  
  tr:hover td {
    background: var(--color-surface);
  }
}

.name-cell {
  font-weight: 500;
  color: var(--color-text);
}

.asin-cell {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-text-muted);
}

.trend {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 13px;
  font-weight: 600;
}

.trend-up {
  color: var(--color-positive); // 金色
}

.trend-down {
  color: var(--color-negative); // 深灰
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border-subtle);
}
</style>

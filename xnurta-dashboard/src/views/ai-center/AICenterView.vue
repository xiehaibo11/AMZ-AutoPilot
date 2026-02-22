<template>
  <div class="ai-center-view">
    <!-- Page Header -->
    <header class="page-header">
      <div class="header-content">
        <div class="title-section">
          <h1 class="page-title">
            <span class="title-icon">🤖</span>
            智能中心
          </h1>
          <p class="page-subtitle">AI驱动的智能广告管理，让优化更高效</p>
        </div>
        <div class="header-actions">
          <el-button type="primary" class="create-btn">
            <span class="btn-icon">✨</span>
            创建AI托管组
          </el-button>
        </div>
      </div>
      
      <!-- Quick Stats -->
      <div class="quick-stats">
        <div class="stat-card">
          <div class="stat-icon ai">🎯</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.totalAIGroups }}</span>
            <span class="stat-label">AI托管组</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon campaigns">📊</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.activeCampaigns }}</span>
            <span class="stat-label">活跃广告活动</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon optimization">⚡</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats.todayActions }}</span>
            <span class="stat-label">今日优化动作</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon savings">💰</div>
          <div class="stat-info">
            <span class="stat-value">${{ formatNumber(stats.monthlySavings) }}</span>
            <span class="stat-label">本月节省花费</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Tab Navigation -->
    <div class="tab-nav">
      <el-tabs v-model="activeTab" class="premium-tabs">
        <el-tab-pane label="AI托管组" name="hosting">
          <template #label>
            <span class="tab-label">
              <span class="tab-icon">🤖</span>
              AI托管组
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane label="结构诊断" name="diagnosis">
          <template #label>
            <span class="tab-label">
              <span class="tab-icon">🔍</span>
              结构诊断
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane label="智能创建" name="creation">
          <template #label>
            <span class="tab-label">
              <span class="tab-icon">✨</span>
              智能创建
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane label="AI通知" name="notifications">
          <template #label>
            <span class="tab-label">
              <span class="tab-icon">🔔</span>
              AI通知
            </span>
          </template>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- Main Content -->
    <main class="main-content">
      <!-- AI Hosting Groups Tab -->
      <div v-if="activeTab === 'hosting'" class="tab-content">
        <AIHostingGroup />
      </div>

      <!-- Structure Diagnosis Tab -->
      <div v-if="activeTab === 'diagnosis'" class="tab-content">
        <StructureDiagnosis />
      </div>

      <!-- Smart Creation Tab -->
      <div v-if="activeTab === 'creation'" class="tab-content">
        <SmartCreation />
      </div>

      <!-- AI Notifications Tab -->
      <div v-if="activeTab === 'notifications'" class="tab-content">
        <AINotifications />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AIHostingGroup from '@/components/ai-center/AIHostingGroup.vue'
import StructureDiagnosis from '@/components/ai-center/StructureDiagnosis.vue'
import SmartCreation from '@/components/ai-center/SmartCreation.vue'
import AINotifications from '@/components/ai-center/AINotifications.vue'

const activeTab = ref('hosting')

const stats = ref({
  totalAIGroups: 12,
  activeCampaigns: 156,
  todayActions: 847,
  monthlySavings: 15420.50
})

const formatNumber = (num: number) => {
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.ai-center-view {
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
    .create-btn {
      background: linear-gradient(135deg, $color-gold 0%, darken($color-gold, 10%) 100%);
      border: none;
      padding: $space-3 $space-6;
      font-weight: 600;
      
      .btn-icon {
        margin-right: $space-2;
      }
      
      &:hover {
        background: linear-gradient(135deg, lighten($color-gold, 5%) 0%, $color-gold 100%);
      }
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
      
      &.ai { background: rgba($color-gold, 0.15); }
      &.campaigns { background: rgba(#F59E0B, 0.15); }
      &.optimization { background: rgba(#8B5CF6, 0.15); }
      &.savings { background: rgba(#10B981, 0.15); }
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

.tab-nav {
  background: $color-surface;
  border-bottom: 1px solid $color-border;
  padding: 0 $space-8;
  
  .premium-tabs {
    :deep(.el-tabs__header) {
      margin: 0;
    }
    
    :deep(.el-tabs__nav-wrap::after) {
      display: none;
    }
    
    :deep(.el-tabs__item) {
      height: 56px;
      line-height: 56px;
      font-size: $text-body;
      color: $color-secondary;
      
      &.is-active {
        color: $color-gold;
      }
      
      &:hover {
        color: $color-gold;
      }
    }
    
    :deep(.el-tabs__active-bar) {
      background: $color-gold;
      height: 3px;
    }
    
    .tab-label {
      display: flex;
      align-items: center;
      gap: $space-2;
      
      .tab-icon {
        font-size: 18px;
      }
    }
  }
}

.main-content {
  padding: $space-6 $space-8;
  
  .tab-content {
    animation: fadeIn 0.3s ease;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// Responsive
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

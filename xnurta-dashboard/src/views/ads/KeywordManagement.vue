<template>
  <div class="keyword-management-view">
    <!-- Page Header -->
    <header class="page-header">
      <div class="header-content">
        <div class="title-section">
          <h1 class="page-title">
            <span class="title-icon">🔑</span>
            关键词管理
          </h1>
          <p class="page-subtitle">高效管理广告关键词，优化投放效果</p>
        </div>
      </div>
    </header>

    <!-- Tab Navigation -->
    <div class="tab-nav">
      <el-tabs v-model="activeTab" class="premium-tabs">
        <el-tab-pane label="关键词库" name="library">
          <template #label>
            <span class="tab-label">
              <span class="tab-icon">📚</span>
              关键词库
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane label="关键词推荐" name="recommendation">
          <template #label>
            <span class="tab-label">
              <span class="tab-icon">💡</span>
              关键词推荐
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane label="否定关键词" name="negative">
          <template #label>
            <span class="tab-label">
              <span class="tab-icon">🚫</span>
              否定关键词
            </span>
          </template>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- Main Content -->
    <main class="main-content">
      <div v-if="activeTab === 'library'" class="tab-content">
        <KeywordLibrary />
      </div>
      <div v-if="activeTab === 'recommendation'" class="tab-content">
        <KeywordRecommendation />
      </div>
      <div v-if="activeTab === 'negative'" class="tab-content">
        <NegativeKeywords />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import KeywordLibrary from '@/components/ads/KeywordLibrary.vue'
import KeywordRecommendation from '@/components/ads/KeywordRecommendation.vue'
import NegativeKeywords from '@/components/ads/NegativeKeywords.vue'

const activeTab = ref('library')
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.keyword-management-view {
  min-height: 100vh;
  background: $color-bg;
}

.page-header {
  background: linear-gradient(135deg, $color-bg 0%, rgba($color-gold, 0.05) 100%);
  border-bottom: 1px solid $color-border;
  padding: $space-6 $space-8;
  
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
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

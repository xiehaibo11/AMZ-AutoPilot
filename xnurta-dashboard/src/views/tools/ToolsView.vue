<template>
  <div class="tools-view">
    <!-- Page Header -->
    <header class="page-header">
      <div class="header-content">
        <div class="title-section">
          <h1 class="page-title">
            <span class="title-icon">🛠️</span>
            效率工具
          </h1>
          <p class="page-subtitle">自动化规则与分时策略，提升广告管理效率</p>
        </div>
      </div>
    </header>

    <!-- Tools Grid -->
    <main class="main-content">
      <div class="tools-grid">
        <!-- Automation Rules Card -->
        <div class="tool-card" @click="navigateTo('/tools/automation')">
          <div class="tool-icon automation">🤖</div>
          <div class="tool-info">
            <h3 class="tool-title">自动化规则</h3>
            <p class="tool-desc">设置自动化规则，让系统自动执行竞价调整、预算管理等操作</p>
            <div class="tool-stats">
              <span class="stat">
                <span class="stat-value">{{ stats.automationRules }}</span>
                <span class="stat-label">条规则</span>
              </span>
              <span class="stat">
                <span class="stat-value">{{ stats.todayExecutions }}</span>
                <span class="stat-label">今日执行</span>
              </span>
            </div>
          </div>
          <span class="tool-arrow">→</span>
        </div>

        <!-- Time-Based Strategy Card -->
        <div class="tool-card" @click="showTimeStrategy = true">
          <div class="tool-icon time">⏰</div>
          <div class="tool-info">
            <h3 class="tool-title">分时策略</h3>
            <p class="tool-desc">基于分时数据制定高质量的分时竞价和预算策略</p>
            <div class="tool-stats">
              <span class="stat">
                <span class="stat-value">{{ stats.timeStrategies }}</span>
                <span class="stat-label">个策略</span>
              </span>
              <span class="stat">
                <span class="stat-value">{{ stats.campaigns }}</span>
                <span class="stat-label">广告活动</span>
              </span>
            </div>
          </div>
          <span class="tool-arrow">→</span>
        </div>

        <!-- Rank Tracking Card -->
        <div class="tool-card" @click="showRankTracking = true">
          <div class="tool-icon rank">📊</div>
          <div class="tool-info">
            <h3 class="tool-title">排名追踪</h3>
            <p class="tool-desc">监控关键词的广告排名和自然排名变化</p>
            <div class="tool-stats">
              <span class="stat">
                <span class="stat-value">{{ stats.trackedKeywords }}</span>
                <span class="stat-label">追踪词</span>
              </span>
              <span class="stat">
                <span class="stat-value">{{ stats.rankChanges }}</span>
                <span class="stat-label">排名变化</span>
              </span>
            </div>
          </div>
          <span class="tool-arrow">→</span>
        </div>

        <!-- Ad Position Lock Card -->
        <div class="tool-card" @click="showPositionLock = true">
          <div class="tool-icon position">🔒</div>
          <div class="tool-info">
            <h3 class="tool-title">广告卡位</h3>
            <p class="tool-desc">锁定广告位置，稳定关键词排名，控制广告预算</p>
            <div class="tool-stats">
              <span class="stat">
                <span class="stat-value">{{ stats.lockedPositions }}</span>
                <span class="stat-label">锁定词</span>
              </span>
              <span class="stat">
                <span class="stat-value">{{ stats.avgPosition }}</span>
                <span class="stat-label">平均位置</span>
              </span>
            </div>
          </div>
          <span class="tool-arrow">→</span>
        </div>

        <!-- Market Insight Card -->
        <div class="tool-card" @click="showMarketInsight = true">
          <div class="tool-icon market">🔍</div>
          <div class="tool-info">
            <h3 class="tool-title">市场洞察</h3>
            <p class="tool-desc">监控关键词搜索结果，分析品牌和产品曝光份额</p>
            <div class="tool-stats">
              <span class="stat">
                <span class="stat-value">{{ stats.monitoredWords }}</span>
                <span class="stat-label">监控词</span>
              </span>
              <span class="stat">
                <span class="stat-value">{{ stats.sovAnalysis }}</span>
                <span class="stat-label">SOV分析</span>
              </span>
            </div>
          </div>
          <span class="tool-arrow">→</span>
        </div>

        <!-- Custom Reports Card -->
        <div class="tool-card" @click="showCustomReports = true">
          <div class="tool-icon reports">📄</div>
          <div class="tool-info">
            <h3 class="tool-title">自定义报表</h3>
            <p class="tool-desc">跨店铺、跨广告类型的自定义数据下载中心</p>
            <div class="tool-stats">
              <span class="stat">
                <span class="stat-value">{{ stats.reportTemplates }}</span>
                <span class="stat-label">模板</span>
              </span>
              <span class="stat">
                <span class="stat-value">{{ stats.scheduledReports }}</span>
                <span class="stat-label">定时推送</span>
              </span>
            </div>
          </div>
          <span class="tool-arrow">→</span>
        </div>
      </div>

      <!-- Quick Actions -->
      <section class="quick-actions">
        <h2 class="section-title">快捷操作</h2>
        <div class="actions-grid">
          <div class="action-card">
            <span class="action-icon">📥</span>
            <span class="action-label">导出广告数据</span>
          </div>
          <div class="action-card">
            <span class="action-icon">📤</span>
            <span class="action-label">批量导入关键词</span>
          </div>
          <div class="action-card">
            <span class="action-icon">🔄</span>
            <span class="action-label">同步数据</span>
          </div>
          <div class="action-card">
            <span class="action-icon">⚙️</span>
            <span class="action-label">系统设置</span>
          </div>
        </div>
      </section>

      <!-- Recent Activity -->
      <section class="recent-activity">
        <h2 class="section-title">最近活动</h2>
        <div class="activity-list">
          <div class="activity-item" v-for="activity in recentActivities" :key="activity.id">
            <span class="activity-icon">{{ activity.icon }}</span>
            <div class="activity-content">
              <span class="activity-title">{{ activity.title }}</span>
              <span class="activity-time">{{ activity.time }}</span>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Time Strategy Dialog -->
    <el-dialog v-model="showTimeStrategy" title="分时策略" width="80%">
      <TimeBasedStrategy />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import TimeBasedStrategy from '@/components/tools/TimeBasedStrategy.vue'

const router = useRouter()

const showTimeStrategy = ref(false)
const showRankTracking = ref(false)
const showPositionLock = ref(false)
const showMarketInsight = ref(false)
const showCustomReports = ref(false)

const stats = ref({
  automationRules: 24,
  todayExecutions: 156,
  timeStrategies: 8,
  campaigns: 45,
  trackedKeywords: 128,
  rankChanges: 23,
  lockedPositions: 15,
  avgPosition: 2.3,
  monitoredWords: 56,
  sovAnalysis: 12,
  reportTemplates: 8,
  scheduledReports: 4
})

const recentActivities = ref([
  { id: '1', icon: '🤖', title: '自动化规则执行：降低竞价 15个关键词', time: '5分钟前' },
  { id: '2', icon: '📊', title: '排名追踪更新：3个关键词排名上升', time: '12分钟前' },
  { id: '3', icon: '⏰', title: '分时策略执行：切换到高峰时段竞价', time: '30分钟前' },
  { id: '4', icon: '📄', title: '自定义报表生成完成', time: '1小时前' },
  { id: '5', icon: '🔒', title: '广告卡位调整：关键词 "wireless earbuds" 位置锁定', time: '2小时前' }
])

const navigateTo = (path: string) => {
  router.push(path)
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.tools-view {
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

.main-content {
  padding: $space-6 $space-8;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $space-5;
  margin-bottom: $space-8;
  
  .tool-card {
    display: flex;
    align-items: flex-start;
    gap: $space-4;
    padding: $space-6;
    background: $color-surface;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      border-color: $color-gold;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
      
      .tool-arrow {
        transform: translateX(4px);
        opacity: 1;
      }
    }
    
    .tool-icon {
      width: 56px;
      height: 56px;
      border-radius: $radius-lg;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      flex-shrink: 0;
      
      &.automation { background: rgba($color-gold, 0.15); }
      &.time { background: rgba(#F59E0B, 0.15); }
      &.rank { background: rgba(#8B5CF6, 0.15); }
      &.position { background: rgba(#10B981, 0.15); }
      &.market { background: rgba(#EC4899, 0.15); }
      &.reports { background: rgba(#06B6D4, 0.15); }
    }
    
    .tool-info {
      flex: 1;
      
      .tool-title {
        font-family: $font-heading;
        font-size: $text-h4;
        font-weight: 600;
        color: $color-text;
        margin: 0 0 $space-2;
      }
      
      .tool-desc {
        font-size: $text-small;
        color: $color-secondary;
        margin: 0 0 $space-4;
        line-height: 1.5;
      }
      
      .tool-stats {
        display: flex;
        gap: $space-5;
        
        .stat {
          display: flex;
          flex-direction: column;
          
          .stat-value {
            font-family: $font-heading;
            font-size: $text-h4;
            font-weight: 700;
            color: $color-gold;
          }
          
          .stat-label {
            font-size: $text-caption;
            color: $color-muted;
          }
        }
      }
    }
    
    .tool-arrow {
      font-size: 24px;
      color: $color-gold;
      opacity: 0.5;
      transition: all 0.2s ease;
    }
  }
}

.quick-actions {
  margin-bottom: $space-8;
  
  .section-title {
    font-family: $font-heading;
    font-size: $text-h4;
    font-weight: 600;
    color: $color-text;
    margin: 0 0 $space-4;
  }
  
  .actions-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: $space-4;
    
    .action-card {
      display: flex;
      align-items: center;
      gap: $space-3;
      padding: $space-4;
      background: $color-surface;
      border: 1px solid $color-border;
      border-radius: $radius-lg;
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        border-color: $color-gold;
        background: rgba($color-gold, 0.05);
      }
      
      .action-icon {
        font-size: 24px;
      }
      
      .action-label {
        font-size: $text-small;
        font-weight: 500;
        color: $color-text;
      }
    }
  }
}

.recent-activity {
  .section-title {
    font-family: $font-heading;
    font-size: $text-h4;
    font-weight: 600;
    color: $color-text;
    margin: 0 0 $space-4;
  }
  
  .activity-list {
    background: $color-surface;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    
    .activity-item {
      display: flex;
      align-items: center;
      gap: $space-4;
      padding: $space-4 $space-5;
      border-bottom: 1px solid $color-border;
      
      &:last-child {
        border-bottom: none;
      }
      
      .activity-icon {
        font-size: 20px;
      }
      
      .activity-content {
        flex: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .activity-title {
          font-size: $text-small;
          color: $color-text;
        }
        
        .activity-time {
          font-size: $text-caption;
          color: $color-muted;
        }
      }
    }
  }
}

@media (max-width: 1200px) {
  .tools-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .tools-grid {
    grid-template-columns: 1fr;
  }
  
  .quick-actions .actions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>

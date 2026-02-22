<template>
  <div class="ai-notifications">
    <!-- Header -->
    <div class="notifications-header">
      <div class="header-left">
        <h3 class="header-title">AI通知中心</h3>
        <span class="unread-badge">{{ unreadCount }} 条未读</span>
      </div>
      <div class="header-right">
        <el-button text type="primary" @click="markAllRead">全部标为已读</el-button>
        <el-select v-model="filterType" placeholder="全部类型" class="type-filter">
          <el-option label="全部类型" value="" />
          <el-option label="优化建议" value="suggestion" />
          <el-option label="异常预警" value="warning" />
          <el-option label="AI操作日志" value="action" />
          <el-option label="学习阶段通知" value="learning" />
        </el-select>
        <el-date-picker 
          v-model="dateRange" 
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </div>
    </div>

    <!-- Notification Stats -->
    <div class="notification-stats">
      <div class="stat-item">
        <span class="stat-icon suggestion">💡</span>
        <div class="stat-info">
          <span class="stat-count">{{ stats.suggestions }}</span>
          <span class="stat-label">优化建议</span>
        </div>
      </div>
      <div class="stat-item">
        <span class="stat-icon warning">⚠️</span>
        <div class="stat-info">
          <span class="stat-count">{{ stats.warnings }}</span>
          <span class="stat-label">异常预警</span>
        </div>
      </div>
      <div class="stat-item">
        <span class="stat-icon action">🤖</span>
        <div class="stat-info">
          <span class="stat-count">{{ stats.actions }}</span>
          <span class="stat-label">今日AI操作</span>
        </div>
      </div>
      <div class="stat-item">
        <span class="stat-icon learning">📚</span>
        <div class="stat-info">
          <span class="stat-count">{{ stats.learning }}</span>
          <span class="stat-label">学习中托管组</span>
        </div>
      </div>
    </div>

    <!-- Notifications List -->
    <div class="notifications-list">
      <div 
        v-for="notification in filteredNotifications" 
        :key="notification.id"
        class="notification-card"
        :class="{ unread: !notification.read, [notification.type]: true }"
        @click="selectNotification(notification)"
      >
        <div class="notification-icon">
          {{ getNotificationIcon(notification.type) }}
        </div>
        
        <div class="notification-content">
          <div class="notification-header">
            <span class="notification-title">{{ notification.title }}</span>
            <span class="notification-time">{{ formatTime(notification.time) }}</span>
          </div>
          
          <p class="notification-message">{{ notification.message }}</p>
          
          <div class="notification-meta">
            <span class="meta-item">
              <span class="meta-icon">📦</span>
              {{ notification.asin }}
            </span>
            <span class="meta-item" v-if="notification.campaign">
              <span class="meta-icon">📊</span>
              {{ notification.campaign }}
            </span>
            <span class="meta-item" v-if="notification.impact">
              <span class="meta-icon">📈</span>
              影响: {{ notification.impact }}
            </span>
          </div>
          
          <!-- Action Buttons -->
          <div class="notification-actions" v-if="notification.type === 'suggestion'">
            <el-button size="small" type="primary" @click.stop="applyAction(notification)">
              采纳建议
            </el-button>
            <el-button size="small" @click.stop="ignoreAction(notification)">
              忽略
            </el-button>
            <el-button size="small" text @click.stop="viewDetails(notification)">
              查看详情
            </el-button>
          </div>
          
          <div class="notification-actions" v-if="notification.type === 'warning'">
            <el-button size="small" type="warning" @click.stop="handleWarning(notification)">
              立即处理
            </el-button>
            <el-button size="small" text @click.stop="viewDetails(notification)">
              查看详情
            </el-button>
          </div>
        </div>
        
        <div class="notification-indicator" v-if="!notification.read"></div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination-wrapper">
      <span class="total-count">共 {{ filteredNotifications.length }} 条通知</span>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[20, 50, 100]"
        layout="sizes, prev, pager, next"
        :total="filteredNotifications.length"
      />
    </div>

    <!-- Detail Drawer -->
    <el-drawer
      v-model="showDrawer"
      :title="selectedNotification?.title"
      size="500px"
    >
      <div class="notification-detail" v-if="selectedNotification">
        <div class="detail-section">
          <h4>通知详情</h4>
          <p>{{ selectedNotification.message }}</p>
        </div>
        
        <div class="detail-section" v-if="selectedNotification.details">
          <h4>详细数据</h4>
          <div class="detail-grid">
            <div class="detail-item" v-for="(value, key) in selectedNotification.details" :key="key">
              <span class="detail-label">{{ key }}</span>
              <span class="detail-value">{{ value }}</span>
            </div>
          </div>
        </div>
        
        <div class="detail-section" v-if="selectedNotification.recommendations">
          <h4>AI建议</h4>
          <ul class="recommendation-list">
            <li v-for="(rec, index) in selectedNotification.recommendations" :key="index">
              {{ rec }}
            </li>
          </ul>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Notification {
  id: string
  type: 'suggestion' | 'warning' | 'action' | 'learning'
  title: string
  message: string
  time: Date
  read: boolean
  asin?: string
  campaign?: string
  impact?: string
  details?: Record<string, string>
  recommendations?: string[]
}

const filterType = ref('')
const dateRange = ref<[Date, Date] | null>(null)
const currentPage = ref(1)
const pageSize = ref(20)
const showDrawer = ref(false)
const selectedNotification = ref<Notification | null>(null)

const stats = ref({
  suggestions: 12,
  warnings: 3,
  actions: 847,
  learning: 2
})

const notifications = ref<Notification[]>([
  {
    id: '1',
    type: 'suggestion',
    title: 'ACOS优化建议',
    message: 'AI检测到关键词"wireless earbuds"的ACOS持续高于目标值，建议降低竞价15%或添加否定关键词',
    time: new Date(Date.now() - 1000 * 60 * 30),
    read: false,
    asin: 'B0XXXXXXXX',
    campaign: 'Auto Campaign',
    impact: '预计节省$45/天',
    details: {
      '当前ACOS': '35.2%',
      '目标ACOS': '25%',
      '花费': '$120.50',
      '点击数': '245',
      '转化率': '8.2%'
    },
    recommendations: [
      '降低关键词竞价从$1.20到$1.02',
      '将低转化搜索词添加到否定关键词',
      '考虑暂停该关键词的广泛匹配'
    ]
  },
  {
    id: '2',
    type: 'warning',
    title: '预算即将耗尽',
    message: '广告活动"Summer Sale SP"今日预算使用率已达92%，预计下午2点前耗尽',
    time: new Date(Date.now() - 1000 * 60 * 60),
    read: false,
    asin: 'B0YYYYYYYY',
    campaign: 'Summer Sale SP',
    impact: '可能错过高峰时段曝光',
    details: {
      '日预算': '$150',
      '已花费': '$138',
      '剩余': '$12',
      '预计耗尽时间': '14:00'
    }
  },
  {
    id: '3',
    type: 'action',
    title: 'AI自动调价',
    message: 'AI已根据竞争数据自动调整15个关键词的竞价，平均降幅8%',
    time: new Date(Date.now() - 1000 * 60 * 90),
    read: true,
    asin: 'B0XXXXXXXX',
    campaign: 'Brand Defense',
    details: {
      '调整关键词数': '15',
      '平均调整幅度': '-8%',
      '预计节省': '$23.40/天'
    }
  },
  {
    id: '4',
    type: 'learning',
    title: 'AI学习阶段更新',
    message: 'AI托管组"新品推广组"已完成第一阶段学习，开始执行优化策略',
    time: new Date(Date.now() - 1000 * 60 * 120),
    read: true,
    asin: 'B0ZZZZZZZZ',
    campaign: '新品推广组',
    details: {
      '学习时长': '7天',
      '收集数据量': '12,450条',
      '已识别模式': '23个',
      '下一阶段': '精细优化'
    }
  },
  {
    id: '5',
    type: 'suggestion',
    title: '关键词扩展建议',
    message: '根据搜索词报告分析，发现3个高转化潜力关键词，建议添加到手动广告',
    time: new Date(Date.now() - 1000 * 60 * 180),
    read: false,
    asin: 'B0XXXXXXXX',
    impact: '预计增加$30/天销售额',
    recommendations: [
      'bluetooth earbuds with mic (转化率12.5%)',
      'wireless earphones for running (转化率10.2%)',
      'noise cancelling earbuds (转化率9.8%)'
    ]
  },
  {
    id: '6',
    type: 'warning',
    title: 'TACOS异常波动',
    message: '商品B0AAAAAAAA的TACOS较上周上升45%，需要关注',
    time: new Date(Date.now() - 1000 * 60 * 240),
    read: true,
    asin: 'B0AAAAAAAA',
    impact: '利润率下降风险',
    details: {
      '当前TACOS': '18.5%',
      '上周TACOS': '12.8%',
      '变化': '+45%',
      '主要原因': '竞争加剧'
    }
  }
])

const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)

const filteredNotifications = computed(() => {
  let result = notifications.value
  if (filterType.value) {
    result = result.filter(n => n.type === filterType.value)
  }
  return result
})

const getNotificationIcon = (type: string) => {
  const icons: Record<string, string> = {
    suggestion: '💡',
    warning: '⚠️',
    action: '🤖',
    learning: '📚'
  }
  return icons[type] || '📌'
}

const formatTime = (time: Date) => {
  const now = new Date()
  const diff = now.getTime() - time.getTime()
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  return `${days}天前`
}

const selectNotification = (notification: Notification) => {
  notification.read = true
  selectedNotification.value = notification
  showDrawer.value = true
}

const markAllRead = () => {
  notifications.value.forEach(n => n.read = true)
}

const applyAction = (notification: Notification) => {
  console.log('Apply action:', notification.id)
}

const ignoreAction = (notification: Notification) => {
  notification.read = true
}

const handleWarning = (notification: Notification) => {
  console.log('Handle warning:', notification.id)
}

const viewDetails = (notification: Notification) => {
  selectedNotification.value = notification
  showDrawer.value = true
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.ai-notifications {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-6;
}

.notifications-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $space-6;
  
  .header-left {
    display: flex;
    align-items: center;
    gap: $space-3;
    
    .header-title {
      font-family: $font-heading;
      font-size: $text-h3;
      font-weight: 700;
      color: $color-text;
      margin: 0;
    }
    
    .unread-badge {
      background: $color-gold;
      color: $color-bg;
      padding: $space-1 $space-3;
      border-radius: $radius-full;
      font-size: $text-caption;
      font-weight: 600;
    }
  }
  
  .header-right {
    display: flex;
    align-items: center;
    gap: $space-3;
    
    .type-filter {
      width: 140px;
    }
  }
}

.notification-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $space-4;
  margin-bottom: $space-6;
  
  .stat-item {
    display: flex;
    align-items: center;
    gap: $space-3;
    padding: $space-4;
    background: $color-bg;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    
    .stat-icon {
      width: 44px;
      height: 44px;
      border-radius: $radius-lg;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      
      &.suggestion { background: rgba($color-gold, 0.15); }
      &.warning { background: rgba(#F59E0B, 0.15); }
      &.action { background: rgba(#8B5CF6, 0.15); }
      &.learning { background: rgba(#10B981, 0.15); }
    }
    
    .stat-info {
      display: flex;
      flex-direction: column;
      
      .stat-count {
        font-family: $font-heading;
        font-size: $text-h4;
        font-weight: 700;
        color: $color-text;
      }
      
      .stat-label {
        font-size: $text-small;
        color: $color-secondary;
      }
    }
  }
}

.notifications-list {
  .notification-card {
    position: relative;
    display: flex;
    gap: $space-4;
    padding: $space-5;
    background: $color-bg;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    margin-bottom: $space-3;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      border-color: rgba($color-gold, 0.3);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }
    
    &.unread {
      background: rgba($color-gold, 0.02);
      border-color: rgba($color-gold, 0.2);
    }
    
    &.warning {
      border-left: 4px solid #F59E0B;
    }
    
    &.suggestion {
      border-left: 4px solid $color-gold;
    }
    
    &.action {
      border-left: 4px solid #8B5CF6;
    }
    
    &.learning {
      border-left: 4px solid #10B981;
    }
    
    .notification-icon {
      width: 48px;
      height: 48px;
      background: $color-surface;
      border-radius: $radius-lg;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      flex-shrink: 0;
    }
    
    .notification-content {
      flex: 1;
      min-width: 0;
      
      .notification-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: $space-2;
        
        .notification-title {
          font-size: $text-body;
          font-weight: 600;
          color: $color-text;
        }
        
        .notification-time {
          font-size: $text-caption;
          color: $color-muted;
        }
      }
      
      .notification-message {
        font-size: $text-small;
        color: $color-secondary;
        margin: 0 0 $space-3;
        line-height: 1.5;
      }
      
      .notification-meta {
        display: flex;
        flex-wrap: wrap;
        gap: $space-4;
        margin-bottom: $space-3;
        
        .meta-item {
          display: flex;
          align-items: center;
          gap: $space-1;
          font-size: $text-caption;
          color: $color-muted;
          
          .meta-icon {
            font-size: 12px;
          }
        }
      }
      
      .notification-actions {
        display: flex;
        gap: $space-2;
      }
    }
    
    .notification-indicator {
      position: absolute;
      top: $space-4;
      right: $space-4;
      width: 10px;
      height: 10px;
      background: $color-gold;
      border-radius: 50%;
    }
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: $space-4;
  
  .total-count {
    font-size: $text-small;
    color: $color-secondary;
  }
}

.notification-detail {
  .detail-section {
    margin-bottom: $space-6;
    
    h4 {
      font-size: $text-body;
      font-weight: 600;
      color: $color-text;
      margin: 0 0 $space-3;
    }
    
    p {
      font-size: $text-small;
      color: $color-secondary;
      line-height: 1.6;
      margin: 0;
    }
  }
  
  .detail-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $space-3;
    
    .detail-item {
      background: $color-bg;
      padding: $space-3;
      border-radius: $radius-md;
      
      .detail-label {
        display: block;
        font-size: $text-caption;
        color: $color-muted;
        margin-bottom: $space-1;
      }
      
      .detail-value {
        font-size: $text-body;
        font-weight: 600;
        color: $color-text;
      }
    }
  }
  
  .recommendation-list {
    margin: 0;
    padding-left: $space-5;
    
    li {
      font-size: $text-small;
      color: $color-secondary;
      margin-bottom: $space-2;
      line-height: 1.5;
    }
  }
}
</style>

<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref('account')
const displaySettings = ref({
  metric: 'acos',
  currency: 'USD',
  weekStart: 'monday',
  theme: 'light'
})
</script>

<template>
  <div class="settings-page">
    <div class="page-header">
      <h1 class="page-title">设置</h1>
    </div>
    
    <div class="settings-layout">
      <!-- Sidebar -->
      <aside class="settings-sidebar">
        <nav class="settings-nav">
          <button 
            class="nav-item" 
            :class="{ active: activeTab === 'account' }"
            @click="activeTab = 'account'"
          >
            <el-icon><User /></el-icon>
            账号信息
          </button>
          <button 
            class="nav-item" 
            :class="{ active: activeTab === 'display' }"
            @click="activeTab = 'display'"
          >
            <el-icon><Monitor /></el-icon>
            显示偏好
          </button>
          <button 
            class="nav-item" 
            :class="{ active: activeTab === 'notifications' }"
            @click="activeTab = 'notifications'"
          >
            <el-icon><Bell /></el-icon>
            通知设置
          </button>
          <button 
            class="nav-item" 
            :class="{ active: activeTab === 'team' }"
            @click="activeTab = 'team'"
          >
            <el-icon><UserFilled /></el-icon>
            团队管理
          </button>
        </nav>
      </aside>
      
      <!-- Content -->
      <main class="settings-content">
        <!-- Account Settings -->
        <div v-if="activeTab === 'account'" class="settings-section">
          <h2 class="section-title">账号信息</h2>
          <div class="form-group">
            <label class="form-label">邮箱</label>
            <el-input value="admin@example.com" disabled />
          </div>
          <div class="form-group">
            <label class="form-label">公司名称</label>
            <el-input placeholder="输入公司名称" />
          </div>
          <div class="form-group">
            <label class="form-label">时区</label>
            <el-select placeholder="选择时区" style="width: 100%">
              <el-option label="(UTC+08:00) 北京" value="Asia/Shanghai" />
              <el-option label="(UTC-08:00) 太平洋时间" value="America/Los_Angeles" />
            </el-select>
          </div>
          <el-button type="primary">保存更改</el-button>
        </div>
        
        <!-- Display Settings -->
        <div v-if="activeTab === 'display'" class="settings-section">
          <h2 class="section-title">显示偏好</h2>
          <div class="form-group">
            <label class="form-label">默认指标</label>
            <el-radio-group v-model="displaySettings.metric">
              <el-radio-button label="acos">ACOS</el-radio-button>
              <el-radio-button label="roas">ROAS</el-radio-button>
            </el-radio-group>
          </div>
          <div class="form-group">
            <label class="form-label">默认币种</label>
            <el-select v-model="displaySettings.currency" style="width: 200px">
              <el-option label="美元 (USD)" value="USD" />
              <el-option label="人民币 (CNY)" value="CNY" />
              <el-option label="欧元 (EUR)" value="EUR" />
            </el-select>
          </div>
          <div class="form-group">
            <label class="form-label">每周起始日</label>
            <el-select v-model="displaySettings.weekStart" style="width: 200px">
              <el-option label="周一" value="monday" />
              <el-option label="周日" value="sunday" />
            </el-select>
          </div>
          <div class="form-group">
            <label class="form-label">主题</label>
            <el-radio-group v-model="displaySettings.theme">
              <el-radio-button label="light">浅色</el-radio-button>
              <el-radio-button label="dark">深色</el-radio-button>
            </el-radio-group>
          </div>
          <el-button type="primary">保存更改</el-button>
        </div>
        
        <!-- Notifications -->
        <div v-if="activeTab === 'notifications'" class="settings-section">
          <h2 class="section-title">通知设置</h2>
          <p class="section-description">配置您希望接收的通知类型</p>
          <div class="notification-list">
            <div class="notification-item">
              <div class="notification-info">
                <span class="notification-title">预算耗尽提醒</span>
                <span class="notification-desc">当广告活动预算耗尽时发送通知</span>
              </div>
              <el-switch />
            </div>
            <div class="notification-item">
              <div class="notification-info">
                <span class="notification-title">ACOS 异常提醒</span>
                <span class="notification-desc">当 ACOS 超过设定阈值时发送通知</span>
              </div>
              <el-switch />
            </div>
            <div class="notification-item">
              <div class="notification-info">
                <span class="notification-title">AI 优化报告</span>
                <span class="notification-desc">每日 AI 托管组优化摘要</span>
              </div>
              <el-switch />
            </div>
          </div>
        </div>
        
        <!-- Team -->
        <div v-if="activeTab === 'team'" class="settings-section">
          <h2 class="section-title">团队管理</h2>
          <el-button type="primary" class="add-member-btn">
            <el-icon><Plus /></el-icon> 添加成员
          </el-button>
          <div class="team-list">
            <div class="team-member">
              <el-avatar :size="40">A</el-avatar>
              <div class="member-info">
                <span class="member-name">Admin</span>
                <span class="member-email">admin@example.com</span>
              </div>
              <span class="member-role">管理员</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.settings-page {
  padding: var(--space-2);
}

.page-header {
  margin-bottom: var(--space-6);
}

.page-title {
  font-family: var(--font-heading);
  font-size: 28px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.settings-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: var(--space-8);
}

.settings-sidebar {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  height: fit-content;
}

.settings-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  
  &:hover {
    background: var(--color-surface);
    color: var(--color-text);
  }
  
  &.active {
    background: rgba(202, 138, 4, 0.1);
    color: var(--color-cta);
  }
}

.settings-content {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
}

.section-title {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-6) 0;
}

.section-description {
  color: var(--color-text-muted);
  margin: calc(-1 * var(--space-4)) 0 var(--space-6) 0;
}

.form-group {
  margin-bottom: var(--space-5);
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
  margin-bottom: var(--space-2);
}

.notification-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.notification-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4);
  background: var(--color-surface);
  border-radius: var(--radius-md);
}

.notification-title {
  display: block;
  font-weight: 500;
  color: var(--color-text);
  margin-bottom: var(--space-1);
}

.notification-desc {
  display: block;
  font-size: 13px;
  color: var(--color-text-muted);
}

.add-member-btn {
  margin-bottom: var(--space-5);
}

.team-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.team-member {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--color-surface);
  border-radius: var(--radius-md);
}

.member-info {
  flex: 1;
}

.member-name {
  display: block;
  font-weight: 500;
  color: var(--color-text);
}

.member-email {
  display: block;
  font-size: 13px;
  color: var(--color-text-muted);
}

.member-role {
  padding: 4px 10px;
  background: rgba(202, 138, 4, 0.15);
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 600;
  color: var(--color-cta);
}
</style>

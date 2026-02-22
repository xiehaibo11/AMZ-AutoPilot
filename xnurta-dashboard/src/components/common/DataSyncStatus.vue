<template>
  <div class="data-sync-status">
    <el-popover
      placement="bottom-end"
      :width="400"
      trigger="click"
    >
      <template #reference>
        <div class="sync-trigger" :class="{ syncing: isSyncing }">
          <i class="sync-icon" :class="{ spinning: isSyncing }">🔄</i>
          <span class="sync-text">{{ isSyncing ? '同步中...' : '数据同步' }}</span>
        </div>
      </template>

      <div class="sync-panel">
        <div class="panel-header">
          <h3>数据同步状态</h3>
          <el-button 
            size="small" 
            type="primary" 
            :loading="isSyncing"
            @click="handleManualSync"
          >
            手动同步
          </el-button>
        </div>

        <div class="sync-overview">
          <div class="overview-item">
            <span class="item-label">最近同步时间</span>
            <span class="item-value">{{ formatTime(lastSyncTime) }}</span>
          </div>
          <div class="overview-item">
            <span class="item-label">下次自动同步</span>
            <span class="item-value">{{ formatTime(nextSyncTime) }}</span>
          </div>
        </div>

        <el-divider />

        <div class="sync-details">
          <h4>数据维度同步状态</h4>
          <div class="detail-list">
            <div 
              v-for="item in syncDetails" 
              :key="item.dimension"
              class="detail-item"
            >
              <div class="detail-info">
                <span class="detail-icon">{{ item.icon }}</span>
                <span class="detail-name">{{ item.dimension }}</span>
              </div>
              <div class="detail-status">
                <span class="status-time">{{ formatTime(item.lastSync) }}</span>
                <span class="status-badge" :class="item.status">
                  {{ item.status === 'success' ? '✓' : item.status === 'syncing' ? '⟳' : '!' }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <el-divider />

        <div class="manual-sync-section">
          <h4>手动同步商品信息</h4>
          <div class="asin-input">
            <el-input
              v-model="asinInput"
              placeholder="输入 ASIN 编码，多个用逗号分隔"
              size="small"
            />
            <el-button 
              size="small" 
              type="primary"
              :disabled="!asinInput.trim()"
              @click="handleAsinSync"
            >
              同步
            </el-button>
          </div>
          <p class="input-hint">适用于商品标题、图片、广告合格状态等信息更新</p>
        </div>
      </div>
    </el-popover>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface SyncDetail {
  dimension: string
  icon: string
  lastSync: Date
  status: 'success' | 'syncing' | 'warning'
}

const isSyncing = ref(false)
const asinInput = ref('')
const lastSyncTime = ref(new Date(Date.now() - 1000 * 60 * 30)) // 30 mins ago
const nextSyncTime = computed(() => new Date(lastSyncTime.value.getTime() + 1000 * 60 * 60)) // 1 hour later

const syncDetails = ref<SyncDetail[]>([
  { dimension: '商品业务报告', icon: '📊', lastSync: new Date(Date.now() - 1000 * 60 * 15), status: 'success' },
  { dimension: 'SP 广告活动', icon: '🎯', lastSync: new Date(Date.now() - 1000 * 60 * 10), status: 'success' },
  { dimension: 'SB 广告活动', icon: '🏷️', lastSync: new Date(Date.now() - 1000 * 60 * 12), status: 'success' },
  { dimension: 'SD 广告活动', icon: '📺', lastSync: new Date(Date.now() - 1000 * 60 * 11), status: 'success' },
  { dimension: '关键词报告', icon: '🔑', lastSync: new Date(Date.now() - 1000 * 60 * 20), status: 'success' },
  { dimension: '搜索词报告', icon: '🔍', lastSync: new Date(Date.now() - 1000 * 60 * 25), status: 'success' }
])

function formatTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  if (diff < 0) {
    // Future time
    const futureDiff = Math.abs(diff)
    if (futureDiff < 1000 * 60 * 60) {
      return `${Math.floor(futureDiff / (1000 * 60))} 分钟后`
    }
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }
  
  if (diff < 1000 * 60) {
    return '刚刚'
  }
  if (diff < 1000 * 60 * 60) {
    return `${Math.floor(diff / (1000 * 60))} 分钟前`
  }
  if (diff < 1000 * 60 * 60 * 24) {
    return `${Math.floor(diff / (1000 * 60 * 60))} 小时前`
  }
  return date.toLocaleDateString('zh-CN')
}

async function handleManualSync() {
  isSyncing.value = true
  
  // Simulate sync process
  for (const detail of syncDetails.value) {
    detail.status = 'syncing'
  }
  
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  for (const detail of syncDetails.value) {
    detail.status = 'success'
    detail.lastSync = new Date()
  }
  
  lastSyncTime.value = new Date()
  isSyncing.value = false
}

async function handleAsinSync() {
  if (!asinInput.value.trim()) return
  
  // Simulate ASIN sync
  isSyncing.value = true
  await new Promise(resolve => setTimeout(resolve, 1500))
  isSyncing.value = false
  asinInput.value = ''
  
  // Show success message
  // In real implementation, use ElMessage
  console.log('ASIN sync completed')
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.data-sync-status {
  .sync-trigger {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    padding: $spacing-xs $spacing-sm;
    border-radius: $radius-md;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: $text-sm;
    color: $color-secondary;

    &:hover {
      background: rgba(212, 175, 55, 0.05);
      color: $color-text;
    }

    &.syncing {
      color: $color-cta;
    }

    .sync-icon {
      font-size: $text-base;

      &.spinning {
        animation: spin 1s linear infinite;
      }
    }
  }
}

.sync-panel {
  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-md;

    h3 {
      font-family: $font-heading;
      font-size: $text-base;
      font-weight: 600;
      color: $color-text;
      margin: 0;
    }
  }

  .sync-overview {
    display: flex;
    gap: $spacing-lg;

    .overview-item {
      .item-label {
        display: block;
        font-size: $text-xs;
        color: $color-secondary;
        margin-bottom: 2px;
      }

      .item-value {
        font-family: $font-body;
        font-size: $text-sm;
        font-weight: 500;
        color: $color-text;
      }
    }
  }

  .sync-details {
    h4 {
      font-family: $font-body;
      font-size: $text-sm;
      font-weight: 600;
      color: $color-text;
      margin: 0 0 $spacing-sm 0;
    }

    .detail-list {
      display: flex;
      flex-direction: column;
      gap: $spacing-xs;

      .detail-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: $spacing-xs;
        border-radius: $radius-sm;
        transition: background 0.2s ease;

        &:hover {
          background: rgba(212, 175, 55, 0.03);
        }

        .detail-info {
          display: flex;
          align-items: center;
          gap: $spacing-xs;

          .detail-icon {
            font-size: $text-sm;
          }

          .detail-name {
            font-size: $text-sm;
            color: $color-text;
          }
        }

        .detail-status {
          display: flex;
          align-items: center;
          gap: $spacing-sm;

          .status-time {
            font-size: $text-xs;
            color: $color-secondary;
          }

          .status-badge {
            width: 18px;
            height: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: $radius-full;
            font-size: 10px;

            &.success {
              background: rgba(212, 175, 55, 0.1);
              color: $color-cta;
            }

            &.syncing {
              background: rgba(68, 64, 60, 0.1);
              color: $color-secondary;
              animation: spin 1s linear infinite;
            }

            &.warning {
              background: rgba(120, 113, 108, 0.1);
              color: #78716C;
            }
          }
        }
      }
    }
  }

  .manual-sync-section {
    h4 {
      font-family: $font-body;
      font-size: $text-sm;
      font-weight: 600;
      color: $color-text;
      margin: 0 0 $spacing-sm 0;
    }

    .asin-input {
      display: flex;
      gap: $spacing-sm;

      .el-input {
        flex: 1;
      }
    }

    .input-hint {
      font-size: $text-xs;
      color: $color-secondary;
      margin: $spacing-xs 0 0 0;
    }
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>

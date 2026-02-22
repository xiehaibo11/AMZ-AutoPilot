<template>
  <el-dialog
    v-model="visible"
    title="偏好设置"
    width="450px"
    class="preferences-dialog"
    @close="handleClose"
  >
    <div class="preferences-content">
      <!-- 指标偏好 -->
      <div class="preference-section">
        <div class="section-header">
          <span class="section-title">指标偏好</span>
          <span class="section-desc">选择页面默认展示 ACOS 或 ROAS</span>
        </div>
        <div class="section-body">
          <el-radio-group v-model="preferences.metricType" class="metric-toggle">
            <el-radio-button value="acos">
              <span class="toggle-content">
                <span class="toggle-label">ACOS</span>
                <span class="toggle-desc">广告成本销售比</span>
              </span>
            </el-radio-button>
            <el-radio-button value="roas">
              <span class="toggle-content">
                <span class="toggle-label">ROAS</span>
                <span class="toggle-desc">广告支出回报率</span>
              </span>
            </el-radio-button>
          </el-radio-group>
        </div>
      </div>

      <el-divider />

      <!-- 周起始日 -->
      <div class="preference-section">
        <div class="section-header">
          <span class="section-title">周起始日</span>
          <span class="section-desc">影响图表和表格的周维度数据展示</span>
        </div>
        <div class="section-body">
          <el-radio-group v-model="preferences.weekStartDay" class="week-toggle">
            <el-radio-button value="sunday">
              <span class="toggle-content">
                <span class="toggle-label">周日</span>
                <span class="toggle-desc">Sun - Sat</span>
              </span>
            </el-radio-button>
            <el-radio-button value="monday">
              <span class="toggle-content">
                <span class="toggle-label">周一</span>
                <span class="toggle-desc">Mon - Sun</span>
              </span>
            </el-radio-button>
          </el-radio-group>
        </div>
      </div>

      <el-divider />

      <!-- 显示模式 -->
      <div class="preference-section">
        <div class="section-header">
          <span class="section-title">显示模式</span>
          <span class="section-desc">选择界面主题</span>
        </div>
        <div class="section-body">
          <div class="theme-options">
            <div 
              class="theme-option" 
              :class="{ active: preferences.theme === 'light' }"
              @click="preferences.theme = 'light'"
            >
              <div class="theme-preview light">
                <div class="preview-sidebar"></div>
                <div class="preview-content">
                  <div class="preview-header"></div>
                  <div class="preview-body"></div>
                </div>
              </div>
              <span class="theme-label">浅色模式</span>
            </div>
            <div 
              class="theme-option" 
              :class="{ active: preferences.theme === 'dark' }"
              @click="preferences.theme = 'dark'"
            >
              <div class="theme-preview dark">
                <div class="preview-sidebar"></div>
                <div class="preview-content">
                  <div class="preview-header"></div>
                  <div class="preview-body"></div>
                </div>
              </div>
              <span class="theme-label">深色模式</span>
            </div>
          </div>
        </div>
      </div>

      <el-divider />

      <!-- 通知设置 -->
      <div class="preference-section">
        <div class="section-header">
          <span class="section-title">通知设置</span>
        </div>
        <div class="section-body">
          <div class="notification-options">
            <div class="notification-item">
              <span class="notification-label">AI 优化通知</span>
              <el-switch v-model="preferences.notifications.aiOptimization" />
            </div>
            <div class="notification-item">
              <span class="notification-label">预算预警</span>
              <el-switch v-model="preferences.notifications.budgetAlert" />
            </div>
            <div class="notification-item">
              <span class="notification-label">数据同步完成</span>
              <el-switch v-model="preferences.notifications.syncComplete" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSave">保存设置</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Preferences {
  metricType: 'acos' | 'roas'
  weekStartDay: 'sunday' | 'monday'
  theme: 'light' | 'dark'
  notifications: {
    aiOptimization: boolean
    budgetAlert: boolean
    syncComplete: boolean
  }
}

interface Props {
  modelValue: boolean
  initialPreferences?: Preferences
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  initialPreferences: () => ({
    metricType: 'acos',
    weekStartDay: 'monday',
    theme: 'light',
    notifications: {
      aiOptimization: true,
      budgetAlert: true,
      syncComplete: false
    }
  })
})

const emit = defineEmits(['update:modelValue', 'save'])

const visible = ref(props.modelValue)
const preferences = ref<Preferences>({ ...props.initialPreferences })

watch(() => props.modelValue, (val) => {
  visible.value = val
})

watch(visible, (val) => {
  emit('update:modelValue', val)
})

function handleClose() {
  visible.value = false
}

function handleSave() {
  emit('save', preferences.value)
  visible.value = false
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.preferences-dialog {
  :deep(.el-dialog__header) {
    border-bottom: 1px solid $color-border;
    padding-bottom: $space-4;
  }
}

.preferences-content {
  .preference-section {
    .section-header {
      margin-bottom: $space-4;

      .section-title {
        display: block;
        font-family: $font-heading;
        font-size: $text-body;
        font-weight: 600;
        color: $color-text;
      }

      .section-desc {
        display: block;
        font-size: $text-small;
        color: $color-secondary;
        margin-top: 2px;
      }
    }

    .section-body {
      .metric-toggle,
      .week-toggle {
        width: 100%;

        :deep(.el-radio-button) {
          flex: 1;

          .el-radio-button__inner {
            width: 100%;
            padding: $space-4;
            border-color: $color-border;
          }

          &.is-active .el-radio-button__inner {
            background: linear-gradient(135deg, $color-primary 0%, #2D2926 100%);
            border-color: $color-primary;
          }
        }

        .toggle-content {
          display: flex;
          flex-direction: column;
          align-items: center;

          .toggle-label {
            font-weight: 600;
            font-size: $text-body;
          }

          .toggle-desc {
            font-size: $text-caption;
            opacity: 0.7;
            margin-top: 2px;
          }
        }
      }

      .theme-options {
        display: flex;
        gap: $space-4;

        .theme-option {
          flex: 1;
          cursor: pointer;
          border: 2px solid $color-border;
          border-radius: $radius-md;
          padding: $space-2;
          transition: all 0.2s ease;

          &:hover {
            border-color: $color-secondary;
          }

          &.active {
            border-color: $color-cta;
          }

          .theme-preview {
            height: 60px;
            border-radius: $radius-sm;
            overflow: hidden;
            display: flex;
            margin-bottom: $space-1;

            &.light {
              background: #FAFAF9;
              
              .preview-sidebar {
                background: $color-primary;
              }

              .preview-content {
                .preview-header {
                  background: $color-border;
                }

                .preview-body {
                  background: #E7E5E4;
                }
              }
            }

            &.dark {
              background: #0F0F0F;

              .preview-sidebar {
                background: #1C1917;
              }

              .preview-content {
                .preview-header {
                  background: #2D2926;
                }

                .preview-body {
                  background: #1C1917;
                }
              }
            }

            .preview-sidebar {
              width: 20%;
            }

            .preview-content {
              flex: 1;
              padding: 4px;
              display: flex;
              flex-direction: column;
              gap: 4px;

              .preview-header {
                height: 12px;
                border-radius: 2px;
              }

              .preview-body {
                flex: 1;
                border-radius: 2px;
              }
            }
          }

          .theme-label {
            display: block;
            text-align: center;
            font-size: $text-small;
            color: $color-text;
          }
        }
      }

      .notification-options {
        display: flex;
        flex-direction: column;
        gap: $space-2;

        .notification-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: $space-1 0;

          .notification-label {
            font-size: $text-small;
            color: $color-text;
          }
        }
      }
    }
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: $space-2;
}
</style>

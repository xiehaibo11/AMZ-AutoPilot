<template>
  <div class="automation-rules-view">
    <!-- Page Header -->
    <header class="page-header">
      <div class="header-content">
        <div class="title-section">
          <h1 class="page-title">
            <span class="title-icon">🤖</span>
            自动化规则
          </h1>
          <p class="page-subtitle">设置自动化规则，让系统自动执行广告优化操作</p>
        </div>
        <div class="header-actions">
          <el-button type="primary" @click="showCreateDialog = true">
            <span class="btn-icon">+</span>
            创建规则
          </el-button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <AutomationRules />
    </main>

    <!-- Create Rule Dialog -->
    <el-dialog v-model="showCreateDialog" title="创建自动化规则" width="600px">
      <div class="create-form">
        <el-form :model="ruleForm" label-width="100px">
          <el-form-item label="规则名称">
            <el-input v-model="ruleForm.name" placeholder="输入规则名称" />
          </el-form-item>
          <el-form-item label="规则类型">
            <el-select v-model="ruleForm.type" placeholder="选择规则类型">
              <el-option label="分时竞价" value="time-bidding" />
              <el-option label="分时预算" value="time-budget" />
              <el-option label="定向规则" value="targeting" />
              <el-option label="搜索词投放" value="search-term" />
              <el-option label="否定关键词" value="negative" />
              <el-option label="预算规则" value="budget" />
            </el-select>
          </el-form-item>
          <el-form-item label="应用范围">
            <el-select v-model="ruleForm.scope" placeholder="选择应用范围">
              <el-option label="所有广告活动" value="all" />
              <el-option label="指定广告活动" value="specific" />
              <el-option label="AI托管组" value="ai-group" />
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button type="primary" @click="createRule">创建</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AutomationRules from '@/components/tools/AutomationRules.vue'

const showCreateDialog = ref(false)

const ruleForm = ref({
  name: '',
  type: '',
  scope: ''
})

const createRule = () => {
  console.log('Create rule:', ruleForm.value)
  showCreateDialog.value = false
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.automation-rules-view {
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
    .btn-icon {
      margin-right: $space-2;
    }
  }
}

.main-content {
  padding: $space-6 $space-8;
}

.create-form {
  padding: $space-4 0;
}
</style>

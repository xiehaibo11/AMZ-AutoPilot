<template>
  <div class="automation-rules">
    <!-- Header -->
    <div class="rules-header">
      <div class="header-left">
        <span class="header-icon">⚙️</span>
        <h3 class="header-title">自动化规则</h3>
      </div>
      <div class="header-actions">
        <el-input 
          v-model="searchQuery" 
          placeholder="快速查询" 
          class="search-input"
          prefix-icon="Search"
        />
        <el-select v-model="filterType" placeholder="所有类型" class="type-filter">
          <el-option label="所有类型" value="" />
          <el-option label="分时调价" value="timeBid" />
          <el-option label="分时预算" value="timeBudget" />
          <el-option label="定向规则" value="targeting" />
          <el-option label="添加搜索词" value="addSearch" />
          <el-option label="添加否定词" value="addNegative" />
        </el-select>
        <el-dropdown @command="handleCreate">
          <el-button type="primary" class="create-btn">
            <span class="btn-icon">+</span>
            新建模板
            <span class="dropdown-arrow">▼</span>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="timeBid">分时调价</el-dropdown-item>
              <el-dropdown-item command="timeBudget">分时预算</el-dropdown-item>
              <el-dropdown-item command="targeting">定向规则</el-dropdown-item>
              <el-dropdown-item command="addSearch">添加搜索词</el-dropdown-item>
              <el-dropdown-item command="addNegative">添加否定词</el-dropdown-item>
              <el-dropdown-item command="enablePause">开启/暂停 广告活动</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <!-- Stats -->
    <div class="rules-stats">
      <div class="stat-item">
        <span class="stat-value">{{ rules.length }}</span>
        <span class="stat-label">全部规则</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ activeRulesCount }}</span>
        <span class="stat-label">已启用</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ totalCampaigns }}</span>
        <span class="stat-label">关联广告活动</span>
      </div>
    </div>

    <!-- Rules Table -->
    <div class="rules-table">
      <div class="table-header">
        <span class="col id">ID</span>
        <span class="col name">模板名称</span>
        <span class="col type">模板类型</span>
        <span class="col campaigns">广告活动数量</span>
        <span class="col creator">创建人</span>
        <span class="col created">创建时间</span>
        <span class="col updated-by">更新人</span>
        <span class="col updated">更新时间</span>
        <span class="col actions">操作</span>
      </div>
      
      <div 
        v-for="rule in filteredRules" 
        :key="rule.id" 
        class="table-row"
      >
        <span class="col id">{{ rule.id }}</span>
        <span class="col name">
          <span class="rule-name">{{ rule.name }}</span>
        </span>
        <span class="col type">
          <el-tag 
            :type="getTypeTag(rule.type)" 
            size="small"
          >
            {{ getTypeLabel(rule.type) }}
          </el-tag>
        </span>
        <span class="col campaigns">{{ rule.campaigns }}</span>
        <span class="col creator">{{ rule.creator }}</span>
        <span class="col created">{{ formatDate(rule.createdAt) }}</span>
        <span class="col updated-by">{{ rule.updatedBy }}</span>
        <span class="col updated">{{ formatDate(rule.updatedAt) }}</span>
        <span class="col actions">
          <el-button size="small" text type="primary" @click="editRule(rule)">
            ✏️
          </el-button>
          <el-button size="small" text type="primary" @click="duplicateRule(rule)">
            📋
          </el-button>
          <el-button size="small" text type="danger" @click="deleteRule(rule)">
            🗑️
          </el-button>
        </span>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination-wrapper">
      <span class="total-info">共 {{ rules.length }} 条</span>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[20, 50, 100, 200]"
        layout="sizes, prev, pager, next, jumper"
        :total="rules.length"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Rule {
  id: number
  name: string
  type: string
  campaigns: number
  creator: string
  createdAt: string
  updatedBy: string
  updatedAt: string
}

const searchQuery = ref('')
const filterType = ref('')
const currentPage = ref(1)
const pageSize = ref(20)

const rules = ref<Rule[]>([
  { id: 7074, name: '234', type: 'campaign', campaigns: 0, creator: 'demo@sparkx...', createdAt: '2024-04-20 20:02:56', updatedBy: 'demo@sparkx...', updatedAt: '2024-04-20 20:02:56' },
  { id: 7062, name: '4.20', type: 'timeBid', campaigns: 0, creator: 'practice@xmars...', createdAt: '2024-04-19 08:12:24', updatedBy: 'demo@sparkx...', updatedAt: '2024-04-19 01:51:43' },
  { id: 7070, name: '1212121', type: 'campaign', campaigns: 0, creator: 'demo@sparkx...', createdAt: '2024-04-20 01:51:42', updatedBy: 'demo@sparkx...', updatedAt: '2024-04-20 01:51:42' },
  { id: 7009, name: 'virkram', type: 'timeBid', campaigns: 0, creator: 'nick.caferro@x...', createdAt: '2024-04-17 13:05:42', updatedBy: 'nick.caferro@x...', updatedAt: '2024-04-17 13:05:42' },
  { id: 6978, name: 'asad', type: 'timeBudget', campaigns: 0, creator: 'nick.caferro@x...', createdAt: '2024-04-16 07:27:01', updatedBy: 'nick.caferro@x...', updatedAt: '2024-04-16 07:27:01' },
  { id: 6951, name: '123', type: 'timeBid', campaigns: 0, creator: 'demo@sparkx...', createdAt: '2024-04-15 20:17:18', updatedBy: 'demo@sparkx...', updatedAt: '2024-04-15 20:17:18' },
  { id: 6906, name: 'black friday', type: 'timeBudget', campaigns: 0, creator: 'nick.caferro@x...', createdAt: '2024-04-12 11:56:40', updatedBy: 'nick.caferro@x...', updatedAt: '2024-04-12 11:56:40' },
  { id: 6905, name: 'chibi test', type: 'timeBudget', campaigns: 0, creator: 'nick.caferro@x...', createdAt: '2024-04-12 10:31:58', updatedBy: 'nick.caferro@x...', updatedAt: '2024-04-12 10:31:58' },
  { id: 6888, name: 'walmart ads', type: 'timeBid', campaigns: 0, creator: 'nick.caferro@x...', createdAt: '2024-04-11 13:25:01', updatedBy: 'nick.caferro@x...', updatedAt: '2024-04-11 13:25:01' },
  { id: 6862, name: 'test', type: 'targeting', campaigns: 0, creator: 'matt.yu@sparkx...', createdAt: '2024-04-10 23:23:57', updatedBy: 'matt.yu@sparkx...', updatedAt: '2024-04-10 23:23:57' },
  { id: 6860, name: '测试一', type: 'targeting', campaigns: 0, creator: 'judith.liu@spar...', createdAt: '2024-04-10 22:43:38', updatedBy: 'judith.liu@spar...', updatedAt: '2024-04-10 22:43:38' },
  { id: 6851, name: '123', type: 'targeting', campaigns: 0, creator: 'judith.liu@spar...', createdAt: '2024-04-10 03:12:38', updatedBy: 'judith.liu@spar...', updatedAt: '2024-04-10 03:51:46' },
  { id: 6817, name: '否定', type: 'addNegative', campaigns: 0, creator: 'judith.liu@spar...', createdAt: '2024-04-09 03:00:36', updatedBy: 'judith.liu@spar...', updatedAt: '2024-04-09 03:00:36' },
  { id: 6805, name: 'testttt', type: 'timeBid', campaigns: 0, creator: 'lc.ling@sparkx...', createdAt: '2024-04-08 20:13:27', updatedBy: 'lc.ling@sparkx...', updatedAt: '2024-04-08 20:13:27' },
  { id: 7083, name: 'dayparting_y', type: 'timeBudget', campaigns: 4, creator: 'nick.caferro@x...', createdAt: '2024-04-22 09:03:20', updatedBy: 'nick.caferro@x...', updatedAt: '2024-04-22 09:03:20' },
  { id: 7081, name: 'd', type: 'timeBid', campaigns: 3, creator: 'nick.caferro@x...', createdAt: '2024-04-22 08:34:25', updatedBy: 'nick.caferro@x...', updatedAt: '2024-04-22 08:34:25' },
  { id: 7080, name: 'test', type: 'timeBid', campaigns: 0, creator: 'demo@sparkx...', createdAt: '2024-04-21 19:55:13', updatedBy: 'demo@sparkx...', updatedAt: '2024-04-21 19:55:13' }
])

const filteredRules = computed(() => {
  let result = rules.value
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(r => 
      r.name.toLowerCase().includes(query) || 
      r.id.toString().includes(query)
    )
  }
  
  if (filterType.value) {
    result = result.filter(r => r.type === filterType.value)
  }
  
  return result
})

const activeRulesCount = computed(() => 
  rules.value.filter(r => r.campaigns > 0).length
)

const totalCampaigns = computed(() => 
  rules.value.reduce((sum, r) => sum + r.campaigns, 0)
)

const getTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    timeBid: '分时调价',
    timeBudget: '分时预算',
    targeting: '定向规则',
    addSearch: '添加搜索词',
    addNegative: '添加否定词',
    campaign: '广告活动'
  }
  return labels[type] || type
}

const getTypeTag = (type: string) => {
  const tags: Record<string, string> = {
    timeBid: '',
    timeBudget: 'success',
    targeting: 'warning',
    addSearch: 'info',
    addNegative: 'danger',
    campaign: ''
  }
  return tags[type] || ''
}

const formatDate = (date: string) => {
  return date.split(' ')[0] + ' ' + date.split(' ')[1]?.substring(0, 5)
}

const handleCreate = (type: string) => {
  console.log('Create rule of type:', type)
}

const editRule = (rule: Rule) => {
  console.log('Edit rule:', rule.id)
}

const duplicateRule = (rule: Rule) => {
  console.log('Duplicate rule:', rule.id)
}

const deleteRule = (rule: Rule) => {
  console.log('Delete rule:', rule.id)
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.automation-rules {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-6;
}

.rules-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $space-5;
  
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
  
  .search-input {
    width: 200px;
  }
  
  .type-filter {
    width: 140px;
  }
  
  .create-btn {
    background: $color-gold;
    border-color: $color-gold;
    
    &:hover {
      background: $color-gold-dark;
      border-color: $color-gold-dark;
    }
    
    .btn-icon {
      margin-right: $space-1;
    }
    
    .dropdown-arrow {
      margin-left: $space-2;
      font-size: 10px;
    }
  }
}

.rules-stats {
  display: flex;
  gap: $space-6;
  margin-bottom: $space-5;
  padding: $space-4;
  background: $color-surface;
  border-radius: $radius-md;
  
  .stat-item {
    display: flex;
    align-items: baseline;
    gap: $space-2;
    
    .stat-value {
      font-family: $font-heading;
      font-size: $text-h4;
      font-weight: 700;
      color: $color-gold;
    }
    
    .stat-label {
      font-size: $text-small;
      color: $color-secondary;
    }
  }
}

.rules-table {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  overflow: hidden;
  
  .table-header {
    display: flex;
    padding: $space-3 $space-4;
    background: $color-bg;
    border-bottom: 1px solid $color-border;
    
    .col {
      font-size: $text-small;
      font-weight: 600;
      color: $color-secondary;
    }
  }
  
  .table-row {
    display: flex;
    padding: $space-3 $space-4;
    border-bottom: 1px solid $color-border;
    align-items: center;
    
    &:last-child {
      border-bottom: none;
    }
    
    &:hover {
      background: rgba($color-gold, 0.02);
    }
  }
  
  .col {
    font-size: $text-small;
    color: $color-text;
    
    &.id {
      flex: 0 0 60px;
      color: $color-secondary;
    }
    
    &.name {
      flex: 0 0 150px;
      
      .rule-name {
        font-weight: 500;
      }
    }
    
    &.type {
      flex: 0 0 100px;
    }
    
    &.campaigns {
      flex: 0 0 100px;
      text-align: center;
    }
    
    &.creator,
    &.updated-by {
      flex: 0 0 140px;
      color: $color-secondary;
    }
    
    &.created,
    &.updated {
      flex: 0 0 150px;
      color: $color-muted;
    }
    
    &.actions {
      flex: 1;
      text-align: right;
      
      .el-button {
        padding: $space-1;
      }
    }
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: $space-4;
  
  .total-info {
    font-size: $text-small;
    color: $color-secondary;
  }
}
</style>

<template>
  <div class="negative-keywords">
    <!-- Header -->
    <div class="keywords-header">
      <div class="header-left">
        <span class="header-icon">🚫</span>
        <h3 class="header-title">否定关键词管理</h3>
      </div>
      <div class="header-right">
        <el-button type="primary" @click="showAddDialog = true">
          <span class="btn-icon">+</span>
          添加否定词
        </el-button>
        <el-button @click="showBatchDialog = true">
          批量导入
        </el-button>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <el-select v-model="filterLevel" placeholder="否定级别" class="filter-select">
        <el-option label="全部级别" value="" />
        <el-option label="广告活动级别" value="campaign" />
        <el-option label="广告组级别" value="adgroup" />
      </el-select>
      <el-select v-model="filterType" placeholder="匹配类型" class="filter-select">
        <el-option label="全部类型" value="" />
        <el-option label="否定精准" value="negative-exact" />
        <el-option label="否定词组" value="negative-phrase" />
      </el-select>
      <el-input 
        v-model="searchQuery" 
        placeholder="搜索否定关键词" 
        prefix-icon="Search"
        class="search-input"
      />
    </div>

    <!-- Stats Summary -->
    <div class="stats-summary">
      <div class="stat-item">
        <span class="stat-value">{{ stats.total }}</span>
        <span class="stat-label">否定词总数</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ stats.campaignLevel }}</span>
        <span class="stat-label">广告活动级别</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">{{ stats.adgroupLevel }}</span>
        <span class="stat-label">广告组级别</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">${{ formatNumber(stats.savedSpend) }}</span>
        <span class="stat-label">本月节省花费</span>
      </div>
    </div>

    <!-- Keywords Table -->
    <div class="keywords-table">
      <div class="table-header">
        <el-checkbox v-model="selectAll" @change="toggleSelectAll" />
        <span class="col keyword">否定关键词</span>
        <span class="col match-type">匹配类型</span>
        <span class="col level">否定级别</span>
        <span class="col target">应用目标</span>
        <span class="col blocked">拦截次数</span>
        <span class="col saved">节省花费</span>
        <span class="col added-date">添加时间</span>
        <span class="col actions">操作</span>
      </div>

      <div 
        v-for="keyword in filteredKeywords" 
        :key="keyword.id"
        class="table-row"
      >
        <el-checkbox v-model="keyword.selected" />
        <div class="col keyword">
          <span class="keyword-text">{{ keyword.keyword }}</span>
          <span class="keyword-source" v-if="keyword.source">
            来源: {{ keyword.source }}
          </span>
        </div>
        <div class="col match-type">
          <span class="match-badge" :class="keyword.matchType">
            {{ getMatchTypeLabel(keyword.matchType) }}
          </span>
        </div>
        <div class="col level">
          <span class="level-badge" :class="keyword.level">
            {{ getLevelLabel(keyword.level) }}
          </span>
        </div>
        <div class="col target">
          <span class="target-name">{{ keyword.targetName }}</span>
        </div>
        <div class="col blocked">
          <span class="value">{{ keyword.blockedCount }}</span>
        </div>
        <div class="col saved">
          <span class="value gold">${{ keyword.savedSpend.toFixed(2) }}</span>
        </div>
        <div class="col added-date">
          <span class="date">{{ formatDate(keyword.addedDate) }}</span>
        </div>
        <div class="col actions">
          <el-button size="small" text type="danger" @click="removeKeyword(keyword)">
            删除
          </el-button>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination-wrapper">
      <div class="batch-actions" v-if="hasSelected">
        <el-button size="small" type="danger" @click="batchRemove">
          批量删除 ({{ selectedCount }})
        </el-button>
      </div>
      <span class="total">共 {{ filteredKeywords.length }} 条</span>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[20, 50, 100]"
        layout="sizes, prev, pager, next"
        :total="filteredKeywords.length"
      />
    </div>

    <!-- Add Negative Keyword Dialog -->
    <el-dialog v-model="showAddDialog" title="添加否定关键词" width="500px">
      <el-form :model="addForm" label-width="100px">
        <el-form-item label="关键词">
          <el-input 
            v-model="addForm.keyword" 
            type="textarea" 
            :rows="4"
            placeholder="输入否定关键词，每行一个"
          />
        </el-form-item>
        <el-form-item label="匹配类型">
          <el-radio-group v-model="addForm.matchType">
            <el-radio value="negative-exact">否定精准</el-radio>
            <el-radio value="negative-phrase">否定词组</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="否定级别">
          <el-radio-group v-model="addForm.level">
            <el-radio value="campaign">广告活动级别</el-radio>
            <el-radio value="adgroup">广告组级别</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="应用目标">
          <el-select v-model="addForm.targetId" placeholder="选择广告活动或广告组">
            <el-option label="Summer Sale SP" value="campaign-1" />
            <el-option label="Brand Defense" value="campaign-2" />
            <el-option label="Auto Campaign" value="campaign-3" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="addKeyword">添加</el-button>
      </template>
    </el-dialog>

    <!-- Batch Import Dialog -->
    <el-dialog v-model="showBatchDialog" title="批量导入否定关键词" width="600px">
      <div class="batch-import">
        <el-upload
          class="upload-area"
          drag
          action=""
          :auto-upload="false"
          accept=".csv,.xlsx"
        >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">
            将文件拖到此处，或<em>点击上传</em>
          </div>
          <template #tip>
            <div class="el-upload__tip">
              支持 CSV 或 Excel 文件，<el-button link type="primary">下载模板</el-button>
            </div>
          </template>
        </el-upload>
      </div>
      <template #footer>
        <el-button @click="showBatchDialog = false">取消</el-button>
        <el-button type="primary" @click="importKeywords">导入</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface NegativeKeyword {
  id: string
  keyword: string
  matchType: 'negative-exact' | 'negative-phrase'
  level: 'campaign' | 'adgroup'
  targetName: string
  targetId: string
  blockedCount: number
  savedSpend: number
  addedDate: Date
  source?: string
  selected: boolean
}

const searchQuery = ref('')
const filterLevel = ref('')
const filterType = ref('')
const selectAll = ref(false)
const currentPage = ref(1)
const pageSize = ref(20)
const showAddDialog = ref(false)
const showBatchDialog = ref(false)

const addForm = ref({
  keyword: '',
  matchType: 'negative-exact',
  level: 'campaign',
  targetId: ''
})

const stats = ref({
  total: 245,
  campaignLevel: 89,
  adgroupLevel: 156,
  savedSpend: 4520.80
})

const keywords = ref<NegativeKeyword[]>([
  {
    id: '1',
    keyword: 'free',
    matchType: 'negative-exact',
    level: 'campaign',
    targetName: 'Summer Sale SP',
    targetId: 'campaign-1',
    blockedCount: 156,
    savedSpend: 234.50,
    addedDate: new Date('2026-01-15'),
    source: '搜索词报告',
    selected: false
  },
  {
    id: '2',
    keyword: 'cheap',
    matchType: 'negative-exact',
    level: 'campaign',
    targetName: 'Brand Defense',
    targetId: 'campaign-2',
    blockedCount: 89,
    savedSpend: 178.30,
    addedDate: new Date('2026-01-10'),
    source: '自动化规则',
    selected: false
  },
  {
    id: '3',
    keyword: 'used',
    matchType: 'negative-phrase',
    level: 'adgroup',
    targetName: 'Auto - Close Match',
    targetId: 'adgroup-1',
    blockedCount: 45,
    savedSpend: 89.20,
    addedDate: new Date('2026-01-20'),
    selected: false
  },
  {
    id: '4',
    keyword: 'repair',
    matchType: 'negative-phrase',
    level: 'campaign',
    targetName: 'Summer Sale SP',
    targetId: 'campaign-1',
    blockedCount: 32,
    savedSpend: 67.40,
    addedDate: new Date('2026-01-18'),
    source: 'AI建议',
    selected: false
  },
  {
    id: '5',
    keyword: 'refurbished',
    matchType: 'negative-exact',
    level: 'adgroup',
    targetName: 'Non-Brand Keywords',
    targetId: 'adgroup-2',
    blockedCount: 78,
    savedSpend: 145.60,
    addedDate: new Date('2026-01-05'),
    selected: false
  }
])

const filteredKeywords = computed(() => {
  let result = keywords.value
  if (filterLevel.value) {
    result = result.filter(k => k.level === filterLevel.value)
  }
  if (filterType.value) {
    result = result.filter(k => k.matchType === filterType.value)
  }
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(k => k.keyword.toLowerCase().includes(query))
  }
  return result
})

const hasSelected = computed(() => keywords.value.some(k => k.selected))
const selectedCount = computed(() => keywords.value.filter(k => k.selected).length)

const getMatchTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    'negative-exact': '否定精准',
    'negative-phrase': '否定词组'
  }
  return labels[type] || type
}

const getLevelLabel = (level: string) => {
  const labels: Record<string, string> = {
    'campaign': '广告活动',
    'adgroup': '广告组'
  }
  return labels[level] || level
}

const formatNumber = (num: number) => {
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString('zh-CN')
}

const toggleSelectAll = () => {
  keywords.value.forEach(k => {
    k.selected = selectAll.value
  })
}

const addKeyword = () => {
  console.log('Add keyword:', addForm.value)
  showAddDialog.value = false
}

const importKeywords = () => {
  console.log('Import keywords')
  showBatchDialog.value = false
}

const removeKeyword = (keyword: NegativeKeyword) => {
  const index = keywords.value.indexOf(keyword)
  if (index > -1) {
    keywords.value.splice(index, 1)
  }
}

const batchRemove = () => {
  keywords.value = keywords.value.filter(k => !k.selected)
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.negative-keywords {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: $space-6;
}

.keywords-header {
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
    font-size: 28px;
  }
  
  .header-title {
    font-family: $font-heading;
    font-size: $text-h3;
    font-weight: 700;
    color: $color-text;
    margin: 0;
  }
  
  .header-right {
    display: flex;
    gap: $space-3;
    
    .btn-icon {
      margin-right: $space-2;
    }
  }
}

.filters-bar {
  display: flex;
  gap: $space-3;
  margin-bottom: $space-5;
  
  .filter-select {
    width: 140px;
  }
  
  .search-input {
    width: 250px;
  }
}

.stats-summary {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $space-4;
  margin-bottom: $space-5;
  
  .stat-item {
    background: $color-bg;
    padding: $space-4;
    border-radius: $radius-lg;
    text-align: center;
    
    .stat-value {
      display: block;
      font-family: $font-heading;
      font-size: $text-h3;
      font-weight: 700;
      color: $color-gold;
    }
    
    .stat-label {
      display: block;
      font-size: $text-small;
      color: $color-secondary;
      margin-top: $space-1;
    }
  }
}

.keywords-table {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  overflow: hidden;
  
  .table-header {
    display: flex;
    align-items: center;
    padding: $space-3 $space-4;
    background: $color-surface;
    border-bottom: 1px solid $color-border;
    
    .col {
      font-size: $text-caption;
      font-weight: 600;
      color: $color-secondary;
    }
  }
  
  .table-row {
    display: flex;
    align-items: center;
    padding: $space-3 $space-4;
    border-bottom: 1px solid $color-border;
    
    &:last-child {
      border-bottom: none;
    }
    
    &:hover {
      background: rgba($color-gold, 0.02);
    }
  }
  
  .col {
    padding: 0 $space-2;
    font-size: $text-small;
    
    &.keyword {
      flex: 0 0 200px;
      
      .keyword-text {
        display: block;
        font-weight: 500;
        color: $color-text;
      }
      
      .keyword-source {
        display: block;
        font-size: $text-caption;
        color: $color-muted;
      }
    }
    
    &.match-type {
      flex: 0 0 100px;
      
      .match-badge {
        display: inline-block;
        padding: $space-1 $space-2;
        border-radius: $radius-sm;
        font-size: $text-caption;
        
        &.negative-exact {
          background: rgba($color-gold, 0.15);
          color: $color-gold;
        }
        
        &.negative-phrase {
          background: rgba(#F59E0B, 0.15);
          color: #F59E0B;
        }
      }
    }
    
    &.level {
      flex: 0 0 100px;
      
      .level-badge {
        display: inline-block;
        padding: $space-1 $space-2;
        border-radius: $radius-sm;
        font-size: $text-caption;
        
        &.campaign {
          background: rgba(#8B5CF6, 0.15);
          color: #8B5CF6;
        }
        
        &.adgroup {
          background: rgba(#10B981, 0.15);
          color: #10B981;
        }
      }
    }
    
    &.target {
      flex: 0 0 150px;
      
      .target-name {
        color: $color-text;
      }
    }
    
    &.blocked,
    &.saved {
      flex: 0 0 80px;
      text-align: right;
      
      .value {
        color: $color-text;
        
        &.gold {
          color: $color-gold;
          font-weight: 600;
        }
      }
    }
    
    &.added-date {
      flex: 0 0 100px;
      
      .date {
        color: $color-secondary;
      }
    }
    
    &.actions {
      flex: 0 0 80px;
      text-align: center;
    }
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: $space-4;
  
  .batch-actions {
    display: flex;
    gap: $space-2;
  }
  
  .total {
    font-size: $text-small;
    color: $color-secondary;
  }
}

.batch-import {
  .upload-area {
    width: 100%;
  }
}
</style>

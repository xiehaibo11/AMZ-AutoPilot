<template>
  <div class="keyword-library">
    <!-- Header -->
    <div class="library-header">
      <div class="header-tabs">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="关键词推荐" name="recommend" />
          <el-tab-pane label="自定义词库" name="custom" />
        </el-tabs>
      </div>
      <div class="header-actions">
        <span class="timezone">时区: {{ timezone }}</span>
      </div>
    </div>

    <div class="library-content">
      <!-- Left Sidebar - Library List -->
      <div class="library-sidebar">
        <div class="sidebar-header">
          <el-select v-model="selectedCreator" placeholder="选择创建人" class="creator-select">
            <el-option label="所有创建人" value="" />
            <el-option label="我创建的" value="me" />
          </el-select>
          <el-input 
            v-model="librarySearch" 
            placeholder="搜索词库名称" 
            prefix-icon="Search"
            class="library-search"
          />
        </div>
        
        <el-button 
          type="primary" 
          class="create-library-btn"
          @click="showCreateDialog = true"
        >
          <span class="btn-icon">+</span>
          创建词库
        </el-button>
        
        <div class="library-list">
          <div 
            v-for="lib in filteredLibraries" 
            :key="lib.id" 
            class="library-item"
            :class="{ active: selectedLibrary?.id === lib.id }"
            @click="selectLibrary(lib)"
          >
            <div class="library-icon">📁</div>
            <div class="library-info">
              <span class="library-name">{{ lib.name }}</span>
              <span v-if="lib.asin" class="library-asin">{{ lib.asin }}</span>
              <span class="library-meta">
                创建人: {{ lib.creator }}
              </span>
              <span class="library-count">关键词数: {{ lib.keywordCount }}</span>
            </div>
            <div class="library-actions">
              <el-button size="small" text @click.stop="editLibrary(lib)">✏️</el-button>
              <el-button size="small" text type="danger" @click.stop="deleteLibrary(lib)">🗑️</el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content - Keyword List -->
      <div class="keyword-main">
        <div v-if="selectedLibrary" class="keyword-content">
          <!-- Library Info -->
          <div class="library-info-bar">
            <div class="info-left">
              <span class="asin-label">ASIN</span>
              <span class="library-title">{{ selectedLibrary.name }}</span>
              <el-button size="small" text>✏️</el-button>
            </div>
            <div class="info-right">
              <div class="product-info">
                <img :src="selectedLibrary.productImage || 'https://via.placeholder.com/40'" class="product-image" />
                <div class="product-text">
                  <span class="product-title">{{ selectedLibrary.productTitle }}</span>
                  <span class="product-asin">ASIN: {{ selectedLibrary.asin }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Search & Filter -->
          <div class="keyword-toolbar">
            <div class="toolbar-tabs">
              <el-radio-group v-model="keywordTab" size="small">
                <el-radio-button label="关键词">关键词</el-radio-button>
              </el-radio-group>
            </div>
            <div class="toolbar-search">
              <el-input 
                v-model="keywordSearch" 
                placeholder="快速查询" 
                prefix-icon="Search"
              />
            </div>
            <div class="toolbar-date">
              <el-date-picker
                v-model="dateRange"
                type="daterange"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
              />
            </div>
          </div>

          <!-- Action Bar -->
          <div class="keyword-actions">
            <el-button type="primary" @click="showAddKeywordDialog = true">
              <span class="btn-icon">+</span>
              添加关键词
            </el-button>
            <el-button @click="showBatchDialog = true">
              <span class="btn-icon">⚡</span>
              批量处理
            </el-button>
            <div class="action-right">
              <span class="data-compare">数据对比</span>
              <el-switch v-model="showCompare" />
              <el-button size="small" text>📥</el-button>
              <el-button size="small" text>⚙️</el-button>
            </div>
          </div>

          <!-- Keyword Table -->
          <div class="keyword-table">
            <div class="table-header">
              <el-checkbox v-model="selectAll" @change="toggleSelectAll" />
              <span class="col keyword">关键词</span>
              <span class="col ads">已投放广告数</span>
              <span class="col negative">已否定投放广告数</span>
              <span class="col tag">标签 ▼</span>
              <span class="col aba">ABA搜索排名 ▼</span>
              <span class="col trend">点击集中度</span>
              <span class="col actions">操作</span>
            </div>
            
            <div 
              v-for="kw in keywords" 
              :key="kw.id" 
              class="table-row"
            >
              <el-checkbox v-model="kw.selected" />
              <span class="col keyword">
                <span class="keyword-text">{{ kw.keyword }}</span>
              </span>
              <span class="col ads">{{ kw.adsCount || '--' }}</span>
              <span class="col negative">{{ kw.negativeCount || '--' }}</span>
              <span class="col tag">{{ kw.tag || '--' }}</span>
              <span class="col aba">{{ kw.abaRank || '--' }}</span>
              <span class="col trend">
                <div class="trend-chart">
                  <svg width="80" height="24" viewBox="0 0 80 24">
                    <path 
                      :d="kw.trendPath" 
                      fill="none" 
                      stroke="#3B82F6" 
                      stroke-width="1.5"
                    />
                  </svg>
                </div>
              </span>
              <span class="col actions">
                <el-button size="small" text type="primary">🔗</el-button>
                <el-button size="small" text type="primary">📋</el-button>
                <el-button size="small" text type="primary">🔖</el-button>
                <el-dropdown trigger="click">
                  <el-button size="small" text>⋯</el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item>添加投放</el-dropdown-item>
                      <el-dropdown-item>添加否定投放</el-dropdown-item>
                      <el-dropdown-item>创建广告活动</el-dropdown-item>
                      <el-dropdown-item>创建广告组</el-dropdown-item>
                      <el-dropdown-item>关联标签</el-dropdown-item>
                      <el-dropdown-item>移动</el-dropdown-item>
                      <el-dropdown-item divided>删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </span>
            </div>
          </div>

          <!-- Pagination -->
          <div class="keyword-pagination">
            <span class="total">共 {{ keywords.length }} 条</span>
            <el-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :page-sizes="[20, 50, 100, 200]"
              layout="sizes, prev, pager, next, jumper"
              :total="keywords.length"
            />
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="empty-state">
          <div class="empty-icon">📚</div>
          <p class="empty-text">请选择一个词库查看关键词</p>
        </div>
      </div>
    </div>

    <!-- Create Library Dialog -->
    <el-dialog
      v-model="showCreateDialog"
      title="创建词库"
      width="500px"
    >
      <el-form :model="newLibrary" label-width="80px">
        <el-form-item label="词库名称">
          <el-input v-model="newLibrary.name" placeholder="输入词库名称" />
        </el-form-item>
        <el-form-item label="关联ASIN">
          <el-input v-model="newLibrary.asin" placeholder="输入ASIN（可选）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button type="primary" @click="createLibrary">创建</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Library {
  id: string
  name: string
  asin?: string
  creator: string
  keywordCount: number
  productImage?: string
  productTitle?: string
}

interface Keyword {
  id: string
  keyword: string
  adsCount?: number
  negativeCount?: number
  tag?: string
  abaRank?: number
  trendPath: string
  selected: boolean
}

const activeTab = ref('custom')
const timezone = ref('PDT 2024-05-05 05:13')
const selectedCreator = ref('')
const librarySearch = ref('')
const keywordSearch = ref('')
const keywordTab = ref('关键词')
const dateRange = ref<[Date, Date] | null>(null)
const showCompare = ref(false)
const selectAll = ref(false)
const currentPage = ref(1)
const pageSize = ref(200)
const showCreateDialog = ref(false)
const showAddKeywordDialog = ref(false)
const showBatchDialog = ref(false)

const selectedLibrary = ref<Library | null>(null)

const newLibrary = ref({
  name: '',
  asin: ''
})

const libraries = ref<Library[]>([
  { id: '1', name: 'ASIN1_备用词库', asin: 'B00NJ2M43M', creator: 'screen@shot.com', keywordCount: 2, productImage: '', productTitle: 'Sony ZX Series Wired...' },
  { id: '2', name: 'jkinh', creator: 'demo@sparkxmarketing...', keywordCount: 0 },
  { id: '3', name: 'sw', creator: 'sylvie.li@sparkxmarketi...', keywordCount: 0 },
  { id: '4', name: '词库', creator: 'sylvie.li@sparkxmarketi...', keywordCount: 0 },
  { id: '5', name: 'asin1', creator: 'demo@sparkxmarketing...', keywordCount: 1 }
])

const keywords = ref<Keyword[]>([
  { id: '1', keyword: 'computer monitor', selected: false, trendPath: 'M0,20 Q20,18 40,12 T80,15' },
  { id: '2', keyword: '24 monitor', selected: false, trendPath: 'M0,22 Q20,15 40,10 T80,18' }
])

const filteredLibraries = computed(() => {
  let result = libraries.value
  if (librarySearch.value) {
    const query = librarySearch.value.toLowerCase()
    result = result.filter(lib => lib.name.toLowerCase().includes(query))
  }
  return result
})

const selectLibrary = (lib: Library) => {
  selectedLibrary.value = lib
}

const editLibrary = (lib: Library) => {
  console.log('Edit library:', lib.id)
}

const deleteLibrary = (lib: Library) => {
  console.log('Delete library:', lib.id)
}

const createLibrary = () => {
  libraries.value.push({
    id: Date.now().toString(),
    name: newLibrary.value.name,
    asin: newLibrary.value.asin || undefined,
    creator: 'current@user.com',
    keywordCount: 0
  })
  showCreateDialog.value = false
  newLibrary.value = { name: '', asin: '' }
}

const toggleSelectAll = () => {
  keywords.value.forEach(kw => {
    kw.selected = selectAll.value
  })
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.keyword-library {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  min-height: 600px;
  display: flex;
  flex-direction: column;
}

.library-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $space-4 $space-6;
  border-bottom: 1px solid $color-border;
  
  .header-tabs {
    :deep(.el-tabs__header) {
      margin: 0;
    }
  }
  
  .header-actions {
    .timezone {
      font-size: $text-small;
      color: $color-secondary;
    }
  }
}

.library-content {
  display: flex;
  flex: 1;
}

.library-sidebar {
  width: 300px;
  border-right: 1px solid $color-border;
  padding: $space-4;
  display: flex;
  flex-direction: column;
  
  .sidebar-header {
    display: flex;
    flex-direction: column;
    gap: $space-3;
    margin-bottom: $space-4;
    
    .creator-select,
    .library-search {
      width: 100%;
    }
  }
  
  .create-library-btn {
    width: 100%;
    margin-bottom: $space-4;
    background: $color-gold;
    border-color: $color-gold;
    
    &:hover {
      background: $color-gold-dark;
      border-color: $color-gold-dark;
    }
    
    .btn-icon {
      margin-right: $space-1;
    }
  }
  
  .library-list {
    flex: 1;
    overflow-y: auto;
  }
  
  .library-item {
    display: flex;
    align-items: flex-start;
    gap: $space-3;
    padding: $space-3;
    border-radius: $radius-md;
    cursor: pointer;
    margin-bottom: $space-2;
    transition: background 0.15s ease;
    
    &:hover {
      background: rgba($color-gold, 0.05);
    }
    
    &.active {
      background: rgba($color-gold, 0.1);
      border: 1px solid rgba($color-gold, 0.3);
    }
    
    .library-icon {
      font-size: $text-h4;
    }
    
    .library-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: $space-1;
      
      .library-name {
        font-size: $text-small;
        font-weight: 600;
        color: $color-text;
      }
      
      .library-asin {
        font-size: $text-caption;
        color: $color-gold;
      }
      
      .library-meta,
      .library-count {
        font-size: $text-caption;
        color: $color-muted;
      }
    }
    
    .library-actions {
      opacity: 0;
      transition: opacity 0.15s ease;
    }
    
    &:hover .library-actions {
      opacity: 1;
    }
  }
}

.keyword-main {
  flex: 1;
  padding: $space-4;
  overflow: auto;
}

.keyword-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.library-info-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $space-4;
  background: $color-surface;
  border-radius: $radius-lg;
  margin-bottom: $space-4;
  
  .info-left {
    display: flex;
    align-items: center;
    gap: $space-3;
    
    .asin-label {
      font-size: $text-caption;
      color: $color-secondary;
      background: $color-bg;
      padding: $space-1 $space-2;
      border-radius: $radius-sm;
    }
    
    .library-title {
      font-family: $font-heading;
      font-size: $text-body;
      font-weight: 600;
      color: $color-text;
    }
  }
  
  .product-info {
    display: flex;
    align-items: center;
    gap: $space-3;
    
    .product-image {
      width: 40px;
      height: 40px;
      border-radius: $radius-sm;
      object-fit: cover;
    }
    
    .product-text {
      display: flex;
      flex-direction: column;
      
      .product-title {
        font-size: $text-small;
        color: $color-text;
      }
      
      .product-asin {
        font-size: $text-caption;
        color: $color-gold;
      }
    }
  }
}

.keyword-toolbar {
  display: flex;
  align-items: center;
  gap: $space-4;
  margin-bottom: $space-4;
  
  .toolbar-search {
    flex: 1;
    max-width: 300px;
  }
}

.keyword-actions {
  display: flex;
  align-items: center;
  gap: $space-3;
  margin-bottom: $space-4;
  
  .el-button--primary {
    background: $color-gold;
    border-color: $color-gold;
    
    &:hover {
      background: $color-gold-dark;
      border-color: $color-gold-dark;
    }
  }
  
  .btn-icon {
    margin-right: $space-1;
  }
  
  .action-right {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: $space-3;
    
    .data-compare {
      font-size: $text-small;
      color: $color-secondary;
    }
  }
}

.keyword-table {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  overflow: hidden;
  flex: 1;
  
  .table-header {
    display: flex;
    align-items: center;
    padding: $space-3 $space-4;
    background: $color-bg;
    border-bottom: 1px solid $color-border;
    gap: $space-3;
    
    .col {
      font-size: $text-small;
      font-weight: 600;
      color: $color-secondary;
    }
  }
  
  .table-row {
    display: flex;
    align-items: center;
    padding: $space-3 $space-4;
    border-bottom: 1px solid $color-border;
    gap: $space-3;
    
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
    
    &.keyword {
      flex: 1;
      min-width: 150px;
      
      .keyword-text {
        font-weight: 500;
      }
    }
    
    &.ads,
    &.negative {
      width: 120px;
      text-align: center;
    }
    
    &.tag {
      width: 80px;
    }
    
    &.aba {
      width: 120px;
    }
    
    &.trend {
      width: 100px;
      
      .trend-chart {
        display: flex;
        align-items: center;
      }
    }
    
    &.actions {
      width: 120px;
      display: flex;
      gap: $space-1;
    }
  }
}

.keyword-pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: $space-4;
  
  .total {
    font-size: $text-small;
    color: $color-secondary;
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  
  .empty-icon {
    font-size: 64px;
    margin-bottom: $space-4;
  }
  
  .empty-text {
    font-size: $text-body;
    color: $color-secondary;
  }
}
</style>

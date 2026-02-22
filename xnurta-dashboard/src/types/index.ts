/**
 * Xnurta Type Definitions
 */

// ============================================
// Ad Types
// ============================================
export type AdType = 'SP' | 'SB' | 'SD' | 'DSP'

export type AdStatus = 'active' | 'paused' | 'archived'

export type MatchType = 'exact' | 'phrase' | 'broad'

export interface Campaign {
  id: number | string
  name: string
  type: AdType
  status: AdStatus
  budget: number
  spend: number
  sales: number
  orders: number
  acos: number
  roas: number
  impressions: number
  clicks: number
  ctr: number
  conversionRate: number
  createdAt: string
  updatedAt: string
}

export interface Keyword {
  id: number | string
  keyword: string
  matchType: MatchType
  campaignId: string
  adGroupId: string
  bid: number
  spend: number
  sales: number
  orders: number
  acos: number
  impressions: number
  clicks: number
}

export interface SearchTerm {
  id: number | string
  searchTerm: string
  keyword: string
  matchType: MatchType
  campaignId: string
  adGroupId: string
  spend: number
  sales: number
  orders: number
  acos: number
}

// ============================================
// Store Types
// ============================================
export interface Store {
  id: number | string
  name: string
  marketplace: string
  region: string
  currency: string
  type: 'Seller' | 'Vendor'
  authorized: boolean
  spApiAuthorized: boolean
}

// ============================================
// Product Types
// ============================================
export interface Product {
  id: number | string
  asin: string
  sku: string
  name: string
  imageUrl: string
  price: number
  totalSales: number
  totalOrders: number
  adSales: number
  adSpend: number
  tacos: number
  acos: number
  bsrRank?: number
  bsrCategory?: string
  status: 'active' | 'inactive' | 'deleted'
}

// ============================================
// AI Managed Group Types
// ============================================
export type AIPersonality = 1 | 2 | 3 | 4 | 5

export type AIGoal = 'growth' | 'stable'

export interface AIManagedGroup {
  id: number | string
  name: string
  status: 'running' | 'paused' | 'learning'
  personality: AIPersonality
  goal: AIGoal
  targetAcos?: number
  campaigns: string[]
  spend: number
  sales: number
  acos: number
  createdAt: string
}

export interface AIAction {
  id: number | string
  groupId: string
  type: 'bid_adjustment' | 'budget_adjustment' | 'keyword_negative' | 'targeting_change'
  description: string
  previousValue: number | string
  newValue: number | string
  reason: string
  createdAt: string
}

// ============================================
// Dashboard Types
// ============================================
export interface KpiData {
  id: string
  label: string
  value: number
  format: 'currency' | 'percent' | 'number'
  trend: number
  trendType: 'up' | 'down' | 'neutral'
  icon?: string
}

export interface ChartSeries {
  name: string
  data: number[]
  color: string
}

export interface TrendChartData {
  xAxis: string[]
  series: ChartSeries[]
}

// ============================================
// Dashboard Card Types
// ============================================
export type CardType = 
  | 'table-dimension'
  | 'table-time'
  | 'single-metric'
  | 'line-chart-dimension'
  | 'line-chart-multi'
  | 'pie-chart'
  | 'bar-chart'

export interface DashboardCard {
  id: number | string
  name: string
  description?: string
  type: CardType
  size: '1x1' | '1x2' | '2x1' | '2x2' | '3x2' | '3x4'
  dimension: string
  metrics: string[]
  filters: CardFilter[]
  createdBy: string
  createdAt: string
}

export interface CardFilter {
  field: string
  operator: 'eq' | 'neq' | 'gt' | 'lt' | 'gte' | 'lte' | 'in' | 'contains'
  value: unknown
}

export interface Dashboard {
  id: number | string
  name: string
  description?: string
  cards: DashboardCard[]
  filters: DashboardFilter[]
  createdBy: string
  createdAt: string
  isFavorite: boolean
}

export interface DashboardFilter {
  field: string
  label: string
  type: 'select' | 'multiselect' | 'daterange' | 'input'
  options?: { label: string; value: string }[]
  linkedCards: string[]
}

// ============================================
// Automation Rule Types
// ============================================
export type RuleType = 
  | 'time-based-bid'
  | 'time-based-budget'
  | 'performance-based-bid'
  | 'targeting'
  | 'enable-pause'
  | 'add-search-term'
  | 'add-negative'
  | 'inventory'
  | 'budget'

export interface AutomationRule {
  id: number | string
  name: string
  type: RuleType
  status: 'active' | 'paused'
  conditions: RuleCondition[]
  actions: RuleAction[]
  appliedTo: string[]
  createdBy: string
  createdAt: string
}

export interface RuleCondition {
  metric: string
  operator: 'gt' | 'lt' | 'gte' | 'lte' | 'eq' | 'between'
  value: number | [number, number]
  period?: string
}

export interface RuleAction {
  type: string
  value: number | string
}

// ============================================
// API Response Types
// ============================================
export interface ApiResponse<T> {
  code: number
  message: string
  data: T
  timestamp: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// ============================================
// Filter & Sort Types
// ============================================
export interface FilterOption {
  field: string
  operator: string
  value: unknown
}

export interface SortOption {
  field: string
  order: 'asc' | 'desc'
}

export interface QueryParams {
  page?: number
  pageSize?: number
  filters?: FilterOption[]
  sort?: SortOption
  search?: string
}

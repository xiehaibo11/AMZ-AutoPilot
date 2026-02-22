# Dashboard Page Overrides

> **PROJECT:** Xnurta - 广告自动化管理平台
> **Page Type:** 数据看板 / KPI 监控 / 广告分析
> **Updated:** 2026-02-04

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file.
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## 📐 布局覆盖 (Layout Overrides)

| 属性 | Master 值 | Dashboard 值 | 原因 |
|------|-----------|--------------|------|
| **Max Width** | 1200px | 1440px / Full | 数据密集需要更宽 |
| **Grid** | 12列 | 12列 | 保持一致 |
| **Sidebar** | 260px | 240px | 节省空间 |
| **Content Density** | Normal | High | 信息优先 |

### 网格布局

```css
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
  padding: 24px;
}

/* KPI 卡片 - 4列宽 */
.kpi-card {
  grid-column: span 3;
}

/* 大图表 - 8列宽 */
.chart-large {
  grid-column: span 8;
}

/* 侧边统计 - 4列宽 */
.stats-sidebar {
  grid-column: span 4;
}

/* 数据表格 - 全宽 */
.data-table {
  grid-column: span 12;
}
```

---

## 📊 数据可视化 (Data Visualization)

### 图表配色 (无红绿)

```css
/* 6色序列 - 黑金灰系 */
--chart-1: #CA8A04;  /* 主金 - 主要数据线 */
--chart-2: #1C1917;  /* 炭黑 - 次要数据线 */
--chart-3: #78716C;  /* 暖灰 - 第三数据 */
--chart-4: #D4AF37;  /* 亮金 - 高亮数据 */
--chart-5: #44403C;  /* 石灰 - 第五数据 */
--chart-6: #A16207;  /* 深金 - 第六数据 */
```

### 趋势颜色替代方案

| 语义 | ❌ 禁用 | ✓ 使用 | 视觉提示 |
|------|--------|--------|----------|
| **上涨** | 绿色 | `#D4AF37` 亮金 | ↑ 箭头 + 金色 |
| **下跌** | 红色 | `#57534E` 深灰 | ↓ 箭头 + 灰色 |
| **持平** | 灰色 | `#A8A29E` 中灰 | → 箭头 |
| **警告** | 黄色 | `#F59E0B` 琥珀 | ⚠ 图标 |

### 趋势指示器 CSS

```css
.trend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
}

.trend-up {
  color: #D4AF37;
}
.trend-up::before {
  content: '↑';
}

.trend-down {
  color: #57534E;
}
.trend-down::before {
  content: '↓';
}

.trend-neutral {
  color: #A8A29E;
}
.trend-neutral::before {
  content: '→';
}
```

---

## 🎴 KPI 卡片组件

### KPI 卡片结构

```html
<div class="kpi-card">
  <div class="kpi-header">
    <span class="kpi-icon"><!-- SVG icon --></span>
    <span class="kpi-label">广告花费</span>
  </div>
  <div class="kpi-value">$12,450</div>
  <div class="kpi-trend trend-up">+12.5%</div>
  <div class="kpi-comparison">较上周</div>
</div>
```

### KPI 卡片样式

```css
.kpi-card {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 20px;
  transition: all 300ms ease;
}

.kpi-card:hover {
  border-color: var(--color-border-gold);
  box-shadow: var(--shadow-md);
}

.kpi-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.kpi-icon {
  width: 32px;
  height: 32px;
  background: var(--color-surface);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-cta);
}

.kpi-label {
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.kpi-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.2;
  margin-bottom: 4px;
}

.kpi-comparison {
  font-size: 12px;
  color: var(--color-text-disabled);
}
```

---

## 📈 图表容器

```css
.chart-container {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.chart-title {
  font-family: 'Bodoni Moda', serif;
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text);
}

.chart-actions {
  display: flex;
  gap: 8px;
}

.chart-filter {
  padding: 6px 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-size: 13px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all 200ms ease;
}

.chart-filter:hover {
  border-color: var(--color-border-strong);
}

.chart-filter.active {
  background: var(--color-cta);
  border-color: var(--color-cta);
  color: white;
}
```

---

## 📋 数据表格覆盖

### 紧凑表格

```css
/* Dashboard 专用紧凑表格 */
.table-compact th,
.table-compact td {
  padding: 10px 12px;
  font-size: 13px;
}

/* 数值列右对齐 */
.table td[data-type="number"] {
  text-align: right;
  font-family: 'JetBrains Mono', monospace;
  font-variant-numeric: tabular-nums;
}

/* 状态列 */
.table td[data-type="status"] {
  text-align: center;
}

/* 行悬停高亮 */
.table-interactive tr:hover {
  background: rgba(202, 138, 4, 0.04);
}

/* 选中行 */
.table tr.selected {
  background: rgba(202, 138, 4, 0.08);
  border-left: 3px solid var(--color-cta);
}
```

---

## 🔔 仪表板专用组件

### 快速筛选栏

```css
.filter-bar {
  display: flex;
  gap: 12px;
  padding: 16px 24px;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.filter-tag {
  padding: 6px 14px;
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  font-size: 13px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all 200ms ease;
}

.filter-tag:hover {
  border-color: var(--color-border-strong);
}

.filter-tag.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
}
```

### 日期范围选择器

```css
.date-picker {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 14px;
  color: var(--color-text);
  cursor: pointer;
}

.date-picker:hover {
  border-color: var(--color-border-strong);
}

.date-picker-icon {
  color: var(--color-text-muted);
}
```

### 刷新按钮

```css
.refresh-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all 200ms ease;
}

.refresh-btn:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
}

.refresh-btn.loading {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

---

## 🔔 实时通知

```css
.notification-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 18px;
  height: 18px;
  background: var(--color-cta);
  border-radius: 50%;
  font-size: 11px;
  font-weight: 600;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: goldPulse 2s infinite;
}
```

---

## ⚙️ 页面特定建议

### 交互效果
- ✓ Hover tooltips 显示详细数据
- ✓ 图表点击放大
- ✓ 行悬停高亮
- ✓ 平滑的筛选动画
- ✓ 数据加载 skeleton

### 数据更新
- ✓ 支持自动刷新 (30s/60s/5min)
- ✓ 手动刷新按钮
- ✓ 更新时间戳显示

### 可访问性
- ✓ 所有图表提供数据表格替代
- ✓ 颜色不是唯一区分方式 (配合箭头/图标)
- ✓ 键盘可导航

# Xnurta Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Xnurta - 广告自动化管理平台
**Product Price:** $3,600 / 套
**Generated:** 2026-02-04
**Category:** Premium SaaS / Black-Gold Luxury

---

## 🚫 颜色禁令 (Color Restrictions)

**严禁使用以下颜色：**
- ❌ 蓝色 (Blue) - 任何色相 200-260
- ❌ 紫色 (Purple) - 任何色相 260-320
- ❌ 红色 (Red) - 任何色相 340-20
- ❌ 绿色 (Green) - 任何色相 80-160

**仅允许使用：**
- ✓ 黑色系 (Black/Charcoal)
- ✓ 金色/琥珀色 (Gold/Amber)
- ✓ 暖灰色系 (Warm Gray)
- ✓ 米色/象牙白 (Cream/Ivory)
- ✓ 棕色/咖啡色 (Brown/Coffee)

---

## 🎨 核心配色方案 (Core Color Palette)

### 品牌色 (Brand Colors)

| 角色 | 名称 | HEX | CSS 变量 | 用途 |
|------|------|-----|----------|------|
| **Primary** | 炭墨黑 | `#1C1917` | `--color-primary` | 导航/标题/主文本 |
| **Secondary** | 石灰 | `#44403C` | `--color-secondary` | 次级文本/边栏 |
| **CTA** | 琥珀金 | `#CA8A04` | `--color-cta` | 关键按钮/重要操作 |
| **CTA Hover** | 深金 | `#A16207` | `--color-cta-hover` | CTA 悬停态 |
| **Accent** | 亮金 | `#D4AF37` | `--color-accent` | 高亮/徽章/成就 |

### 背景色 (Background Colors)

| 角色 | 名称 | HEX | CSS 变量 | 用途 |
|------|------|-----|----------|------|
| **Background** | 象牙白 | `#FAFAF9` | `--color-bg` | 页面背景 |
| **Surface** | 暖白 | `#F5F5F4` | `--color-surface` | 卡片/容器背景 |
| **Elevated** | 纯白 | `#FFFFFF` | `--color-elevated` | 悬浮元素/模态框 |
| **Muted** | 米灰 | `#E7E5E4` | `--color-muted` | 禁用态/分割线 |

### 文字色 (Text Colors)

| 角色 | 名称 | HEX | CSS 变量 | 用途 |
|------|------|-----|----------|------|
| **Text Primary** | 墨黑 | `#0C0A09` | `--color-text` | 主文字 |
| **Text Secondary** | 深灰 | `#44403C` | `--color-text-secondary` | 次级文字 |
| **Text Muted** | 中灰 | `#78716C` | `--color-text-muted` | 辅助说明 |
| **Text Disabled** | 浅灰 | `#A8A29E` | `--color-text-disabled` | 禁用文字 |

### 边框色 (Border Colors)

| 角色 | HEX | CSS 变量 |
|------|-----|----------|
| **Border Default** | `#D6D3D1` | `--color-border` |
| **Border Subtle** | `#E7E5E4` | `--color-border-subtle` |
| **Border Strong** | `#A8A29E` | `--color-border-strong` |
| **Border Gold** | `#CA8A04` | `--color-border-gold` |

### 📊 数据可视化色板 (Data Visualization - 禁用红绿)

| 语义 | 名称 | HEX | CSS 变量 | 替代逻辑 |
|------|------|-----|----------|----------|
| **上涨/正向** | 亮金 | `#D4AF37` | `--color-positive` | 金色=财富增长 |
| **下跌/负向** | 深灰 | `#57534E` | `--color-negative` | 深灰=消退 |
| **中性/持平** | 中灰 | `#A8A29E` | `--color-neutral` | 灰色=无变化 |
| **警告** | 琥珀 | `#F59E0B` | `--color-warning` | 橙黄=注意 |
| **强调** | 纯金 | `#CA8A04` | `--color-highlight` | 金色=重点 |

### 图表配色 (Chart Colors - 6色序列)

```css
--chart-1: #CA8A04;  /* 主金色 */
--chart-2: #1C1917;  /* 炭黑 */
--chart-3: #78716C;  /* 暖灰 */
--chart-4: #D4AF37;  /* 亮金 */
--chart-5: #44403C;  /* 石灰 */
--chart-6: #A16207;  /* 深金 */
```

---

## 🌙 深色模式 (Dark Mode)

| 角色 | Light Mode | Dark Mode | CSS 变量 |
|------|------------|-----------|----------|
| **Background** | `#FAFAF9` | `#0C0A09` | `--color-bg` |
| **Surface** | `#F5F5F4` | `#1C1917` | `--color-surface` |
| **Elevated** | `#FFFFFF` | `#292524` | `--color-elevated` |
| **Text Primary** | `#0C0A09` | `#FAFAF9` | `--color-text` |
| **Text Secondary** | `#44403C` | `#A8A29E` | `--color-text-secondary` |
| **Border** | `#D6D3D1` | `#44403C` | `--color-border` |
| **CTA** | `#CA8A04` | `#D4AF37` | `--color-cta` |

---

## ✒️ 字体系统 (Typography)

### 字体配对: Bodoni Moda / Jost / JetBrains Mono

| 用途 | 字体 | 字重 | 备注 |
|------|------|------|------|
| **标题** | Bodoni Moda | 600-700 | 高对比优雅衬线 |
| **正文** | Jost | 300-500 | 几何无衬线 |
| **数据/代码** | JetBrains Mono | 400-500 | 等宽字体 |

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;500;600;700&family=Jost:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
```

### 字体尺寸 (Type Scale)

| Token | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| `--text-display` | 64px | 1.1 | 700 | Hero 大标题 |
| `--text-h1` | 48px | 1.15 | 700 | 页面标题 |
| `--text-h2` | 36px | 1.2 | 600 | 区块标题 |
| `--text-h3` | 24px | 1.3 | 600 | 卡片标题 |
| `--text-h4` | 20px | 1.4 | 500 | 小标题 |
| `--text-body` | 16px | 1.6 | 400 | 正文 |
| `--text-small` | 14px | 1.5 | 400 | 辅助文字 |
| `--text-caption` | 12px | 1.4 | 400 | 标签/说明 |
| `--text-data` | 32px | 1.2 | 700 | KPI 数值 |

---

## 📐 间距系统 (Spacing)

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `--space-1` | 4px | `p-1` | 紧凑间隙 |
| `--space-2` | 8px | `p-2` | 图标间距 |
| `--space-3` | 12px | `p-3` | 表单元素 |
| `--space-4` | 16px | `p-4` | 标准内边距 |
| `--space-5` | 20px | `p-5` | 卡片内边距 |
| `--space-6` | 24px | `p-6` | 区块内边距 |
| `--space-8` | 32px | `p-8` | 大间距 |
| `--space-10` | 40px | `p-10` | 区块外边距 |
| `--space-12` | 48px | `p-12` | 大区块间 |
| `--space-16` | 64px | `p-16` | Hero 区域 |
| `--space-20` | 80px | `p-20` | 页面顶部 |
| `--space-24` | 96px | `p-24` | 主区块间 |

---

## 🔲 圆角系统 (Border Radius)

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 4px | 徽章/标签 |
| `--radius-md` | 8px | 按钮/输入框 |
| `--radius-lg` | 12px | 卡片/下拉菜单 |
| `--radius-xl` | 16px | 模态框/大卡片 |
| `--radius-2xl` | 24px | 特殊容器 |
| `--radius-full` | 9999px | 圆形/胶囊 |

---

## 🌑 阴影系统 (Shadows)

```css
--shadow-xs: 0 1px 2px rgba(12, 10, 9, 0.04);
--shadow-sm: 0 2px 4px rgba(12, 10, 9, 0.06);
--shadow-md: 0 4px 8px rgba(12, 10, 9, 0.08);
--shadow-lg: 0 8px 16px rgba(12, 10, 9, 0.10);
--shadow-xl: 0 16px 32px rgba(12, 10, 9, 0.12);
--shadow-2xl: 0 24px 48px rgba(12, 10, 9, 0.16);

/* 金色光晕 - CTA 专用 */
--shadow-gold: 0 4px 20px rgba(202, 138, 4, 0.25);
--shadow-gold-lg: 0 8px 30px rgba(202, 138, 4, 0.35);

/* 内阴影 - 输入框聚焦 */
--shadow-inner: inset 0 2px 4px rgba(12, 10, 9, 0.06);
```

---

## 🔘 组件规范 (Components)

### 按钮 (Buttons)

```css
/* Primary CTA - 金色 */
.btn-primary {
  background: var(--color-cta);
  color: white;
  padding: 12px 28px;
  border-radius: 8px;
  font-family: 'Jost', sans-serif;
  font-weight: 600;
  font-size: 15px;
  box-shadow: var(--shadow-gold);
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}
.btn-primary:hover {
  background: var(--color-cta-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-gold-lg);
}
.btn-primary:active {
  transform: translateY(0);
}

/* Secondary - 黑边框 */
.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  padding: 10px 26px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 250ms ease;
  cursor: pointer;
}
.btn-secondary:hover {
  background: var(--color-primary);
  color: white;
}

/* Ghost - 透明 */
.btn-ghost {
  background: transparent;
  color: var(--color-text-secondary);
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 500;
  transition: all 200ms ease;
  cursor: pointer;
}
.btn-ghost:hover {
  background: var(--color-muted);
  color: var(--color-text);
}
```

### 卡片 (Cards)

```css
/* 标准卡片 */
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: 12px;
  padding: 24px;
  transition: all 300ms ease;
}
.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
  border-color: var(--color-border);
}

/* 玻璃卡片 */
.card-glass {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(28, 25, 23, 0.06);
  border-radius: 12px;
  padding: 24px;
}

/* 数据卡片 */
.card-data {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 20px 24px;
}

/* 金边高亮卡片 */
.card-highlight {
  background: var(--color-elevated);
  border: 2px solid var(--color-cta);
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-gold);
}
```

### KPI 数据展示

```css
.kpi-card {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 20px 24px;
}
.kpi-value {
  font-family: 'Bodoni Moda', serif;
  font-size: 32px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.2;
}
.kpi-label {
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 4px;
}

/* 趋势指示器 - 不用红绿 */
.trend-up {
  color: var(--color-positive); /* 金色 #D4AF37 */
}
.trend-down {
  color: var(--color-negative); /* 深灰 #57534E */
}
.trend-neutral {
  color: var(--color-neutral); /* 中灰 #A8A29E */
}
```

### 表单元素

```css
/* 输入框 */
.input {
  width: 100%;
  padding: 12px 16px;
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-family: 'Jost', sans-serif;
  font-size: 15px;
  color: var(--color-text);
  transition: all 200ms ease;
}
.input:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(28, 25, 23, 0.08);
}
.input::placeholder {
  color: var(--color-text-disabled);
}

/* 下拉选择 */
.select {
  appearance: none;
  padding-right: 40px;
  background-image: url("data:image/svg+xml,..."); /* chevron icon */
  background-repeat: no-repeat;
  background-position: right 12px center;
}
```

### 表格 (Tables)

```css
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th {
  background: var(--color-muted);
  font-weight: 600;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-secondary);
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}
.table td {
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border-subtle);
  font-size: 14px;
  color: var(--color-text);
}
.table tr:hover td {
  background: var(--color-surface);
}
```

### 导航 (Navigation)

```css
.nav {
  background: var(--color-elevated);
  border-bottom: 1px solid var(--color-border);
  padding: 0 24px;
  height: 64px;
}
.nav-item {
  color: var(--color-text-secondary);
  font-weight: 500;
  padding: 20px 16px;
  transition: color 200ms ease;
  cursor: pointer;
}
.nav-item:hover {
  color: var(--color-text);
}
.nav-item.active {
  color: var(--color-cta);
  border-bottom: 2px solid var(--color-cta);
}
```

### 侧边栏 (Sidebar)

```css
.sidebar {
  width: 260px;
  background: var(--color-primary);
  color: var(--color-bg);
  padding: 24px 0;
}
.sidebar-item {
  padding: 12px 24px;
  color: rgba(250, 250, 249, 0.7);
  font-size: 14px;
  font-weight: 500;
  transition: all 200ms ease;
  cursor: pointer;
}
.sidebar-item:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--color-bg);
}
.sidebar-item.active {
  background: rgba(202, 138, 4, 0.15);
  color: var(--color-accent);
  border-left: 3px solid var(--color-cta);
}
```

### 徽章 (Badges)

```css
/* 状态徽章 */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.badge-active {
  background: rgba(202, 138, 4, 0.15);
  color: #CA8A04;
}
.badge-paused {
  background: var(--color-muted);
  color: var(--color-text-muted);
}
.badge-premium {
  background: linear-gradient(135deg, #CA8A04 0%, #D4AF37 100%);
  color: white;
}
```

### 模态框 (Modal)

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(12, 10, 9, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.modal {
  background: var(--color-elevated);
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-2xl);
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  font-family: 'Bodoni Moda', serif;
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 16px;
}
```

---

## 📊 功能模块设计 (Feature Modules)

基于 Xnurta 功能架构设计：

### 1. 数据看板 (Dashboard)
- **布局**: 12列响应式网格
- **KPI 卡片**: 使用 `.kpi-card` 展示核心指标
- **图表色板**: 使用 `--chart-1` 到 `--chart-6`
- **趋势**: 金色上涨，深灰下跌

### 2. AI 智能中心 (AI Center)
- **AI 状态指示**: 金色脉冲动画表示运行中
- **AI 人格**: 1-5 档使用金色渐变条
- **行动空间卡片**: 使用 `.card-highlight` 突出

### 3. 广告管理 (Ad Management)
- **批量操作栏**: 悬浮底部，深色背景
- **筛选器**: 使用下拉和标签组合
- **状态标签**: 金色=活跃，灰色=暂停

### 4. 效率工具 (Efficiency Tools)
- **规则列表**: 使用 `.table` 样式
- **开关控制**: 使用金色作为激活态

### 5. AMC 数据工作室
- **模型卡片**: 使用 `.card` 带图标
- **人群创建流程**: 步骤指示器使用金色

---

## 🎬 动效系统 (Motion)

### 过渡时间 (Timing)

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-fast` | 150ms | 微交互 |
| `--duration-base` | 250ms | 标准过渡 |
| `--duration-slow` | 400ms | 页面切换 |
| `--duration-slower` | 600ms | 复杂动画 |

### 缓动函数 (Easing)

```css
--ease-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### 常用动画

```css
/* 淡入 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 向上滑入 */
@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* 金色脉冲 (AI 运行状态) */
@keyframes goldPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(202, 138, 4, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(202, 138, 4, 0); }
}

/* 数值滚动 */
@keyframes countUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## ⚠️ 禁止事项 (Anti-Patterns)

### 颜色禁令
- ❌ **任何蓝色** — 包括 sky, blue, indigo, cyan
- ❌ **任何紫色** — 包括 violet, purple, fuchsia
- ❌ **任何红色** — 包括 red, rose, pink
- ❌ **任何绿色** — 包括 green, emerald, teal

### 设计禁令
- ❌ **Emojis 作为图标** — 使用 SVG (Heroicons/Lucide)
- ❌ **缺少 cursor:pointer** — 所有可点击元素
- ❌ **布局位移 hover** — 使用 translateY 而非 scale
- ❌ **低对比度文字** — 保持 4.5:1 最低
- ❌ **瞬间状态变化** — 使用 200-400ms 过渡
- ❌ **隐形焦点状态** — 必须有清晰 focus 样式
- ❌ **廉价渐变/纹理** — 保持克制高级

---

## ✅ 交付前检查清单

### 颜色检查
- [ ] 无蓝色使用
- [ ] 无紫色使用
- [ ] 无红色使用
- [ ] 无绿色使用
- [ ] 仅使用黑/金/灰/米色系

### 组件检查
- [ ] 无 emoji 图标
- [ ] 所有图标来自 Heroicons/Lucide
- [ ] cursor-pointer 在所有可点击元素
- [ ] Hover 有平滑过渡 (200-400ms)
- [ ] 文字对比度 ≥ 4.5:1
- [ ] 焦点状态清晰可见

### 响应式检查
- [ ] 375px 移动端
- [ ] 768px 平板
- [ ] 1024px 笔记本
- [ ] 1440px 桌面
- [ ] 无水平滚动

### 可访问性检查
- [ ] prefers-reduced-motion 尊重
- [ ] 键盘可导航
- [ ] 屏幕阅读器友好

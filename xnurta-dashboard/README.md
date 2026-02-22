# Xnurta Dashboard

> 智能广告自动化管理平台 - Premium SaaS Dashboard

## 技术栈

- **前端框架**: Vue 3 + TypeScript
- **构建工具**: Vite 5
- **UI 组件库**: Element Plus
- **图表库**: ECharts + vue-echarts
- **状态管理**: Pinia
- **路由**: Vue Router 4
- **样式**: SCSS + CSS Variables

## 设计系统

本项目使用 **Premium Black + Gold** 黑金克制风设计系统。

### 颜色禁令 ⚠️

**严禁使用以下颜色：**
- ❌ 蓝色 (Blue) - 色相 200-260
- ❌ 紫色 (Purple) - 色相 260-320
- ❌ 红色 (Red) - 色相 340-20
- ❌ 绿色 (Green) - 色相 80-160

**仅允许使用：**
- ✓ 黑色系 (Black/Charcoal)
- ✓ 金色/琥珀色 (Gold/Amber)
- ✓ 暖灰色系 (Warm Gray)
- ✓ 米色/象牙白 (Cream/Ivory)

### 主色板

| 角色 | 颜色 | HEX |
|------|------|-----|
| Primary | 炭墨黑 | `#1C1917` |
| Secondary | 石灰 | `#44403C` |
| CTA | 琥珀金 | `#CA8A04` |
| Background | 象牙白 | `#FAFAF9` |
| Text | 墨黑 | `#0C0A09` |

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 生产构建

```bash
npm run build
```

## 项目结构

```
xnurta-dashboard/
├── public/                 # 静态资源
├── src/
│   ├── assets/            # 样式、图片、字体
│   │   └── styles/
│   │       ├── variables.scss   # 设计系统变量
│   │       └── main.scss        # 全局样式
│   ├── components/        # 组件
│   │   ├── common/        # 通用组件
│   │   ├── dashboard/     # 看板组件
│   │   ├── charts/        # 图表组件
│   │   └── layout/        # 布局组件
│   ├── composables/       # 组合式函数
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态管理
│   ├── types/             # TypeScript 类型定义
│   ├── utils/             # 工具函数
│   ├── views/             # 页面视图
│   │   ├── dashboard/     # 数据看板
│   │   ├── ads/           # 广告管理
│   │   ├── ai-center/     # AI 智能中心
│   │   └── settings/      # 设置
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 功能模块

### 1. 数据看板
- 首页看板：KPI 概览、销售总览、核心关注、榜单
- 自定义看板：自由组合卡片，多种图表类型

### 2. AI 智能中心
- AI 托管组管理
- AI 人格设置（保守/稳健/中性/进取/激进）
- AI 行动空间配置

### 3. 广告管理
- 广告活动/广告组/关键词/搜索词管理
- 智能筛选
- 批量操作

### 4. 设置
- 账号管理
- 显示偏好
- 通知设置
- 团队管理

## 设计文档

完整设计规范请参阅：
- `../design-system/xnurta/MASTER.md`
- `../开发设计.md`

## License

Private - All Rights Reserved

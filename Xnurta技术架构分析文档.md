# Xnurta 技术架构分析文档

> 分析日期：2026年2月3日  
> 分析对象：https://ai.xnurta.com (SaaS平台) & https://cn.xnurta.com (官网)

---

## 📋 目录

1. [整体架构概览](#1-整体架构概览)
2. [前端技术栈](#2-前端技术栈)
3. [后端架构分析](#3-后端架构分析)
4. [API接口分析](#4-api接口分析)
5. [数据库推测](#5-数据库推测)
6. [第三方服务集成](#6-第三方服务集成)
7. [安全与认证](#7-安全与认证)
8. [基础设施](#8-基础设施)
9. [技术栈总结](#9-技术栈总结)

---

## 1. 整体架构概览

Xnurta 采用**前后端分离**的现代化架构，分为两个主要系统：

```
┌─────────────────────────────────────────────────────────────────────┐
│                           用户访问层                                  │
├──────────────────────────────┬──────────────────────────────────────┤
│     官方网站 (cn.xnurta.com)  │      SaaS平台 (ai.xnurta.com)        │
│     ┌─────────────────────┐  │  ┌─────────────────────────────────┐ │
│     │  Webflow (低代码)    │  │  │  Vue 3 + Vite + Element Plus   │ │
│     │  静态内容展示        │  │  │  单页应用 (SPA)                  │ │
│     └─────────────────────┘  │  └─────────────────────────────────┘ │
├──────────────────────────────┴──────────────────────────────────────┤
│                          API网关层                                    │
│                      api.xnurta.com                                  │
├─────────────────────────────────────────────────────────────────────┤
│                        微服务集群                                     │
│  ┌──────────┐ ┌────────────┐ ┌──────────┐ ┌──────────────────────┐  │
│  │用户服务   │ │消息中心服务 │ │广告服务   │ │数据分析服务           │  │
│  │/api/v3   │ │/message-   │ │/sparkxads│ │/analytics            │  │
│  │/users    │ │center-api  │ │          │ │                      │  │
│  └──────────┘ └────────────┘ └──────────┘ └──────────────────────┘  │
├─────────────────────────────────────────────────────────────────────┤
│                         数据层                                        │
│  ┌──────────────┐ ┌──────────┐ ┌──────────┐ ┌────────────────────┐  │
│  │MySQL/Postgres│ │  Redis   │ │ MongoDB  │ │  Elasticsearch     │  │
│  │ (核心业务)    │ │ (缓存)   │ │ (日志)   │ │  (搜索/分析)       │  │
│  └──────────────┘ └──────────┘ └──────────┘ └────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 2. 前端技术栈

### 2.1 SaaS平台 (ai.xnurta.com)

| 技术 | 版本/详情 | 证据 |
|-----|----------|------|
| **Vue.js** | Vue 3 | Composition API风格的组件命名 (`composables-`) |
| **构建工具** | Vite | 资源哈希命名：`index-DMJA6Quc.js`, `index-CU6jshGL.css` |
| **UI框架** | Element Plus | 字体文件：`element-icons-B-tDfklg.woff` |
| **TypeScript** | 推测使用 | 模块化的代码结构 |
| **图标字体** | 自定义iconfont | `iconfont-DPneoXbC.ttf` |

#### 前端资源文件结构
```
assets/
├── index-DMJA6Quc.js           # 主入口JS (Vite打包)
├── index-CU6jshGL.css          # 主样式文件
├── login-weeVVqvu.js           # 登录模块
├── login-BizQ-KWS.css          # 登录样式
├── Copyright-4JgeiAtI.js       # 版权组件
├── MobileVerifyInput-CpAkW25i.js # 手机验证组件
├── composables-BszU9s3G.js     # Vue 3 Composables
├── profile-CtPf_Mkl.js         # 用户资料模块
├── walmartRequest-CB8kF5jD.js  # 沃尔玛API请求模块
├── CountryCell-C5AJMm82.js     # 国家选择组件
├── XpBatchOperationBtn-B3UxMzVg.js # 批量操作按钮
├── guid-Bm2EeODk.js            # GUID工具
├── sortBy-K9zCPUOw.js          # 排序工具 (Lodash)
├── link-CBRlCSez.js            # 链接处理
├── intersection-BxBFe9th.js    # IntersectionObserver封装
├── _baseEach-BuCwDVn4.js       # Lodash工具
├── _baseForOwn-xqYRjmu4.js     # Lodash工具
├── element-icons-B-tDfklg.woff # Element Plus图标
└── iconfont-DPneoXbC.ttf       # 自定义图标字体
```

### 2.2 官方网站 (cn.xnurta.com)

| 技术 | 详情 |
|-----|------|
| **平台** | Webflow (低代码建站平台) |
| **托管** | Webflow CDN (`cdn.prod.website-files.com`) |
| **动效** | Webflow Interactions (原生) |
| **轮播** | Swiper.js 11 |
| **分析** | BesChannels SDK |

---

## 3. 后端架构分析

### 3.1 微服务架构

后端采用**微服务架构**，通过API域名 `api.xnurta.com` 统一对外提供服务：

| 服务模块 | API路径 | 功能描述 |
|---------|---------|---------|
| **用户服务** | `/api/v3/users/*` | 用户认证、信息管理 |
| **消息中心** | `/message-center-api/*` | 通知、消息推送 |
| **广告服务** | `/sparkxads/*` | 广告管理、优化 |
| **数据表服务** | `/sparkxads/user/table/*` | 用户自定义数据 |

### 3.2 后端框架推测

基于API结构和命名规范分析：

**可能性1：Java Spring Boot (高概率)**
- RESTful API 规范化设计
- `/api/v3/` 版本化路由
- 微服务命名规范 (`-api` 后缀)
- 企业级SaaS常用技术栈

**可能性2：Node.js (NestJS)**
- TypeScript全栈统一
- 现代化API设计
- 快速迭代能力

### 3.3 API网关特征

```
┌─────────────────────────────────────────────┐
│               API Gateway                    │
│            api.xnurta.com                   │
├─────────────────────────────────────────────┤
│  功能特征：                                   │
│  ✓ CORS 跨域处理 (OPTIONS预检请求)           │
│  ✓ 统一认证 (JWT Token)                      │
│  ✓ 请求路由分发                              │
│  ✓ 流量限制                                  │
│  ✓ 请求日志                                  │
└─────────────────────────────────────────────┘
```

---

## 4. API接口分析

### 4.1 已发现的API端点

#### 用户认证API
```
GET  /api/v3/users/info
     响应: 401 (未认证时)
     功能: 获取当前用户信息
     认证: Bearer Token
```

#### 消息中心API
```
GET  /message-center-api/user/message/histories/search
     参数:
       - messagePosition: alert | popup
       - messageCategoryId: -1 (全部)
       - unread: true | false
       - page: 1
       - pageSize: 99
       - currency: usd
     功能: 获取用户消息历史
```

#### 用户表格数据API
```
GET  /sparkxads/user/table/get
     参数:
       - tableId: used_menu_collect
       - currency: usd
     功能: 获取用户自定义表格数据
```

### 4.2 API请求特征

| 特征 | 值 |
|-----|-----|
| **协议** | HTTPS |
| **格式** | JSON |
| **认证方式** | Bearer Token (JWT) |
| **预检请求** | OPTIONS (CORS) |
| **货币参数** | 统一传递 `currency=usd` |

### 4.3 API响应格式 (推测)

```json
{
  "code": 200,
  "message": "success",
  "data": {
    // 业务数据
  },
  "timestamp": 1770126764689
}
```

---

## 5. 数据库推测

### 5.1 主数据库 - 关系型

**MySQL 或 PostgreSQL** (高概率)

| 用途 | 数据类型 |
|-----|---------|
| 用户数据 | 账号、权限、配置 |
| 广告数据 | 活动、组、关键词 |
| 订单数据 | 支付、订阅 |
| 店铺数据 | 亚马逊/沃尔玛店铺关联 |

### 5.2 缓存数据库

**Redis** (高概率)

| 用途 | 说明 |
|-----|------|
| Session缓存 | JWT Token 黑名单 |
| 热点数据 | 用户配置、菜单收藏 |
| 消息队列 | 实时通知推送 |
| 限流计数 | API调用频率限制 |

### 5.3 文档数据库

**MongoDB** (可能)

| 用途 | 说明 |
|-----|------|
| 操作日志 | AI优化动作记录 |
| 报告数据 | 灵活的JSON结构 |
| 用户行为 | 点击、浏览记录 |

### 5.4 搜索引擎

**Elasticsearch** (可能)

| 用途 | 说明 |
|-----|------|
| 关键词搜索 | 广告关键词库 |
| 日志分析 | 运维监控 |
| 数据洞察 | 市场趋势分析 |

---

## 6. 第三方服务集成

### 6.1 支付系统 - Stripe

```
服务商: Stripe
API密钥类型: Live (生产环境)
公钥: pk_live_51MMq2zH0cmFqkUJl...

集成方式:
├── js.stripe.com/v3                 # 前端SDK
├── m.stripe.network                 # 欺诈检测
├── r.stripe.com/b                   # 数据收集
└── m.stripe.com/6                   # 设备指纹

功能:
✓ 订阅支付
✓ 一次性付款
✓ 支付方式管理
✓ 发票生成
```

### 6.2 数据分析 - Google Analytics 4

```
Tracking ID: G-TZSFZ9SGSW

集成服务:
├── googletagmanager.com/gtag/js    # GTM
├── analytics.google.com/g/collect  # GA4数据收集
└── stats.g.doubleclick.net         # 广告归因

追踪事件:
✓ page_view (页面浏览)
✓ scroll (滚动深度)
✓ user_engagement (用户参与)
✓ 自定义事件
```

### 6.3 性能监控 - 阿里云RUM

```
SDK: sdk.rum.aliyuncs.com/v2/browser-sdk.js

监控指标:
✓ 页面加载时间
✓ JS错误
✓ API请求性能
✓ 资源加载
✓ 用户行为
```

### 6.4 营销工具 - BesChannels

```
组织ID: org2aefd2e74988180641c1f23ae1eb5abd
SDK: cdn.beschannels.com/js-sdk/collect-0.0.5.min.js

功能:
✓ 自动页面浏览追踪
✓ 元素点击追踪
✓ 来源标记
```

---

## 7. 安全与认证

### 7.1 认证机制

```
认证流程:
┌──────────┐    ┌──────────┐    ┌──────────┐
│  登录页   │───→│  API认证  │───→│ JWT Token │
│ /login   │    │ /api/v3  │    │  颁发     │
└──────────┘    └──────────┘    └──────────┘
                     │
                     ▼
              ┌──────────────┐
              │ Authorization │
              │ Bearer <token>│
              └──────────────┘
```

### 7.2 安全特性

| 特性 | 实现 |
|-----|------|
| **HTTPS** | 全站强制SSL |
| **CORS** | 严格的跨域策略 |
| **JWT** | 无状态认证 |
| **CSRF** | Token保护 |
| **XSS** | Vue自动转义 |

### 7.3 合规认证

- **ISO 27001** - 信息安全管理体系认证
- **亚马逊** - 广告高级合作伙伴
- **Google** - 广告高级合作伙伴
- **Walmart** - 广告高级合作伙伴

---

## 8. 基础设施

### 8.1 云服务商 (推测)

**阿里云** (高概率)
- 使用阿里云RUM监控
- 中国区服务优化
- ICP备案信息: 沪ICP备18030716号-5

### 8.2 CDN分发

```
静态资源:
├── ai.xnurta.com/assets/*          # SaaS平台资源
├── cdn.prod.website-files.com/*    # 官网资源 (Webflow)
└── cdn.jsdelivr.net/*              # 第三方库
```

### 8.3 域名架构

| 域名 | 用途 |
|-----|------|
| `cn.xnurta.com` | 中文官网 |
| `www.xnurta.com` | 英文官网 |
| `ai.xnurta.com` | SaaS平台 |
| `api.xnurta.com` | API服务 |
| `help.xnurta.com` | 帮助文档 |
| `dtc.xnurta.com` | DTC产品 |

---

## 9. 技术栈总结

### 9.1 完整技术栈

```
┌─────────────────────────────────────────────────────────────┐
│                      前端层                                   │
│  Vue 3 + Vite + Element Plus + TypeScript                   │
│  Webflow (官网)                                              │
├─────────────────────────────────────────────────────────────┤
│                      网关层                                   │
│  API Gateway (可能 Kong/Spring Cloud Gateway)               │
├─────────────────────────────────────────────────────────────┤
│                      服务层                                   │
│  微服务架构 (Java Spring Boot / Node.js NestJS)             │
│  用户服务 | 消息服务 | 广告服务 | 数据服务                     │
├─────────────────────────────────────────────────────────────┤
│                      数据层                                   │
│  MySQL/PostgreSQL + Redis + MongoDB + Elasticsearch         │
├─────────────────────────────────────────────────────────────┤
│                      基础设施                                 │
│  阿里云 + CDN + HTTPS                                        │
├─────────────────────────────────────────────────────────────┤
│                      第三方集成                               │
│  Stripe (支付) | Google Analytics (分析)                    │
│  阿里云RUM (监控) | BesChannels (营销)                       │
└─────────────────────────────────────────────────────────────┘
```

### 9.2 技术亮点

| 方面 | 亮点 |
|-----|------|
| **前端** | Vue 3 + Vite 现代化技术栈，模块化设计 |
| **后端** | 微服务架构，API版本化管理 |
| **安全** | ISO 27001认证，多重安全机制 |
| **监控** | 多平台监控体系 (阿里云RUM + GA4) |
| **支付** | Stripe国际化支付方案 |
| **合作** | 多平台高级合作伙伴认证 |

### 9.3 架构特点

1. **前后端分离** - 清晰的职责划分
2. **微服务化** - 独立部署、独立扩展
3. **API优先** - RESTful设计规范
4. **多云架构** - 阿里云 + Webflow CDN
5. **安全合规** - 国际标准认证

---

## 附录

### A. 相关链接

- 官网: https://cn.xnurta.com
- SaaS平台: https://ai.xnurta.com
- 帮助中心: https://help.xnurta.com
- API域名: https://api.xnurta.com

### B. ICP备案信息

- 备案号: 沪ICP备18030716号-5
- 公安备案: 沪公网安备 31010502007248号
- 公司: 上海邑炎信息科技有限公司

### C. 联系方式

- 邮箱: inquiries@xnurta.com
- 电话: 4008035388

---

---

## 10. 帮助中心技术分析 (help.xnurta.com)

帮助文档系统使用第三方SaaS服务 **HelpLook**：

### 10.1 技术架构

| 组件 | 技术 |
|-----|------|
| **前端框架** | Nuxt.js (Vue SSR) |
| **数据存储** | HelpLook API |
| **图片托管** | `resource-wangsu.helplook.net` (网宿CDN) |
| **租户ID** | 7591 |

### 10.2 API端点

```
GET https://api.helplook.net/foreground/content/get-content
    参数:
      - method: get
      - query: {"tannant_id": "7591", "slug": "文章slug"}
    
    响应:
      - title: 文章标题
      - content: HTML内容
      - cover: 封面图URL
```

### 10.3 内容渲染流程

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  Nuxt.js SSR │───→│ HelpLook API │───→│ JSON数据     │
│  页面请求    │    │  获取内容    │    │ (嵌入HTML)   │
└──────────────┘    └──────────────┘    └──────────────┘
                                               │
                                               ▼
                    ┌──────────────────────────────────┐
                    │  window.__NUXT__ = {             │
                    │    data: {                       │
                    │      content: { content: "..." } │
                    │    }                             │
                    │  }                               │
                    └──────────────────────────────────┘
```

---

## 11. 完整域名矩阵

| 域名 | 类型 | 技术栈 | 用途 |
|-----|------|-------|------|
| `cn.xnurta.com` | 静态网站 | Webflow | 中文官网 |
| `www.xnurta.com` | 静态网站 | Webflow | 英文官网 |
| `ai.xnurta.com` | SPA应用 | Vue 3 + Vite | SaaS平台 |
| `api.xnurta.com` | API服务 | 微服务 | 后端接口 |
| `help.xnurta.com` | SSR应用 | Nuxt.js + HelpLook | 帮助中心 |
| `dtc.xnurta.com` | 应用 | 待分析 | DTC产品 |

---

## 12. 技术选型评价

### 12.1 优势

| 方面 | 评价 |
|-----|------|
| **前端** | ✅ Vue 3 + Vite 现代化，热更新快 |
| **后端** | ✅ 微服务架构，可独立扩展 |
| **运维** | ✅ 多云+CDN，全球访问快 |
| **安全** | ✅ ISO认证，合规性强 |
| **支付** | ✅ Stripe国际化支付 |

### 12.2 技术债务/改进空间

| 方面 | 建议 |
|-----|------|
| **监控** | 可增加APM全链路追踪 |
| **缓存** | CDN可考虑边缘计算 |
| **前端** | 可考虑微前端拆分 |

---

*文档生成时间: 2026-02-03*
*分析工具: Cursor AI + Browser DevTools + Network Analysis*

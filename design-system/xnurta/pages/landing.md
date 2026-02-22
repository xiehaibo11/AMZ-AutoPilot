# Landing Page Overrides

> **PROJECT:** Xnurta - 广告自动化管理平台
> **Page Type:** 官网首页 / 营销落地页
> **Updated:** 2026-02-04

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file.
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## 📐 布局覆盖 (Layout Overrides)

| 属性 | Master 值 | Landing 值 | 原因 |
|------|-----------|------------|------|
| **Max Width** | 1200px | 1200px (内容) / Full (背景) | 保持阅读舒适 |
| **Layout** | Grid | 全宽区块 + 居中内容 | 营销页面标准 |
| **Hero Height** | - | 100vh 或 min 600px | 首屏冲击力 |

### 页面区块顺序

1. **Hero Section** - 主视觉 + 核心价值 + CTA
2. **Trust Badges** - 客户 Logo / 合作伙伴
3. **Features** - 核心功能展示
4. **How It Works** - 使用流程
5. **Pricing** - 定价方案 ($3,600)
6. **Testimonials** - 客户评价
7. **FAQ** - 常见问题
8. **Final CTA** - 底部行动号召
9. **Footer** - 页脚导航

---

## 🎯 Hero Section

### 结构

```html
<section class="hero">
  <div class="hero-content">
    <span class="hero-badge">AI 驱动的广告优化平台</span>
    <h1 class="hero-title">
      让 AI 接管你的<br>
      <span class="text-gold">亚马逊广告</span>
    </h1>
    <p class="hero-description">
      Xnurta 帮助品牌卖家自动优化广告投放，
      降低 ACOS，提升 ROAS，节省 80% 的广告管理时间
    </p>
    <div class="hero-cta">
      <button class="btn-primary btn-lg">免费试用 14 天</button>
      <button class="btn-secondary btn-lg">预约演示</button>
    </div>
    <p class="hero-trust">已有 2,000+ 品牌信赖 Xnurta</p>
  </div>
  <div class="hero-visual">
    <!-- Dashboard 截图 / 动画 -->
  </div>
</section>
```

### Hero 样式

```css
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 120px 24px 80px;
  background: linear-gradient(
    180deg,
    var(--color-bg) 0%,
    var(--color-surface) 100%
  );
}

.hero-content {
  max-width: 640px;
}

.hero-badge {
  display: inline-block;
  padding: 6px 14px;
  background: rgba(202, 138, 4, 0.1);
  border: 1px solid rgba(202, 138, 4, 0.3);
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-cta);
  margin-bottom: 24px;
}

.hero-title {
  font-family: 'Bodoni Moda', serif;
  font-size: clamp(40px, 6vw, 64px);
  font-weight: 700;
  line-height: 1.1;
  color: var(--color-text);
  margin-bottom: 24px;
}

.text-gold {
  color: var(--color-cta);
}

.hero-description {
  font-family: 'Jost', sans-serif;
  font-size: 18px;
  line-height: 1.7;
  color: var(--color-text-secondary);
  margin-bottom: 32px;
  max-width: 500px;
}

.hero-cta {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.btn-lg {
  padding: 16px 32px;
  font-size: 16px;
}

.hero-trust {
  font-size: 14px;
  color: var(--color-text-muted);
}
```

---

## 🏆 Trust Badges

```css
.trust-section {
  padding: 60px 24px;
  background: var(--color-surface);
  border-top: 1px solid var(--color-border-subtle);
  border-bottom: 1px solid var(--color-border-subtle);
}

.trust-title {
  text-align: center;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-text-muted);
  margin-bottom: 32px;
}

.logo-grid {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 48px;
  flex-wrap: wrap;
}

.logo-grid img {
  height: 32px;
  opacity: 0.6;
  filter: grayscale(100%);
  transition: all 300ms ease;
}

.logo-grid img:hover {
  opacity: 1;
  filter: grayscale(0%);
}
```

---

## ✨ Features Section

### 功能卡片

```css
.features-section {
  padding: 120px 24px;
}

.features-header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 64px;
}

.section-label {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-cta);
  margin-bottom: 16px;
}

.section-title {
  font-family: 'Bodoni Moda', serif;
  font-size: 40px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 16px;
}

.section-description {
  font-size: 18px;
  color: var(--color-text-secondary);
  line-height: 1.7;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 32px;
  transition: all 400ms ease;
}

.feature-card:hover {
  border-color: var(--color-cta);
  box-shadow: var(--shadow-gold);
  transform: translateY(-8px);
}

.feature-icon {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #CA8A04 0%, #D4AF37 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 24px;
}

.feature-title {
  font-family: 'Bodoni Moda', serif;
  font-size: 22px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 12px;
}

.feature-description {
  font-size: 15px;
  color: var(--color-text-secondary);
  line-height: 1.6;
}
```

---

## 💰 Pricing Section

### 定价卡片 ($3,600)

```css
.pricing-section {
  padding: 120px 24px;
  background: var(--color-primary);
  color: var(--color-bg);
}

.pricing-card {
  max-width: 500px;
  margin: 0 auto;
  background: var(--color-elevated);
  border: 2px solid var(--color-cta);
  border-radius: 24px;
  padding: 48px;
  text-align: center;
  box-shadow: var(--shadow-gold-lg);
}

.pricing-badge {
  display: inline-block;
  padding: 6px 16px;
  background: linear-gradient(135deg, #CA8A04 0%, #D4AF37 100%);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: white;
  margin-bottom: 24px;
}

.pricing-amount {
  font-family: 'Bodoni Moda', serif;
  font-size: 64px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1;
}

.pricing-amount span {
  font-size: 24px;
  vertical-align: super;
}

.pricing-period {
  font-size: 16px;
  color: var(--color-text-muted);
  margin-top: 8px;
  margin-bottom: 32px;
}

.pricing-features {
  text-align: left;
  margin-bottom: 32px;
}

.pricing-feature {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border-subtle);
  font-size: 15px;
  color: var(--color-text);
}

.pricing-feature-icon {
  width: 20px;
  height: 20px;
  background: rgba(202, 138, 4, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-cta);
}

.pricing-cta {
  width: 100%;
  padding: 18px 32px;
  font-size: 17px;
}
```

---

## 💬 Testimonials

```css
.testimonials-section {
  padding: 120px 24px;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
}

.testimonial-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 32px;
}

.testimonial-rating {
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
  color: var(--color-cta);
}

.testimonial-content {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text);
  margin-bottom: 24px;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.testimonial-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.testimonial-name {
  font-weight: 600;
  color: var(--color-text);
}

.testimonial-role {
  font-size: 14px;
  color: var(--color-text-muted);
}
```

---

## ❓ FAQ Section

```css
.faq-section {
  padding: 120px 24px;
  background: var(--color-surface);
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: var(--color-elevated);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  margin-bottom: 16px;
  overflow: hidden;
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  font-size: 17px;
  font-weight: 600;
  color: var(--color-text);
  cursor: pointer;
  transition: all 200ms ease;
}

.faq-question:hover {
  color: var(--color-cta);
}

.faq-answer {
  padding: 0 24px 24px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-text-secondary);
}

.faq-icon {
  transition: transform 300ms ease;
}

.faq-item.open .faq-icon {
  transform: rotate(45deg);
}
```

---

## 📞 Final CTA

```css
.final-cta {
  padding: 120px 24px;
  text-align: center;
  background: linear-gradient(
    180deg,
    var(--color-bg) 0%,
    var(--color-surface) 50%,
    var(--color-bg) 100%
  );
}

.final-cta-title {
  font-family: 'Bodoni Moda', serif;
  font-size: 48px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 16px;
}

.final-cta-description {
  font-size: 18px;
  color: var(--color-text-secondary);
  margin-bottom: 32px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.final-cta-buttons {
  display: flex;
  justify-content: center;
  gap: 16px;
}
```

---

## 🦶 Footer

```css
.footer {
  background: var(--color-primary);
  color: var(--color-bg);
  padding: 80px 24px 40px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: 48px;
  max-width: 1200px;
  margin: 0 auto 48px;
}

.footer-brand {
  max-width: 280px;
}

.footer-logo {
  font-family: 'Bodoni Moda', serif;
  font-size: 24px;
  font-weight: 700;
  color: var(--color-bg);
  margin-bottom: 16px;
}

.footer-description {
  font-size: 14px;
  line-height: 1.7;
  color: rgba(250, 250, 249, 0.7);
}

.footer-column-title {
  font-weight: 600;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 20px;
  color: var(--color-cta);
}

.footer-link {
  display: block;
  font-size: 14px;
  color: rgba(250, 250, 249, 0.7);
  padding: 8px 0;
  transition: color 200ms ease;
}

.footer-link:hover {
  color: var(--color-bg);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 24px;
  text-align: center;
  font-size: 13px;
  color: rgba(250, 250, 249, 0.5);
}
```

---

## ⚙️ 页面特定建议

### 动效
- ✓ 滚动时元素渐入 (stagger animation)
- ✓ Logo grid 淡入
- ✓ 统计数字滚动动画
- ✓ 评价轮播
- ✓ CTA 按钮悬停光晕

### 性能
- ✓ Hero 图片使用 WebP
- ✓ 图片懒加载
- ✓ 关键 CSS 内联

### SEO
- ✓ 语义化 HTML
- ✓ 结构化数据 (Product, FAQ)
- ✓ Open Graph 元标签

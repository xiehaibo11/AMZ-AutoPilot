# Auth Page Overrides

> **PROJECT:** Xnurta - 广告自动化管理平台
> **Page Type:** 认证页面 (登录 / 注册 / 忘记密码)
> **Updated:** 2026-02-04

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file.
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## 📐 布局覆盖 (Layout Overrides)

| 属性 | Master 值 | Auth 值 | 原因 |
|------|-----------|---------|------|
| **Max Width** | 1200px | 440px (表单) | 聚焦于表单 |
| **Layout** | Grid | 单列居中 | 减少干扰 |
| **Background** | 纯色 | 分屏或全宽 | 品牌展示 |

### 布局方案

#### 方案 A: 分屏布局 (桌面端推荐)

```html
<div class="auth-container">
  <div class="auth-brand">
    <!-- 左侧品牌区域 -->
  </div>
  <div class="auth-form-section">
    <!-- 右侧表单区域 -->
  </div>
</div>
```

#### 方案 B: 居中表单 (移动端自动切换)

```html
<div class="auth-container auth-centered">
  <div class="auth-form-section">
    <!-- 表单居中 -->
  </div>
</div>
```

---

## 🎨 布局样式

### 分屏布局

```css
.auth-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}

@media (max-width: 768px) {
  .auth-container {
    grid-template-columns: 1fr;
  }
  .auth-brand {
    display: none;
  }
}

/* 左侧品牌区域 */
.auth-brand {
  background: var(--color-primary);
  padding: 64px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.auth-brand::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(202, 138, 4, 0.1) 0%,
    transparent 50%
  );
}

.auth-brand-content {
  position: relative;
  z-index: 1;
  color: var(--color-bg);
}

.auth-brand-logo {
  font-family: 'Bodoni Moda', serif;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 48px;
}

.auth-brand-title {
  font-family: 'Bodoni Moda', serif;
  font-size: 40px;
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: 24px;
}

.auth-brand-title .text-gold {
  color: var(--color-cta);
}

.auth-brand-description {
  font-size: 16px;
  line-height: 1.7;
  color: rgba(250, 250, 249, 0.8);
  max-width: 400px;
}

/* 右侧表单区域 */
.auth-form-section {
  background: var(--color-bg);
  padding: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-form-wrapper {
  width: 100%;
  max-width: 400px;
}
```

---

## 📝 表单组件

### 表单头部

```css
.auth-header {
  text-align: center;
  margin-bottom: 40px;
}

.auth-mobile-logo {
  display: none;
  font-family: 'Bodoni Moda', serif;
  font-size: 28px;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 32px;
}

@media (max-width: 768px) {
  .auth-mobile-logo {
    display: block;
  }
}

.auth-title {
  font-family: 'Bodoni Moda', serif;
  font-size: 28px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 8px;
}

.auth-subtitle {
  font-size: 15px;
  color: var(--color-text-muted);
}
```

### 表单样式

```css
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 输入框组 */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  background: var(--color-elevated);
  border: 1.5px solid var(--color-border);
  border-radius: 10px;
  font-family: 'Jost', sans-serif;
  font-size: 15px;
  color: var(--color-text);
  transition: all 200ms ease;
}

.form-input:hover {
  border-color: var(--color-border-strong);
}

.form-input:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 4px rgba(28, 25, 23, 0.06);
}

.form-input::placeholder {
  color: var(--color-text-disabled);
}

/* 密码输入框 */
.form-input-password {
  position: relative;
}

.form-input-password input {
  padding-right: 48px;
}

.password-toggle {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 4px;
  transition: color 200ms ease;
}

.password-toggle:hover {
  color: var(--color-text);
}

/* 错误状态 */
.form-input.error {
  border-color: var(--color-warning);
}

.form-error {
  font-size: 13px;
  color: var(--color-warning);
  display: flex;
  align-items: center;
  gap: 6px;
}
```

### 复选框

```css
.form-checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.form-checkbox input {
  width: 18px;
  height: 18px;
  accent-color: var(--color-cta);
  cursor: pointer;
}

.form-checkbox-label {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.form-checkbox-label a {
  color: var(--color-cta);
  text-decoration: none;
  font-weight: 500;
}

.form-checkbox-label a:hover {
  text-decoration: underline;
}
```

### 提交按钮

```css
.auth-submit {
  width: 100%;
  padding: 16px 24px;
  background: var(--color-cta);
  color: white;
  border: none;
  border-radius: 10px;
  font-family: 'Jost', sans-serif;
  font-size: 16px;
  font-weight: 600;
  box-shadow: var(--shadow-gold);
  cursor: pointer;
  transition: all 300ms ease;
  margin-top: 8px;
}

.auth-submit:hover {
  background: var(--color-cta-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-gold-lg);
}

.auth-submit:active {
  transform: translateY(0);
}

.auth-submit:disabled {
  background: var(--color-muted);
  color: var(--color-text-disabled);
  box-shadow: none;
  cursor: not-allowed;
  transform: none;
}

/* 加载状态 */
.auth-submit.loading {
  position: relative;
  color: transparent;
}

.auth-submit.loading::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid white;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
```

---

## 🔗 辅助链接

```css
.auth-links {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
}

.auth-link {
  font-size: 14px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color 200ms ease;
}

.auth-link:hover {
  color: var(--color-cta);
}
```

---

## 🔐 社交登录

```css
.auth-divider {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 24px 0;
}

.auth-divider-line {
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.auth-divider-text {
  font-size: 13px;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.auth-social-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.auth-social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 14px 24px;
  background: var(--color-elevated);
  border: 1.5px solid var(--color-border);
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text);
  cursor: pointer;
  transition: all 200ms ease;
}

.auth-social-btn:hover {
  border-color: var(--color-border-strong);
  background: var(--color-surface);
}

.auth-social-btn svg {
  width: 20px;
  height: 20px;
}
```

---

## 📱 响应式覆盖

```css
@media (max-width: 768px) {
  .auth-form-section {
    padding: 32px 24px;
  }

  .auth-title {
    font-size: 24px;
  }

  .form-input {
    padding: 12px 14px;
    font-size: 16px; /* 防止 iOS 缩放 */
  }

  .auth-submit {
    padding: 14px 24px;
  }
}
```

---

## 🔔 状态反馈

### 成功状态

```css
.auth-success {
  text-align: center;
  padding: 48px 24px;
}

.auth-success-icon {
  width: 64px;
  height: 64px;
  background: rgba(202, 138, 4, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  color: var(--color-cta);
}

.auth-success-title {
  font-family: 'Bodoni Moda', serif;
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 12px;
}

.auth-success-message {
  font-size: 15px;
  color: var(--color-text-muted);
  margin-bottom: 32px;
}
```

### 错误提示

```css
.auth-error-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.3);
  border-radius: 10px;
  margin-bottom: 20px;
}

.auth-error-icon {
  color: var(--color-warning);
  flex-shrink: 0;
}

.auth-error-text {
  font-size: 14px;
  color: var(--color-text);
}
```

---

## ⚙️ 页面特定建议

### 交互效果
- ✓ 输入框聚焦动画
- ✓ 提交按钮加载状态
- ✓ 成功/错误反馈动画
- ✓ 密码强度指示器 (使用金色渐变)

### 表单优化
- ✓ 输入验证实时反馈
- ✓ 表单自动填充样式处理
- ✓ Enter 键提交
- ✓ Tab 键导航顺序

### 可访问性
- ✓ 所有输入框有关联 label
- ✓ 错误信息与输入框关联 (aria-describedby)
- ✓ 焦点状态清晰可见
- ✓ 屏幕阅读器友好

### 安全性
- ✓ CSRF 保护
- ✓ 密码强度要求提示
- ✓ 登录失败锁定提示
- ✓ 验证码集成 (如需要)

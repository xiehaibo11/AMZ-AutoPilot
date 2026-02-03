# 如何查找 Brand Store ID 和 Page ID

> 原文链接: https://help.xnurta.com/zh/docs/aB032IuY


### 什么是 Brand Store ID 和 Page ID？

#### Brand Store ID
用于识别您的**Amazon 品牌旗舰店整体（首页）**。
#### Page ID
用于识别品牌旗舰店内的**具体页面或标签页**（例如产品系列页、活动页等）。在创建基于 Brand Store 的受众（如 Page View、Page Click、Video Play）时，通常需要使用这些 ID。
### 如何查找 Brand Store ID

### 操作步骤


1. 打开您的Amazon Brand Store 首页
2. 查看浏览器地址栏中的 URL
3. 找到 URL 中/stores/page/后面的字段
4. 该字段即为您的Brand Store ID

### 示例

![图片1](./images/如何查找_Brand_Store_ID_和_Page_ID_img1.png)
`https://www.amazon.com/stores/page/D24FDA17-DECF-46BB-AF47-AF4647D2B1F8/`**Brand Store ID**`D24FDA17-DECF-46BB-AF47-AF4647D2B1F8`
### 如何查找 Page ID
品牌旗舰店中的**每一个页面或标签页**都对应一个独立的 Page ID。
#### 操作步骤


1. 进入您想要分析的Brand Store 页面或标签页（例如 “Deals”、“New Arrivals”）
2. 查看浏览器地址栏中的 URL
3. 找到 URL 中/stores/page/后面的字段
4. 该字段即为该页面的Page ID

### 示例

![图片2](./images/如何查找_Brand_Store_ID_和_Page_ID_img2.png)
https://www.amazon.com/stores/page/5C80765D-E7F2-4A46-8619-88447C2DFF60/👉**Page ID**5C80765D-E7F2-4A46-8619-88447C2DFF60
### 使用说明与注意事项

#### Store ID 与 Page ID 的区别


- Store ID通常来自品牌旗舰店的首页
- Page ID来自旗舰店内的各个子页面或标签页

#### 每个页面都有唯一的 Page ID
即使在同一个 Brand Store 中，不同页面也会对应不同的 Page ID。
#### 支持添加多个Page ID
在创建受众时，您可以同时添加多个 Page ID。
#### 无需额外参数
只需使用`/stores/page/`后显示的 ID 字段即可。
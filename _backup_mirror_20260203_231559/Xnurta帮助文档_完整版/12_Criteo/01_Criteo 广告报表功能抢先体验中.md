# Criteo 广告报表功能抢先体验中

> 原文链接: https://help.xnurta.com/zh/docs/Criteo-reporting

We're sorry but Xnurta doesn't work properly without JavaScript enabled. Please enable it to continue.
- English
- 中文
|？最近两周环比ROAS变差的商品有哪些账号登录手机号登录获取验证码登录忘记密码？Copyright © 2018-2026 Xnurta.com 邑炎科技沪ICP备18030716号-5
![图片1](/assets/beian-1_QVWmWl.png)
沪公网安备 31010502007248号分享看板标题不显示Xnurta// 根据路径动态设置标题，避免分享页面显示 Xnurta
      if (window.location.pathname === '/custom-board/share') {
        document.title = 'Shared Dashboard'
      }浏览器语言为英文, 重定向到官网;(function () {
        if (
          navigator.language &&
          navigator.language.indexOf('en') >= 0 &&
          location.pathname === '/' &&
          location.hostname === 'ai.xnurta.com'
        ) {
          window.location.href = 'https://www.xnurta.com'
        }
      })()Google Consent Modewindow.dataLayer = window.dataLayer || []
      window.gtag = function () {
        dataLayer.push(arguments)
      }

      gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied'
      })Google Analytics;(function () {
        var gtagId = 'G-SKJ59C1KP1'
        if (window.location.host === 'ai.xnurta.com') {
          gtagId = 'G-TZSFZ9SGSW'
        }
        window.gaId = gtagId

        var gaSrcUrl = 'https://www.googletagmanager.com/gtag/js?id=' + gtagId
        var scriptElem = document.createElement('script')
        scriptElem.src = gaSrcUrl
        scriptElem.async = true
        document.body.appendChild(scriptElem)

        window.dataLayer = window.dataLayer || []
        window.gtag = function () {
          dataLayer.push(arguments)
        }
        gtag('js', new Date())

        var gtagConfigParams = {
          send_page_view: false
        }
        window.gtagConfig = function (params) {
          gtagConfigParams = { ...gtagConfigParams, ...params }
          if (
            gtagConfigParams.user_id &&
            gtagConfigParams.profile_name &&
            gtagConfigParams.country &&
            gtagConfigParams.currency &&
            gtagConfigParams.time_zone &&
            gtagConfigParams.page_language
          ) {
            gtag('config', gtagId, gtagConfigParams)
          }
        }
        var gaUserId = localStorage.getItem('ga_user_id')
        if (gaUserId && gaUserId.length > 0) {
          gtag('config', gtagId, { user_id: gaUserId, send_page_view: false })
        } else {
          gtag('config', gtagId, { send_page_view: false })
        }
      })()ARMS!(function (c, b, d, a) {
        var env = 'local'
        if (window.location.href.indexOf('test') >= 0) {
          env = 'daily'
        } else if (window.location.href.indexOf('pre') >= 0 || window.location.href.indexOf('prd-test') >= 0) {
          env = 'pre'
        } else if (window.location.href.indexOf('ai.xnurta.com') >= 0) {
          env = 'prod'
        }

        c[a] || (c[a] = {})
        c[a] = {
          endpoint:
            'https://proj-xtrace-6dcbb77ef4ba6ef5466b5debf9e2f951-cn-hangzhou.cn-hangzhou.log.aliyuncs.com/rum/web/v2?workspace=default-cms-1534728640327246-cn-hangzhou&service_id=f40klqxjda@3a39a76ad0fdfde315a97',
          env: env,
          spaMode: 'history',
          collectors: {
            perf: true,
            webVitals: true,
            api: true,
            staticResource: true,
            jsError: true,
            consoleError: true,
            action: true
          },
          tracing: true,
          sessionConfig: {
            sampleRate: 1,
            maxDuration: 86400000,
            overtime: 3600000,
            storage: 'localStorage'
          }
        }
        with (b)
          with (body)
            with (insertBefore(createElement('script'), firstChild)) setAttribute('crossorigin', '', (src = d))
      })(window, document, 'https://sdk.rum.aliyuncs.com/v2/browser-sdk.js', '__rum')App Cuewindow.AppcuesSettings = { enableURLDetection: true }项目入口文件
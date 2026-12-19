# 藏经楼（藏经阁）学习页

单页入口 `#longhua/cangjinglou`，从龙华寺全景图现有“藏经楼”建筑点击或键盘 Enter／空格进入。页面名称依据用户素材及讲解采用“藏经楼”，不新增独立三宝详情页。

继续复用 knowledge-template 与 tianwang.css，保留 38:62 双栏、contain 图片、右侧滚动、底部返回与三类学习弹窗。

图片仅从用户《龙华寺藏经楼·龙华三宝.png》提取左侧区域 `(71,170,746,662)`，保存为 `assets/cangjinglou/overview.png`；无生成素材，不修改造像及背景。

八段用户讲解原文完整保留。数据文件 `dist/cangjinglou-data.js` 中的 `cangjinglouReference` 是讲解正文入口；考点另在 `cards` 中维护。保留全部藏经版本、历史时期、年代、数字和宝印完整篆字。

自动检查覆盖八段原文、三宝和藏经版本、图片尺寸、唯一导航及地图入口目标。浏览器视觉验收情况以交付说明为准。

# 沪上导游

根据《01_首页PRD_V1.2》实现的上海导游口语备考平台首页。

## 本地运行

需要 Node.js 18 或更高版本，无第三方运行依赖。

```sh
cd sites/hushang-tour-guide
npm run dev
```

打开 http://127.0.0.1:4173 。运行 `npm run check` 检查脚本与公告规则。

## 当前范围

- 响应式首页、五项导航、三大功能卡片、六项快捷入口。
- 平台更新中心：分类、时间轴、同页详情、手机列表与详情切换、失败重试和空状态。
- 公告按已发布、生效时间、首页展示期限筛选；已读不影响有效性。
- 使用指南、键盘操作、对话框及未开放模块提示。
- 默认未登录，没有课程、成绩、公告或推荐的虚构生产数据。

## 数据与后续对接

`dist/data.json` 为当前公开数据入口。默认数组为空。公告记录字段为 `id,type,status,publishedAt,effectiveAt,homeVisible,homeUntil,title,summary,body,module,scope`，时间必须使用包含时区的 ISO 8601 字符串。`status` 仅 `published` 公开展示；正文采用纯文本渲染，避免任意 HTML 注入。

当前为前端首版，未提供账户、课程、题库、考试、后台管理及真实学习数据服务。未开放功能明确提示。未来后端必须在返回数据前过滤非公开记录并验证权限；前端筛选不构成访问控制。为避免泄露，静态 JSON 只能放公开数据，不能放草稿、个人数据或密钥。

推荐与学习聚合在对应模块发布后对接；不会将原型的统计数字作为真实数据展示。页面图片从用户提供的 PRD 原型提取，仅用于本项目界面还原，发布方应确认相关素材使用权。

## 发布

`sites/hushang-tour-guide/dist` 可直接用于静态托管。Sites 配置保存在同目录的 `.openai/hosting.json`。GitHub Pages 工作流会将 `dist` 作为网站发布目录，需仓库 Pages 的 Source 设置为 GitHub Actions。

# 沪上导游 · 景区页面生成工具

## 以后如何使用

在 Codex 中打开本仓库，提供已标注好的景区地图/景点全景图、高清详情图、实景封面、视频和文字，提出：“按沪上导游页面模板创建［景区］，保留原站点其他页面，预览后同步 GitHub 并部署原站。”
不要重新生成整套 HTML/CSS。生成器将新景区写入 content/courses/ 和 dist/generated-courses.js，公用组件自动渲染三层页面。

- A 景区首页：地图图片与透明区域、滚轮放大缩小、拖拽/键盘、重置、图层；右侧景区介绍、实景图及视频，底部完整讲解词。
- B 景点全景：已标注图片及透明热点、右侧一句话认识、1–4 项核心考点和示例讲解，底部看点导航。
- C 考点详情：高清图片、一句话认识、1–4 项核心考点，以及同一组看点导航；不应包含热点和示例讲解。
- 保留现有导航、原图和视觉样式；新景区不画龙华寺专属装饰，不编造历史、传说或讲解词。
- 旧页面保留既有知识数据（部分已确认的旧页考点数大于四）；弥勒殿作为首个重构验证案例，新生成内容严格检查 1–4 项。

## 素材准备

参考 examples/course-input.json（实际已有弥勒殿资料，**仅用于示例，不要发布成重复景区**）。用户提供自然语言和文件即可，由执行者填写清单。
mapSize 和 imageSize 是原图宽高；mapBox、hotspots.box 为 [左,上,宽,高] (原图百分比，范围 0–100)；mapPolygon 为百分比坐标字符串，例如 "10,10 30,10 30,25 10,25"。不要根据容器宽高计算。

图片可使用清单相邻目录的文件（自动复制到 dist/assets/generated/<景区id>/），或已在 dist/assets 中的路径，例如 ./assets/milet/overview.webp。
由 AI 对照标注提出区域坐标，再在实际图上检查点击效果，不重新绘制标注。需要可视化校准时，在浏览器本地打开 tools/hotspot-calibrator.html，选择图片、填写名称和目标 ID，在图片上拖框，导出百分比坐标 JSON。需要修正时调整 JSON 坐标。
视频使用已托管的 HTTPS MP4 地址或已有站点 ./media/ 路径。原站大视频经独立媒体路由提供，勿把大 MP4 写入 Worker；收到新视频原文件时先安排受支持的媒体托管，然后填入地址。

## 操作

在 sites/hushang-tour-guide 目录：

    node scripts/generate-course.mjs /path/to/course.json --check
    node scripts/generate-course.mjs /path/to/course.json
    npm run check
    npm run build

明确更新已存在的新景区时使用 --replace；不要覆盖 longhua。 
生成后路由 #learn/<course-id>、#learn/<course-id>/<spot-id>、#learn/<course-id>/<spot-id>/<lesson-id> 自动生效。
如果景区已出现在上海景点地图，填写对应的 catalogSceneId（从 dist/scene-catalog.js 查找真实 id），点击原有“进入景区学习”按钮即可进入；未在地图目录中的景区先通过生成路由访问，需另行确认经纬度和分类后才能加入地图，以免伪造地点。
如需添加龙华寺已有课程的新页面，复用 lessonPageProps/mountKnowledge 并按现有路由注册，不另建重复龙华寺首页。

## 验收与部署

- 页内浏览器检查地图拖拽、滚轮、缩放按钮、重置、图层及每个热点；核对页面切换、导航、原图不拉伸。
- 验证概览页才出现示例讲解，所有详情无热点、无示例讲解，新数据最多四卡；无视频时不渲染空播放器。
- 运行测试和 build。保留既有站点身份、D1、账号 API、视频路由以及线上完整内容。
- 核对 GitHub main 最新改动和站点源码 HEAD；先同步经过验证的更改，再使用 Sites 发布到已有站点，不创建新站点、不过度覆盖不同步的用户修改，确认部署状态。

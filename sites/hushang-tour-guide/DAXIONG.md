# 大雄宝殿学习页

复用 `knowledge-template.js` 和 `tianwang.css`；新内容位于 `dist/daxiong-data.js`，路由与学习弹窗位于 `dist/daxiong.js`。本次仅完成本地实现，未发布线上。

入口为 `#longhua/daxiong`，上海地图的龙华寺大雄宝殿条目、龙华寺全景大雄宝殿热点均可进入。四个详情路由为 `/vairocana`、`/samantabhadra`、`/manjushri`、`/guanyin`。页面沿用 38:62 等高双栏、contain 图片、右栏滚动、固定底部看点导航及三类学习弹窗。

## 素材对应

来源目录：`导游备考PRD_Word/龙华寺/大雄宝殿/`。五张图片仅按矩形 `(30,166,836,675)` 提取左侧插画，不修改人物、坐骑、标注与颜色；没有生成素材。源图中的编号 1、2、3、6 保留，四个透明热点分别对应主佛、文殊、普贤、背面观音。编号 6 属于背面观音提示，不代表新增第六个看点。

| 用户素材 | 网页素材 |
| --- | --- |
| 文殊普贤骑狮象造像.png | assets/daxiong/overview.png |
| 毗卢遮那佛详情学习页.png | assets/daxiong/vairocana.png |
| 普贤菩萨局部去除白象标注.png | assets/daxiong/samantabhadra.png |
| 文殊菩萨与青狮.png | assets/daxiong/manjushri.png |
| 自在观音详情页.png | assets/daxiong/guanyin.png |

完整示例稿保留在全景页，仅合并断行、整理标点、将“闭幕冥想”校正为“闭目冥想”；详情示例围绕当前对象整理。现有知识库的华严三圣、陆龟牌等信息保留。新旧材料的左右方位及文殊宝剑、普贤如意表述存在口径或图文差异，相关卡片标注待核实。方位以本次参考图的观者视角呈现。

## 验证

Node 脚本语法检查、`node --test`（41 项）、`node scripts/build.mjs` 通过。新增检查覆盖五张素材格式和尺寸、看点唯一性、热点边界及目标、完整讲解稿关键内容、原知识与待核实说明。

浏览器工具访问本地预览超时，后续会话失效；尚未完成实际浏览器的热点、弹窗和滚动操作验收，也未完成与天王殿同视口对照。不能将自动检查结果视作视觉验收通过。

本机可在此目录运行 `node scripts/build.mjs` 和 `node server.mjs`，访问 `http://127.0.0.1:4173/#longhua/daxiong`。

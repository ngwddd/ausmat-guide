# AUSMAT 学习工作台 · v2.6

面向 AUSMAT / WACE 学生的中英双语学习网站，包含科目资料、考核日程、知识导图、ATAR 估算和国际升学资料。

- [打开 GitHub Pages](https://ngwddd.github.io/ausmat-guide/)
- [查看 GitHub 版本记录](https://github.com/ngwddd/ausmat-guide/releases)

## 功能

- [科目资料库](https://ngwddd.github.io/ausmat-guide/#resources)支持科目、类型和关键词筛选。
- [考试日程](https://ngwddd.github.io/ausmat-guide/#timetable)记录 Sunway 2026 年 5 月入学批次，实际安排以学校通知为准。
- [知识导图](https://ngwddd.github.io/ausmat-guide/#mindmap)支持搜索、分支展开、拖动和缩放。
- [ATAR 估算](https://ngwddd.github.io/ausmat-guide/#advising)使用站点历史模型。正式排名请查阅 [TISC 计分规则](https://www.tisc.edu.au/static/guide/atar-about.tisc)。

可在 [国际升学资料库](https://ngwddd.github.io/ausmat-guide/#pathways)按地区、学历依据和 ATAR 门槛筛选。

[PHY Task 4B 复习示例](https://ngwddd.github.io/ausmat-guide/#resources/PHY?task=phy-4b&anchor=phy-4b)包含已知安排、实验数据分析和分步答案。校内笔试资料与 WACE 官方历年卷分开展示。

## 版本记录

| 版本 | 更新 |
| --- | --- |
| v2.6 | 新增考前路线与 PHY 4B 自编题，修复升学组合查询，明确 ATAR 填分，切换语言时保留导图状态。 |
| v2.5 | 优化导图拖动和缩放，恢复 9 条 EAL/D 日程。 |
| v2.4 | 简化 ATAR 估算与目标反推，扩充升学库，改善移动端显示。 |
| v2.3 | 新增国际升学与学制学习指南，补充物理实验考核时间。 |
| v2.2 | 单页路由与模块化重构，保留旧入口跳转。 |

历史快照保留各版本的主要功能，并统一采用清理后的知识导图与 ATAR 页面。个人备考内容、分组标识和旧升学自检已从公开快照移除。

## 本地运行与部署

在仓库根目录运行 `python -m http.server 8000`，然后访问 <http://localhost:8000/>。站点直接运行 HTML、CSS 和原生 JavaScript 模块，无需构建步骤。

`index.html` 是单页应用入口，`assets/` 包含页面及功能模块，`notes/` 和 `en/` 保留旧地址跳转。双语导图的树和翻译数据位于 `assets/mindmap-data.mjs` 和 `assets/mindmap-i18n.mjs`。

在仓库根目录运行 `python scripts/build-site.py`，将 Git 中已跟踪的站点文件打包到 `dist/`。推送到 `main` 后，[Pages 工作流](.github/workflows/pages.yml)会运行现有回归测试、生成 `dist/` 并发布它。

[旧版多页生成器](legacy-build/README.md)及其数据已从 `ausmat-build` 迁入本仓库。旧版脚本保留供参考，当前站点的导图和部署均使用本仓库已有的公开数据。

## 验证

运行 `node --test tests/study-regression.test.mjs`，检查日程与 EAL/D 权重、PHY 复习深链接、导图规模和 ATAR 估算基线。

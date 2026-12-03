# ausmat-build

这里保存旧版多页站点的生成器，移自 [`ngwddd/ausmat-build`](https://github.com/ngwddd/ausmat-build)。当前 v2.6 及以后的部署方式见[项目首页](../README.md)。以下步骤只适用于旧版站点副本。

站点仓库里放的是生成出来的 HTML 和它自己的静态资源（`assets/style.css` 等）；
这个仓库是**造它们的程序**。
两边的对应关系：

```
ausmat-build  ──运行──>  ausmat-guide/my-site  ──推送──>  GitHub Pages
 （本仓库）                （产物仓库）
```

## 它做什么

一条命令，从数据文件生成整套静态站：

```bash
python build-site.py
```

执行顺序：

| 步骤 | 脚本 | 产出 |
|---|---|---|
| 1 | `site-build.py` | 15 个 HTML：7 类页 × 中英两套 + `404.html` |
| 2 | `clean-mindmap.py` | 导图页 `notes/mindmap.html` + 外置英文词典 `notes/mindmap-i18n.js` |
| 3 | `advising-build/build.py` | 升学自检：中英两张页 + 2 个跳转桩，规则库 30 条（3 条默认停用）、课程库 54 条、引擎与样式 |
| 3b | `build-site.py` 自己 | 把 `advising-build/src/README.md` 拷成 `notes/advising/README.md` |
| 4 | `build-site.py` 自己 | 表格滚动容器、`sitemap.xml`、`robots.txt` |
| 5 | `build-site.py` 自己 | 自检 10 项 |

全站合计 **20 个 HTML**：17 个内容页（含导图与升学自检）、1 个 `404.html`、2 个跳转桩
（`guest.html` / `en-guest.html`，旧地址跳回首页）。

自检的 10 项：产物齐全（点名 23 项，含 3 个 JS 与 2 个 CSS）、导图节点数与个人信息残留、
节点说明条数（少于 400 条判失败）、字面 Markdown 星号、导航顺序（中英各一种）、KaTeX 残留、
表格滚动容器、`sitemap.xml` 与 `robots.txt`、导图英文词典外置、首页写的规则数与规则库实际条数一致。

任何一项不过，构建以非 0 退出，并打印是哪一项。

## 依赖

- **Python**：只用标准库，没有 `requirements.txt`。代码里 `tuple[int, int]` 这类内置泛型注解
  要求 **3.9+**。
- **Node.js**：构建会跑 `node --check` 校验生成的 JS，并用 `node -e` 数规则库条数——
  没有 `node` 这两处直接失败，不是可选项。
- 实际跑过的环境：Windows + Python 3.14.5 + Node v24.21.0。

子脚本使用启动 `build-site.py` 时的同一个 Python 解释器。

## 怎么跑

### 1. 拿到产物仓库

```bash
git clone --branch v2.1 https://github.com/ngwddd/ausmat-guide.git my-site
```

### 2. 指路径（二选一）

**方式 A**：产物就在 `./my-site`（上面那样 clone 到本仓库目录下）—— 什么都不用设。

**方式 B**：产物在别处 —— 设环境变量：

```powershell
$env:AUSMAT_SITE = "D:\somewhere\ausmat-guide"
```

### 3. 导图源文件（只在重建导图页时需要）

导图页来自一份导出 HTML。放 `./corpus/mindmap.html`，或者：

```powershell
$env:AUSMAT_MINDMAP = "D:\path\to\思维导图.html"
```

双语版还要 `my-site/_i18n/mindmap-i18n.json`：由 `mindmap-extract-i18n.py` 抽条、翻译后
由 `mindmap-merge-i18n.py` 合并。这份词典也不在本仓库里（`.gitignore` 排除了 `my-site/`
与 `corpus/`），缺它时导图只出中文，自检的「导图英文词典外置」一项不过。

没有导出 HTML 时，`clean-mindmap.py` 那一步会失败（`notes/mindmap.html` 已在第 1 步被清空，
所以自检还会报它缺失）；其余步骤照跑。

### 4. 跑

```bash
python build-site.py
```

## 目录

```
build-site.py            总调度 + 收尾（表格容器 / sitemap / robots）+ 自检
site-build.py            页面骨架与所有页面的渲染
site-data.py             全部内容数据（37 个考核项、权重、术语、真题信息）
clean-mindmap.py         导图页：清洗原始 HTML、套站点外壳、注入双语、外置英文词典
mindmap-*.py             导图 i18n 的提取 / 合并 / 拆分 / 注入（4 个脚本）
advising-build/          升学自检工具（独立子项目，说明见 advising-build/src/README.md）
_sp/                     构建数据（JSON）—— 不是草稿，删了页面内容会缺
.sitemap-state.json      上次生成的页面哈希，用来算 sitemap 的 lastmod
```

`_sp/` 里的 JSON 是**页面背后的内容**，例如：

| 文件 | 作用 |
|---|---|
| `findings-fixes.json` | 考官报告里「普遍失分点 + 怎么办」的结构化数据 |
| `notes-{SUBJ}.json` / `notes-en-{SUBJ}.json` | 五科要点（中 / 英） |
| `timeline-en.json` | 学期时间线的英文条目 |

## 内容边界

这个仓库只包含**自己整理的摘要与结构**，不含：

- 学校讲义、试卷原文
- 任何学生或教师的姓名
- 具体考试地点（每年会变）

页面上凡是引用官方文件的地方，都是转述 + 注明来源，不复制原文。

## 已知限制

- **不是通用建站框架**：数据结构、页面布局、文案都是为这一个站点写死的。
- **导图页依赖仓库外的两个输入**：导出 HTML 与英文词典 `my-site/_i18n/mindmap-i18n.json`。
  两者都在 `.gitignore` 里，克隆下来不会跟着来。
- **`.sitemap-state.json` 是构建状态**：删掉它会让所有页面的 `lastmod` 变成当天。
- **硬依赖 Node.js**：Python 侧没有第三方库，但 `node --check` 与规则计数绕不过去。
- **没有测试套件**：仓库里 0 个测试文件，也没有 CI；质量靠第 5 步的 10 项自检，
  以及 `advising-build/build.py` 结尾那道 `node --check` 语法门。
- **平台**：旧版生成流程只在 Windows 上运行过。

# 世界博物馆数据结构与表关系

## 目标

本站是静态 GitBook 风格网站，但数据按“表”来组织。生成器会把基础内容输出为四类静态数据文件，再由 `assets/site.js` 在浏览器中组装渲染。

## 静态数据文件

- `assets/data/ui.js`：全站 UI 文案、首页图、系统模块、附录链接。
- `assets/data/halls.js`：10 个展厅。
- `assets/data/units.js`：74 个内容单元，数量按十个分享稿里的正式单元恢复。
- `assets/data/clues.js`：51 条文明线索，也是关键物件表。

旧的单文件数据入口不再作为主数据来源；页面壳按顺序加载上述四个数据文件，再加载 `assets/site.js`。

## 表结构

### Hall

展厅表，一行代表一个展厅。

关键字段：

- `id`：两位编号，例如 `02`。
- `slug`：稳定英文标识，例如 `agriculture`。
- `file`：展厅页面文件名。
- `title/subtitle/intro/thesis/timeline/exitQuestion/exitText`：中英双语对象 `{ zh, en }`。
- `image/imageAlt`：展厅主图与双语替代文本。
- `unitIds`：该展厅包含的 Unit id 列表。
- `clueIds`：该展厅代表 Clue id 列表。
- `links`：该展厅外部资料链接。

### Unit

内容单元表，一行代表一个展厅中的一个单元。

关键字段：

- `id`：全站唯一编号，例如 `02-04`。
- `hall`：所属 Hall 的 `slug`。
- `index`：展厅内排序。
- `file`：单元页面文件名。
- `title/summary/body`：中英双语对象 `{ zh, en }`。
- `clueIds`：该单元关联的 Clue id 列表。
- `detail.zh/detail.en`：展厅脚本详情，包括 `opening`、`coreIdea`、`script`、`keyObjectLine`、`exitQuestion`。

### Clue

文明线索表，也就是关键物件表。一行代表一个可点击的线索实体。

关键字段：

- `id`：稳定英文 id，用于关系引用。
- `slug/file`：线索详情页路径 `clues/{slug}.html`。
- `number`：线索列表显示编号。
- `isKey`：是否作为关键物件使用。当前 51 条均为 `true`。
- `name/mechanism/source/status/license/note/imageAlt`：中英双语对象 `{ zh, en }`。
- `hall`：默认所属 Hall 的 `slug`。
- `image`：本地线索图片路径。

重要约定：

- 不建立单独的 `KeyClue` 表。
- `Key Object` 是 `Clue.isKey === true` 的显示状态。
- Unit 与 Clue 的关系通过 `Unit.clueIds` 表达。
- Hall 与 Clue 的关系通过 `Hall.clueIds` 表达。

## 表关系

```text
Hall 1 ── * Unit
Hall 1 ── * Clue
Unit * ── * Clue  via Unit.clueIds
```

运行时索引：

- `HALL_BY_SLUG`
- `UNIT_BY_ID`
- `CLUE_BY_ID`
- `CLUE_BY_SLUG`

这些索引只在浏览器内由 `assets/site.js` 创建，不需要额外构建系统。

## 页面关系

- `halls/{id}-{slug}.html`：通过 `body[data-page="hall"][data-hall]` 渲染 Hall。
- `units/{id}-{slug}/{index}.html`：通过 `body[data-page="unit"][data-hall][data-unit]` 渲染 Unit。
- `clues/{slug}.html`：通过 `body[data-page="clue"][data-clue]` 渲染 Clue。
- `nodes.html`：文明线索列表页，展示全部 Clue。

## 图片策略

每条 Clue 必须有 `image` 和 `imageAlt`。第一版使用本地生成的统一风格 SVG 线索图，后续可以替换为官方开放许可图片；替换时必须同步更新 `source`、`license` 和来源说明。

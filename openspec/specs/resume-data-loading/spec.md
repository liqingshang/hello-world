## Purpose

定义简历网站数据加载与错误处理的能力规范，确保简历数据在不同访问方式（HTTP/HTTPS 部署、本地 file:// 直接打开）下都能被可靠加载，并在异常时给出友好提示。

## ADDED Requirements

### Requirement: 简历数据必须能够被页面成功加载
页面加载后必须能够获取到 `data/resume.js` 中定义的简历数据，并在所有模块中渲染出来。

#### Scenario: 通过 HTTP/HTTPS 部署访问
- **WHEN** 访客通过 GitHub Pages 等 HTTP/HTTPS 地址访问简历页面
- **THEN** 页面成功加载 `data/resume.js`
- **THEN** 页面展示姓名、职位、技能、经历、项目和教育背景等完整内容

#### Scenario: 本地直接打开 HTML 文件
- **WHEN** 用户在本地通过 `file://` 协议直接打开 `index.html`
- **THEN** 页面不依赖 `fetch` 或网络请求也能加载 `data/resume.js`
- **THEN** 页面正常展示所有简历内容

### Requirement: 数据加载失败时必须展示友好提示
当数据文件缺失、损坏或加载异常时，页面必须向用户展示中文错误信息，而不是空白页面或仅依赖控制台输出。

#### Scenario: 数据文件缺失或格式错误
- **WHEN** `data/resume.js` 文件不存在、无法访问或 `window.RESUME_DATA` 格式不正确
- **THEN** 页面首屏展示中文错误提示，例如 "简历数据加载失败，请检查 data/resume.js 文件是否完整"
- **THEN** 浏览器控制台输出详细的错误信息，便于开发者定位问题

### Requirement: 数据与展示逻辑保持分离
简历的文本内容必须通过独立的数据文件管理，修改数据文件后页面内容应自动更新，无需修改 HTML 或 JS 核心逻辑。

#### Scenario: 更新简历内容
- **WHEN** 用户编辑 `data/resume.js` 中的个人信息、技能、经历或项目
- **THEN** 刷新页面后展示最新内容
- **THEN** 不需要修改 `js/main.js` 或 `index.html`

### Requirement: 数据格式保持向后兼容
`data/resume.js` 内部的数据结构必须与现有 `data/resume.json` 保持一致，确保现有字段（personal、contact、skills、experience、projects、education）都能被正常读取。

#### Scenario: 使用现有数据结构
- **WHEN** `data/resume.js` 中包含与当前 `data/resume.json` 相同结构的数据
- **THEN** `js/main.js` 能够正确解析并渲染所有模块
- **THEN** 不需要新增或重命名任何数据字段

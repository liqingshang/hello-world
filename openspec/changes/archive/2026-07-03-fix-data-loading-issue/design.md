## Context

当前 `index.html` 通过 `js/main.js` 使用 `fetch('data/resume.json')` 加载简历数据。该方式在通过 HTTP/HTTPS 访问时通常可用，但存在以下问题：

1. **本地文件协议（`file://`）下会触发 CORS 限制**，导致 `fetch` 直接失败。README 中明确说明用户可以"直接打开 `index.html`"，因此需要兼容这种使用方式。
2. **错误处理不足**：当前代码没有检查 `response.ok`，404 等 HTTP 错误会进入 `response.json()` 的解析异常，最终只给出英文控制台提示和页面提示，对中文用户不够友好。
3. **路径依赖当前页面 URL**：相对路径 `data/resume.json` 在绝大多数场景下正确，但如果页面被以非预期路径访问（如缺少尾斜杠的重定向），仍有解析风险。

## Goals / Non-Goals

**Goals:**
- 修复简历数据加载失败的问题，使页面在 HTTP/HTTPS 部署和本地 `file://` 直接打开时都能正确展示数据
- 提供清晰、友好的中文错误提示，帮助用户排查数据加载问题
- 保持数据与展示逻辑分离，内容更新无需修改 HTML/JS 核心逻辑
- 不引入构建工具或额外依赖

**Non-Goals:**
- 不修改简历的视觉样式、布局或交互动画
- 不改变 `data/resume.json` 中的数据结构（仅在文件外层增加 JS wrapper）
- 不引入后端服务、数据库或第三方数据托管

## Decisions

### 1. 将 `data/resume.json` 包装为 `data/resume.js`

**决策**：把 JSON 数据包装在 `window.RESUME_DATA = { ... };` 中，文件重命名为 `data/resume.js`。

**理由**：
- `<script src="data/resume.js">` 不受 `file://` 协议的 CORS 限制，本地直接打开也能加载
- HTTP/HTTPS 环境下同样正常工作
- 不需要构建步骤或额外依赖
- 数据内容仍然是标准 JSON 语法，只是外层多了一个变量赋值

**替代方案**：保留 `data/resume.json` 并尝试通过 `fetch` + `mode: 'no-cors'` 或 `XMLHttpRequest` 加载。这些方案在 `file://` 下依然会被浏览器安全策略阻止，因此不可行。

### 2. 在 `index.html` 中先加载数据脚本，再加载 `js/main.js`

**决策**：在 `index.html` 中将数据脚本作为普通 `<script>` 标签在 `js/main.js` 之前引入。

**理由**：
- 保证 `main.js` 执行时 `window.RESUME_DATA` 已可用
- 无需异步等待，简化渲染逻辑
- 与现有代码结构兼容

### 3. `js/main.js` 优先读取 `window.RESUME_DATA`，保留 `fetch` 作为降级方案

**决策**：`main.js` 先检查 `window.RESUME_DATA`，若不存在则回退到 `fetch('data/resume.json')`。

**理由**：
- 兼容脚本加载和动态 fetch 两种模式
- 若未来希望恢复纯 JSON + fetch 方式，可以平滑切换
- 在 `fetch` 回退路径中增加 `response.ok` 检查，改善错误信息

### 4. 错误提示使用中文并区分错误类型

**决策**：在数据缺失、格式异常或网络失败时，向页面展示中文错误信息，并在控制台输出详细错误。

**理由**：
- 目标用户为中文访客，中文提示更友好
- 保留控制台输出便于开发者调试

## Risks / Trade-offs

- **[Risk]** 文件格式从 `.json` 变为 `.js`，可能让习惯直接编辑 JSON 的用户感到困惑
  - **Mitigation**：在 README 中更新说明，强调文件内容仍是 JSON 语法，只是扩展名和 wrapper 变化；内容更新方式不变
- **[Risk]** 数据文件作为 JS 执行，若内容被注入恶意代码会导致 XSS
  - **Mitigation**：简历数据由用户自己维护，属于可信内容；同时保持数据文件独立，不引入第三方不可信数据
- **[Risk]** 外部通过 `fetch` 直接读取 `.json` 的访问方式不再存在
  - **Mitigation**：本网站为纯静态展示，无外部 API 消费者；若未来需要，可保留 `.json` 文件作为只读副本

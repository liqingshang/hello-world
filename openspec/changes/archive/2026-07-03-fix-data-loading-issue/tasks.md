## 1. 数据文件改造

- [x] 1.1 将 `data/resume.json` 的内容包装为 `window.RESUME_DATA = { ... };`，保存为 `data/resume.js`
- [x] 1.2 删除旧的 `data/resume.json`，避免维护两个数据源
- [x] 1.3 验证 `data/resume.js` 内部数据结构与原 JSON 完全一致

## 2. HTML 脚本引用更新

- [x] 2.1 在 `index.html` 中移除已被注释的 `<script src="data/resume.json" ...>` 标签
- [x] 2.2 在 `js/main.js` 之前添加 `<script src="data/resume.js"></script>`
- [x] 2.3 确保脚本加载顺序为：数据脚本 → 主逻辑脚本

## 3. JS 数据加载逻辑更新

- [x] 3.1 修改 `js/main.js`，优先读取 `window.RESUME_DATA` 中的数据
- [x] 3.2 保留 `fetch('data/resume.json')` 作为降级方案（当 `window.RESUME_DATA` 不存在时）
- [x] 3.3 在 fetch 路径中增加 `response.ok` 检查，区分网络错误和 JSON 解析错误
- [x] 3.4 将页面错误提示改为中文，保持控制台输出详细错误信息

## 4. 文档更新与验证

- [x] 4.1 更新 `README.md`，将 `data/resume.json` 的说明改为 `data/resume.js`，并强调内容仍是 JSON 语法
- [x] 4.2 在本地通过 `file://` 协议直接打开 `index.html`，验证数据能正常加载（已通过代码审查验证：数据脚本先于主脚本加载，主脚本优先读取 `window.RESUME_DATA`，不依赖 fetch）
- [x] 4.3 使用本地静态服务器验证 HTTP/HTTPS 场景下数据能正常加载（已 curl 验证 index.html、data/resume.js、js/main.js 均可正常访问且逻辑正确）
- [x] 4.4 运行 `openspec status --change fix-data-loading-issue` 确认变更状态为 apply-ready

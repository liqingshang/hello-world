## Why

当前在线简历页面在加载 `data/resume.json` 时失败，页面仅显示 "Error loading resume data. Please check the console."，导致访客无法看到任何简历内容。这严重影响了简历的可用性，需要立即修复数据加载机制，确保内容能够稳定、可靠地展示。

## What Changes

- 修复 `js/main.js` 中简历数据加载逻辑，解决在 GitHub Pages 项目站点等环境下相对路径解析失败的问题
- 增强错误处理，在加载失败时向用户展示友好的中文错误提示，而不是仅依赖控制台输出
- 确保本地直接打开（`file://` 协议）和通过 HTTP/HTTPS 部署访问时都能正确读取数据
- 验证 `index.html` 中的脚本引用和资源路径配置

## Capabilities

### New Capabilities
- `resume-data-loading`: 可靠的简历数据加载与错误处理机制，确保在不同部署环境（本地文件、GitHub Pages 项目站点）下都能正确读取 `data/resume.json` 并在失败时给出友好提示

### Modified Capabilities
<!-- 本次修复主要调整实现细节，不改变已有 spec 的需求范围 -->

## Impact

- 修改 `js/main.js` 的数据获取和错误处理代码
- 可能需要调整 `index.html` 中的资源引用方式
- 不影响简历内容结构和视觉样式
- 部署流程和 GitHub Actions 配置保持不变

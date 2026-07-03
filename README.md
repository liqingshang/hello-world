# 简历网站

这是一个精美的个人在线简历页面，专为 Java 后端开发者设计。使用纯 HTML/CSS/JS 构建，托管于 GitHub Pages，内容通过 JSON 配置管理。

## 在线预览

- **URL**: https://<your-username>.github.io/hello-world
  *(将 `<your-username>` 替换为你的 GitHub 用户名)*
- **部署状态**: 
  ![GitHub Pages status](https://img.shields.io/github/deploy-status/<your-username>/hello-world/main?label=GitHub%20Pages)

## 使用说明

### 修改简历内容

1. 编辑 `data/resume.js` 文件（内容仍是 JSON 语法，只是外层包在 `window.RESUME_DATA = { ... };` 中）
2. 修改相关字段（姓名、技能、经历等）
3. 提交到 `main` 分支，GitHub Pages 会自动更新

### 本地预览

直接打开 `index.html`（支持 `file://` 协议）或使用任何静态服务器（如 `python -m http.server`）

## 技术栈

- 原生 HTML/CSS/JS
- CSS Variables 实现主题系统
- IntersectionObserver 实现滚动动画
- Google Fonts 提供字体资源

## 许可证

本项目采用 [MIT 许可证](LICENSE)。

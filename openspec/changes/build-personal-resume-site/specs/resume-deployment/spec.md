## ADDED Requirements

### Requirement: GitHub Pages 部署
项目必须能够通过 GitHub Pages 托管并公开访问。访问地址格式为 `https://<username>.github.io/<repo>` 或自定义域名。

#### Scenario: 推送代码后自动部署
- **WHEN** 用户将代码推送到 main 分支
- **THEN** GitHub Pages 自动构建并发布最新版本
- **THEN** 访客可通过公开 URL 访问到最新简历

### Requirement: 自定义域名支持（可选）
项目应支持配置自定义域名，通过 CNAME 文件实现。配置后访客可通过自定义域名（如 `resume.example.com`）访问。

#### Scenario: 自定义域名访问
- **WHEN** 用户配置了 CNAME 文件并完成 DNS 设置
- **THEN** 访客通过自定义域名访问时展示与 GitHub Pages 相同的简历页面
- **THEN** HTTPS 自动启用

### Requirement: README 文档
项目根目录必须包含 README.md，内容包括：项目简介、在线访问链接、本地运行方式、如何修改简历内容、许可证信息。

#### Scenario: 查看项目文档
- **WHEN** 访客打开 GitHub 仓库首页
- **THEN** README 展示项目说明和在线访问链接
- **THEN** 包含本地开发和内容修改的操作指南

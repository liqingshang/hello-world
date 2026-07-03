## Context

本项目为 Java 后端开发者构建一个精美的在线简历页面，纯静态站点，托管于 GitHub Pages。当前仓库为空项目（仅有 README.md 和 git 初始化），无已有前端代码或构建工具链。

目标受众：HR/猎头（快速浏览关键信息）、技术面试官（看项目深度）、同行（看技术品味）。

## Goals / Non-Goals

**Goals:**
- 构建一个视觉精致的单页简历网站
- 体现程序员/技术感的设计风格
- 内容通过配置文件（JSON）管理，非硬编码
- 响应式适配移动端和桌面端
- 轻量快速加载（资源 < 500KB，首屏 < 3s）
- 通过 GitHub Pages 免费部署

**Non-Goals:**
- 不做后端/API 服务（纯静态）
- 不做多语言切换（首期仅中文）
- 不做用户系统、表单提交等动态功能
- 不使用复杂构建工具（避免 Node.js 全栈依赖）

## Decisions

### D1: 技术栈 — 纯 HTML + CSS + JS，零构建步骤

**决策：** 使用原生 HTML/CSS/JavaScript，不引入 React/Vue/Astro 等框架。

**理由：**
- 简历是内容展示型页面，无需 SPA/SSR
- 零构建步骤 = 部署极简，推送到 main 即可
- 资源体积最小化，符合 < 500KB 要求
- 作为后端开发者，展示"用合适的工具做合适的事"的工程思维

**替代方案：**
- Astro/Vite：增加构建复杂度，收益有限
- React/Vue：过度设计，维护成本高

### D2: 视觉风格 — 深色主题 + 代码/终端元素

**决策：** 采用深色背景为主色调，搭配语法高亮风格的配色，融入等宽字体和终端式装饰元素。

**理由：**
- 深色主题符合程序员审美
- 终端/代码元素是个人品牌差异化
- 语法高亮配色天然具有视觉层次感

**配色方案：**
- 背景：`#0d1117`（GitHub 深色模式背景）
- 主文字：`#c9d1d9`
- 主色：`#58a6ff`（GitHub 蓝）
- 强调色：`#3fb950`（绿色，用于熟练度/状态）
- 代码字体：`JetBrains Mono` 或 `Fira Code`（Google Fonts）

### D3: 内容配置 — JSON 数据文件

**决策：** 在 `data/resume.json` 中管理所有文本内容。

**结构示例：**
```json
{
  "personal": { "name": "...", "title": "...", "summary": "..." },
  "contact": { "github": "...", "email": "..." },
  "skills": [
    { "category": "编程语言", "items": [{ "name": "Java", "level": 5 }] }
  ],
  "experience": [...],
  "projects": [...],
  "education": [...]
}
```

页面通过 JS 读取 JSON 渲染，更新简历只需改 JSON。

### D4: 动画方案 — CSS 动画 + IntersectionObserver

**决策：** 使用纯 CSS `@keyframes` 和 `transition` 实现动画，通过 JavaScript `IntersectionObserver` 触发滚动进入效果。

**理由：** 无需引入 animate.css 等动画库，保持零依赖。

### D5: 图标方案 — inline SVG

**决策：** 使用内联 SVG 图标（GitHub、邮箱、博客等），不引入 Font Awesome 等图标库。

**理由：** 只需 5-8 个图标，内联 SVG 零额外请求，体积仅几百字节。

### D6: 字体方案 — Google Fonts CDN

**决策：** 通过 `<link>` 引入 Google Fonts 的 JetBrains Mono（等宽）和 Noto Sans SC（中文）。

**理由：** 中文需要 Noto Sans SC 保证可读性，JetBrains Mono 用于技术标签的代码感。CDN 缓存率高。

## File Structure

```
hello-world/
├── index.html              # 主页面（结构 + 语义化标签）
├── css/
│   └── style.css           # 全部样式
├── js/
│   └── main.js             # 内容渲染 + 交互逻辑
├── data/
│   └── resume.json         # 简历内容配置
├── assets/
│   └── images/             # 头像等静态资源
└── README.md               # 项目说明
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| 纯手写样式在极端浏览器（旧版 Safari/IE）可能不兼容 | 目标用户为现代浏览器用户，仅支持 Evergreen 浏览器 |
| Google Fonts 在国内访问可能慢 | 可替换为系统字体 fallback 栈；或使用国内 CDN |
| JSON 配置对非技术用户不友好 | 目标用户为开发者本人，JSON 已足够 |
| 深色主题对 HR 群体可能不够正式 | 可预留浅色主题切换能力（CSS 变量方案） |

## Open Questions

- 是否需要添加"下载 PDF 简历"按钮？（方便 HR 存档）
- 头像是否使用真实照片？还是插画/Avatar？
- 是否添加暗色/亮色主题切换？

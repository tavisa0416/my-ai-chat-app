# AI 聊天应用部署指南

## 项目概述

这是一个基于 HTML、CSS 和 JavaScript 的静态 AI 聊天应用，具有以下功能：
- 与 AI 进行智能对话
- 检索基础知识内容
- 响应式设计，适配移动设备

## 部署到 Vercel 的完整步骤

### 方法一：使用 Git 集成（推荐）

1. **创建 Git 仓库**
   - 在 GitHub、GitLab 或 Bitbucket 上创建一个新的仓库
   - 将本地项目推送到该仓库：
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git remote add origin https://github.com/your-username/your-repo-name.git
     git push -u origin main
     ```

2. **连接到 Vercel**
   - 访问 [Vercel 官网](https://vercel.com/) 并登录
   - 点击 "New Project"
   - 选择你刚刚创建的 Git 仓库
   - Vercel 会自动检测项目设置
   - 点击 "Deploy" 开始部署

3. **访问你的应用**
   - 部署完成后，Vercel 会提供一个 URL
   - 你的 AI 聊天应用就可以通过这个 URL 访问了

### 方法二：手动上传（适用于静态文件）

1. **准备文件**
   - 确保你有以下文件：
     - `index.html` (主页面)
     - `styles.css` (样式文件)
     - `script.js` (交互逻辑)
     - `vercel.json` (Vercel 配置文件)

2. **使用 Vercel 仪表板**
   - 登录到 Vercel 仪表板
   - 点击 "New Project"
   - 选择 "Import" -> "Other"
   - 选择 "Upload Files"
   - 上传所有项目文件
   - 点击 "Deploy"

### 方法三：使用 Vercel CLI（需要解决登录问题）

如果你能解决登录问题，可以使用以下命令：

```bash
# 全局安装 Vercel CLI
npm install -g vercel

# 登录到 Vercel
vercel login

# 部署项目
vercel --prod
```

## 项目配置说明

### Vercel 配置 (`vercel.json`)

```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

这个配置告诉 Vercel：
- 这是一个静态网站项目
- 使用 `index.html` 作为入口文件
- 所有路由都重定向到 `index.html`（适用于单页应用）

## 常见问题解决

### 1. API 密钥问题
- 项目中使用了 trustoken AI API
- 如果需要更换 API 密钥，请修改 `script.js` 中的 `API_KEY` 变量

### 2. 自定义域名
- 在 Vercel 仪表板中，进入项目设置
- 选择 "Domains"
- 添加你的自定义域名并按照指示配置 DNS

### 3. 环境变量
- 如果需要使用环境变量，在 Vercel 仪表板中：
  - 进入项目设置
  - 选择 "Environment Variables"
  - 添加所需的环境变量

## 本地开发

要在本地运行项目：

1. 使用本地服务器运行：
   ```bash
   npx serve
   ```

2. 或者直接在浏览器中打开 `index.html` 文件

## 更新部署

每次更新代码后：

1. 如果使用 Git 集成：
   ```bash
   git add .
   git commit -m "Update description"
   git push origin main
   ```
   Vercel 会自动检测更改并重新部署。

2. 如果手动上传：
   - 重复手动上传步骤
   - Vercel 会创建新的部署版本

## 支持

如有任何问题，请参考：
- [Vercel 官方文档](https://vercel.com/docs)
- 项目中的 `README.md` 文件
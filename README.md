# 医学AI智能助手

## 项目概述

这是一个专业的医学AI智能助手，具有以下功能：
- 专业医学知识问答
- 前沿文献整合
- 渐进式学习对话
- 基础知识检索

## 部署到Vercel

### 方法一：使用Vercel令牌部署（推荐）

由于CLI登录存在问题，推荐使用令牌方式进行部署：

1. 获取Vercel访问令牌：
   - 登录到Vercel仪表板 (https://vercel.com/dashboard)
   - 点击右上角的用户头像
   - 选择 "Settings"
   - 在左侧菜单中选择 "Tokens"
   - 点击 "Create Token"
   - 输入描述并复制生成的令牌

2. 使用令牌部署：
   ```bash
   cd C:/Users/HUAWEI/my-ai-chat-app
   npx vercel --prod --yes --token=YOUR_TOKEN_HERE
   ```

3. 或者使用npm脚本：
   ```bash
   # Windows CMD
   set VERCEL_TOKEN=YOUR_TOKEN_HERE
   npm run deploy-token
   
   # Windows PowerShell
   $env:VERCEL_TOKEN="YOUR_TOKEN_HERE"
   npm run deploy-token
   ```

### 方法二：Git集成部署

1. 将项目推送到GitHub/GitLab/Bitbucket：
   ```bash
   cd C:/Users/HUAWEI/my-ai-chat-app
   git add .
   git commit -m "Update AI chat app"
   git push origin main
   ```

2. 在Vercel仪表板中连接仓库并部署

### 方法三：使用MCP Playwright部署到Vercel

#### 启动MCP服务器

直接使用npx命令启动MCP Playwright服务器：

```bash
npx @playwright/mcp@latest --host localhost --port 3000
```

这将启动一个MCP Playwright服务器，您可以使用MCP客户端连接到该服务器进行部署操作。

#### 部署步骤

1. 启动MCP服务器:
   ```
   npx @playwright/mcp@latest --host localhost --port 3000
   ```

2. 使用MCP客户端连接到服务器 (localhost:3000)

3. 在MCP客户端中执行以下操作:
   - 导航到 https://vercel.com
   - 登录您的Vercel账户
   - 导航到 https://vercel.com/new
   - 选择部署方式并完成部署

### 传统的部署方式

如果您不想使用MCP，也可以使用传统的部署脚本:

```bash
npm run deploy
```

这个脚本会启动一个Playwright浏览器实例，自动导航到Vercel并开始部署流程。

### 手动部署

您也可以手动将项目部署到Vercel:

1. 登录Vercel控制台
2. 点击 "Add New..." -> "Project"
3. 选择 "Import" -> "Other" -> "Upload Files"
4. 上传项目文件

## 项目结构

- `index.html` - 主页面
- `script.js` - 主要的JavaScript逻辑
- `styles.css` - 样式文件
- `vercel.json` - Vercel配置文件
- `vercel-deploy.js` - 传统的Vercel部署脚本
- `deploy-with-mcp.js` - 使用MCP的部署脚本（示例）
- `start-mcp-server.js` - MCP服务器启动脚本（示例）

## 故障排除

### 如果部署后页面无法打开

1. 检查Vercel仪表板中的部署日志
2. 确保vercel.json配置正确
3. 检查是否有JavaScript错误 (在浏览器开发者工具中查看)

### 如果API无法工作

1. 检查API密钥是否正确设置
2. 确保API端点可访问
3. 查看浏览器控制台中的错误信息

### 详细部署说明

请查看以下文件获取更详细的部署说明：
- `VERCEL_DEPLOYMENT_GUIDE.md` - 完整部署指南
- `VERCEL_DEPLOYMENT_INSTRUCTIONS.md` - 具体操作步骤
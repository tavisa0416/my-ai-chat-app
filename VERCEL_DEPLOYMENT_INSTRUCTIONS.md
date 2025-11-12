# Vercel部署说明

## 方法一：使用Vercel CLI和令牌部署

### 1. 获取Vercel访问令牌
1. 登录到Vercel仪表板 (https://vercel.com/dashboard)
2. 点击右上角的用户头像
3. 选择 "Settings"
4. 在左侧菜单中选择 "Tokens"
5. 点击 "Create Token"
6. 输入描述 (例如: "AI Chat App Deployment")
7. 选择适当的权限范围
8. 复制生成的令牌

### 2. 使用令牌部署
将下面命令中的 `YOUR_TOKEN_HERE` 替换为您实际的令牌：

```bash
cd C:/Users/HUAWEI/my-ai-chat-app
npx vercel --prod --yes --token=YOUR_TOKEN_HERE
```

### 3. 使用npm脚本部署
将下面命令中的 `YOUR_TOKEN_HERE` 替换为您实际的令牌：

在Windows CMD中：
```cmd
set VERCEL_TOKEN=YOUR_TOKEN_HERE
npm run deploy-token
```

在Windows PowerShell中：
```powershell
$env:VERCEL_TOKEN="YOUR_TOKEN_HERE"
npm run deploy-token
```

## 方法二：通过Git推送自动部署

### 1. 将更改推送到GitHub/GitLab/Bitbucket
```bash
cd C:/Users/HUAWEI/my-ai-chat-app
git add .
git commit -m "Update AI chat app"
git push origin main
```

### 2. 在Vercel仪表板中连接仓库
1. 登录到Vercel仪表板
2. 选择您的项目或创建新项目
3. 选择您刚刚推送的Git仓库
4. Vercel会自动检测并部署

## 方法三：手动上传到Vercel

### 1. 在Vercel仪表板中创建新部署
1. 登录到Vercel仪表板
2. 点击 "Add New..." -> "Project"
3. 选择 "Import" -> "Other" -> "Upload Files"
4. 上传以下文件:
   - index.html
   - styles.css
   - script.js
   - vercel.json

## 常见问题解决

### 1. 如果部署后页面无法打开
- 检查Vercel仪表板中的部署日志
- 确保vercel.json配置正确
- 检查是否有JavaScript错误 (在浏览器开发者工具中查看)

### 2. 如果API无法工作
- 检查API密钥是否正确设置
- 确保API端点可访问
- 查看浏览器控制台中的错误信息

### 3. 如果样式不正确
- 检查CSS文件是否正确链接
- 确保文件路径正确
- 查看浏览器开发者工具中的网络面板，确认CSS文件已加载

## 项目结构说明

- `index.html` - 主页面文件
- `styles.css` - 样式文件
- `script.js` - JavaScript逻辑
- `vercel.json` - Vercel配置文件
- `package.json` - 项目配置文件

## 支持

如果遇到问题，请查看:
- Vercel官方文档: https://vercel.com/docs
- 项目README文件
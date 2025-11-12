# 部署到 Vercel 的说明

## 准备工作

1. 访问 [Vercel 官网](https://vercel.com/) 并创建一个账户（如果还没有的话）
2. 登录到 Vercel 仪表板
3. 获取访问令牌：
   - 点击右上角的用户头像
   - 选择 "Settings"
   - 在左侧菜单中选择 "Tokens"
   - 点击 "Create Token"
   - 输入描述并选择适当的权限范围
   - 复制生成的令牌

## 部署步骤

1. 在终端中设置环境变量（Windows 命令提示符）：
   ```
   set VERCEL_TOKEN=你的令牌
   ```

   或者在 PowerShell 中：
   ```
   $env:VERCEL_TOKEN="你的令牌"
   ```

2. 运行部署命令：
   ```
   npm run deploy-vercel
   ```

   或者直接使用 npx：
   ```
   npx vercel --prod --token=你的令牌 --yes
   ```

## 其他部署选项

如果你更愿意使用 Git 集成进行自动部署：

1. 将你的项目推送到 GitHub、GitLab 或 Bitbucket
2. 在 Vercel 仪表板中选择 "New Project"
3. 导入你的 Git 仓库
4. Vercel 会自动检测项目设置并部署

## 项目结构说明

- `index.html` - 主页面
- `styles.css` - 样式文件
- `script.js` - 交互逻辑
- `vercel.json` - Vercel 配置文件

## 注意事项

- 项目使用了 trustoken AI API，确保 API 密钥有效
- 部署后，网站将可以通过 Vercel 提供的 URL 访问
- 每次更新代码后，可以重复部署步骤来更新网站
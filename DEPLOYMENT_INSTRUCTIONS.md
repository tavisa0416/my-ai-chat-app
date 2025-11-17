# Vercel 部署说明

## 部署步骤

1. 确保已安装 Node.js 和 npm
2. 安装 Vercel CLI（如果尚未安装）：
   ```
   npm install -g vercel
   ```

3. 登录 Vercel：
   ```
   vercel login
   ```

4. 部署应用：
   ```
   # 使用简化部署脚本
   npm run deploy-simple
   
   # 或者直接使用 Vercel CLI
   vercel --prod
   ```

## 配置说明

- `vercel.json` 包含了部署配置
- 静态文件将被正确部署到 Vercel
- 应用将可通过 Vercel 提供的 URL 访问

## 注意事项

- 部署前确保所有代码更改已保存
- 部署后可能需要几分钟时间才能在全球 CDN 中生效
- 可以通过 Vercel 仪表板查看部署状态和日志

## 故障排除

如果部署失败，请检查：
1. 确保所有文件都已正确保存
2. 检查控制台输出的错误信息
3. 确保 Vercel CLI 已正确安装
4. 确保网络连接正常
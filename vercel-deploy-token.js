// vercel-deploy-token.js
const { exec } = require('child_process');

// 从环境变量获取Vercel令牌
const vercelToken = process.env.VERCEL_TOKEN;

if (!vercelToken) {
    console.error('错误: 未找到VERCEL_TOKEN环境变量');
    console.log('请在Vercel仪表板中创建一个令牌，并设置环境变量:');
    console.log('Windows CMD: set VERCEL_TOKEN=your_token_here');
    console.log('Windows PowerShell: $env:VERCEL_TOKEN="your_token_here"');
    process.exit(1);
}

// 执行部署命令
console.log('正在使用令牌部署到Vercel...');

exec(`npx vercel --token=${vercelToken} --prod --yes`, (error, stdout, stderr) => {
    if (error) {
        console.error(`部署错误: ${error}`);
        return;
    }
    
    if (stderr) {
        console.error(`stderr: ${stderr}`);
    }
    
    console.log(`部署输出: ${stdout}`);
    console.log('部署完成!');
});
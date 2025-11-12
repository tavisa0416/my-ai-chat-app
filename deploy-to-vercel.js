// deploy.js
const { exec } = require('child_process');

// 部署到 Vercel 的脚本
console.log('正在准备部署到 Vercel...');

// 执行部署命令
exec('npx vercel --prod --token=$VERCEL_TOKEN --yes', (error, stdout, stderr) => {
    if (error) {
        console.error(`部署错误: ${error}`);
        return;
    }
    
    if (stderr) {
        console.error(`stderr: ${stderr}`);
    }
    
    console.log(`stdout: ${stdout}`);
    console.log('部署完成!');
});
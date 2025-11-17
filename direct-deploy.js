const { exec } = require('child_process');
const path = require('path');

// 直接部署到Vercel的脚本
console.log('正在准备部署到 Vercel...');

// 设置项目目录
const projectDir = path.resolve(__dirname);
console.log(`项目目录: ${projectDir}`);

// 执行部署命令
const deployCommand = 'npx vercel --prod --yes';
console.log(`执行部署命令: ${deployCommand}`);

exec(deployCommand, { cwd: projectDir }, (error, stdout, stderr) => {
    if (error) {
        console.error(`部署错误: ${error}`);
        return;
    }
    
    if (stderr) {
        console.error(`stderr: ${stderr}`);
    }
    
    console.log(`stdout: ${stdout}`);
    console.log('部署完成!');
    
    // 提取部署URL
    const urlMatch = stdout.match(/https?:\/\/[^\s]+\.vercel\.app/g);
    if (urlMatch && urlMatch[0]) {
        console.log(`部署地址: ${urlMatch[0]}`);
    }
});
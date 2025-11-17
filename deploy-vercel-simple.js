const { exec } = require('child_process');
const path = require('path');

// 简化版Vercel部署脚本
console.log('正在准备部署到 Vercel...');

// 检查是否已安装Vercel CLI
exec('vercel --version', (error, stdout, stderr) => {
    if (error) {
        console.log('未检测到 Vercel CLI，正在安装...');
        installVercelCLI();
    } else {
        console.log('Vercel CLI 已安装');
        console.log('检查登录状态...');
        checkVercelLogin();
    }
});

// 安装Vercel CLI
function installVercelCLI() {
    exec('npm install -g vercel', (error, stdout, stderr) => {
        if (error) {
            console.error(`安装 Vercel CLI 失败: ${error}`);
            return;
        }
        
        console.log('Vercel CLI 安装成功');
        console.log('检查登录状态...');
        checkVercelLogin();
    });
}

// 检查Vercel登录状态
function checkVercelLogin() {
    exec('vercel whoami', (error, stdout, stderr) => {
        if (error || stderr) {
            console.log('未登录 Vercel，需要先登录');
            console.log('请运行以下命令登录:');
            console.log('vercel login');
            console.log('登录完成后，再次运行部署脚本');
            return;
        }
        
        console.log(`已登录 Vercel 账户: ${stdout.trim()}`);
        console.log('开始部署...');
        deployToVercel();
    });
}

// 部署到Vercel
function deployToVercel() {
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
}
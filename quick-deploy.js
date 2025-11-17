const { spawn } = require('child_process');

console.log('开始部署到 Vercel...');

// 先尝试登录
console.log('请在弹出的浏览器中完成 Vercel 登录...');
const loginProcess = spawn('npx', ['vercel', 'login'], { stdio: 'inherit' });

loginProcess.on('close', (code) => {
  if (code === 0) {
    console.log('登录成功，开始部署...');
    // 登录成功后执行部署
    const deployProcess = spawn('npx', ['vercel', 'deploy', '--prod', '--yes'], { 
      stdio: 'inherit',
      cwd: __dirname 
    });
    
    deployProcess.on('close', (deployCode) => {
      if (deployCode === 0) {
        console.log('部署完成!');
      } else {
        console.error('部署失败');
      }
    });
  } else {
    console.error('登录失败');
  }
});
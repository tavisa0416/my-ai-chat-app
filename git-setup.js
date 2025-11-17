const { spawn } = require('child_process');

// 创建 GitHub 仓库并推送代码的脚本
console.log('初始化 Git 仓库并推送到 GitHub...');

// 添加所有文件
const addProcess = spawn('git', ['add', '.'], { 
  stdio: 'inherit',
  cwd: __dirname 
});

addProcess.on('close', (code) => {
  if (code === 0) {
    console.log('文件添加成功');
    
    // 提交更改
    const commitProcess = spawn('git', ['commit', '-m', 'Initial commit with latest updates'], { 
      stdio: 'inherit',
      cwd: __dirname 
    });
    
    commitProcess.on('close', (commitCode) => {
      if (commitCode === 0) {
        console.log('提交成功');
        
        // 这里需要用户手动在 GitHub 上创建仓库，然后运行:
        // git remote add origin git@github.com:username/repository.git
        // git push -u origin master
        
        console.log('请在 GitHub 上创建一个新的仓库，然后运行以下命令:');
        console.log('git remote add origin git@github.com:yourusername/your-repo-name.git');
        console.log('git push -u origin master');
      } else {
        console.error('提交失败');
      }
    });
  } else {
    console.error('文件添加失败');
  }
});
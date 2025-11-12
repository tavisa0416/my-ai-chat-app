// start-mcp-server.js
const { spawn } = require('child_process');

console.log('正在启动MCP Playwright服务器...');

// 启动MCP Playwright服务器
const mcpServer = spawn('npx', ['@playwright/mcp@latest', '--host', 'localhost', '--port', '3000'], {
  stdio: 'inherit'
});

mcpServer.on('close', (code) => {
  console.log(`MCP服务器已关闭，退出码: ${code}`);
});

mcpServer.on('error', (error) => {
  console.error('启动MCP服务器时出错:', error);
});

console.log('MCP Playwright服务器正在运行在 http://localhost:3000');
console.log('请使用MCP客户端连接到此地址进行部署操作');
console.log('按 Ctrl+C 停止服务器');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const tcb = require('@cloudbase/node-sdk');

// 加载环境变量
dotenv.config();

// 创建Express应用
const app = express();
const PORT = process.env.PORT || 3002;

// 检查是否使用本地数据库
const USE_LOCAL_DB = process.env.USE_LOCAL_DB === 'true';

let db, cloud;

if (USE_LOCAL_DB) {
  // 使用本地数据库
  console.log('使用本地数据库存储数据');
  const { LocalUser, LocalResult } = require('./utils/localDB');
  app.locals.LocalUser = LocalUser;
  app.locals.LocalResult = LocalResult;
} else {
  // 初始化腾讯云开发SDK
  cloud = tcb.init({
    secretId: process.env.TENCENT_CLOUD_SECRET_ID,
    secretKey: process.env.TENCENT_CLOUD_SECRET_KEY,
    envId: process.env.TENCENT_CLOUD_ENV_ID
  });

  // 获取数据库实例
  db = cloud.database();
}

// 将云开发实例和数据库实例添加到应用locals中
app.locals.cloud = cloud;
app.locals.db = db;
app.locals.USE_LOCAL_DB = USE_LOCAL_DB;

// 中间件
app.use(helmet()); // 安全头部
app.use(cors()); // 跨域支持
app.use(morgan('combined')); // 日志记录
app.use(bodyParser.json({ limit: '10mb' })); // JSON解析
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' })); // URL编码解析

// 路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/results', require('./routes/results'));
app.use('/api/user', require('./routes/user'));

// 健康检查端点
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: '天平抽签助手后端服务运行正常',
    database: USE_LOCAL_DB ? 'local' : 'tencent-cloud'
  });
});

// 根境路径
app.get('/', (req, res) => {
  res.status(200).json({ 
    message: '欢迎使用天平抽签助手后端服务',
    version: '1.0.0',
    database: USE_LOCAL_DB ? 'local' : 'tencent-cloud'
  });
});

// 404处理
app.use((req, res) => {
  res.status(404).json({ error: '接口不存在' });
});

// 全局错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '服务器内部错误' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`天平抽签助手后端服务启动在端口 ${PORT}`);
  console.log(`数据库类型: ${USE_LOCAL_DB ? '本地数据库' : '腾讯云数据库'}`);
});

module.exports = app;
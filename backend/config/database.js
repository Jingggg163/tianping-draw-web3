const tcb = require('@cloudbase/node-sdk');

// 腾讯云开发数据库连接
const connectDB = async () => {
  try {
    // 初始化腾讯云开发SDK
    const app = tcb.init({
      secretId: process.env.TENCENT_CLOUD_SECRET_ID,
      secretKey: process.env.TENCENT_CLOUD_SECRET_KEY,
      envId: process.env.TENCENT_CLOUD_ENV_ID
    });
    
    // 获取数据库实例
    const db = app.database();
    
    console.log('腾讯云开发数据库连接成功');
    return db;
  } catch (error) {
    console.error('腾讯云开发数据库连接失败:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
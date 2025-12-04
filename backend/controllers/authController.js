const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 直接访问（开发用）
exports.directAccess = async (req, res) => {
  try {
    // 初始化数据库模型
    let user;
    if (req.app.locals.USE_LOCAL_DB) {
      const LocalUser = req.app.locals.LocalUser;
      user = new LocalUser();
    } else {
      user = new User(req.app.locals.db);
    }
    
    // 本地数据库模式 - 创建或查找开发用户
    console.log('本地模式：创建开发用户');
    
    // 创建或查找用户
    let existingUser = await user.findByOpenid('dev_user');
    if (!existingUser) {
      existingUser = await user.create({
        openid: 'dev_user',
        nickname: '开发者用户',
        avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
        gender: 0
      });
    }
    
    // 生成JWT token
    const token = jwt.sign(
      { 
        _id: existingUser._id, 
        openid: existingUser.openid,
        nickname: existingUser.nickname
      },
      process.env.JWT_SECRET || 'default-secret-key-for-dev',
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );
    
    return res.json({
      token,
      user: existingUser
    });
  } catch (error) {
    console.error('直接访问失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
};

// 微信登录
exports.wechatLogin = async (req, res) => {
  try {
    // 在简化模式下，直接创建开发用户
    console.log('简化模式：创建开发用户');
    
    // 初始化数据库模型
    let user;
    if (req.app.locals.USE_LOCAL_DB) {
      const LocalUser = req.app.locals.LocalUser;
      user = new LocalUser();
    } else {
      user = new User(req.app.locals.db);
    }
    
    // 创建或查找用户
    let existingUser = await user.findByOpenid('dev_user');
    if (!existingUser) {
      existingUser = await user.create({
        openid: 'dev_user',
        nickname: '开发者用户',
        avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
        gender: 0
      });
    }
    
    // 生成JWT token
    const token = jwt.sign(
      { 
        _id: existingUser._id, 
        openid: existingUser.openid,
        nickname: existingUser.nickname
      },
      process.env.JWT_SECRET || 'default-secret-key-for-dev',
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );
    
    return res.json({
      token,
      user: existingUser
    });
  } catch (error) {
    console.error('微信登录失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
};

// 验证token
exports.verifyToken = (req, res) => {
  res.json({ 
    valid: true, 
    user: req.user,
    database: req.app.locals.USE_LOCAL_DB ? 'local' : 'tencent-cloud'
  });
};
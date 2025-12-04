const jwt = require('jsonwebtoken');

module.exports = async (req, res, next) => {
  try {
    // 从请求头获取token
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    
    if (!token) {
      return res.status(401).json({ 
        success: false,
        error: '访问令牌缺失'
      });
    }
    
    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 获取数据库实例
    const db = req.app.locals.db;
    const usersCollection = db.collection('users');
    
    // 检查用户是否存在
    const userResult = await usersCollection
      .where({ _id: decoded.userId, isActive: true })
      .get();
    
    if (userResult.data.length === 0) {
      return res.status(401).json({ 
        success: false,
        error: '用户不存在或已被禁用'
      });
    }
    
    // 将用户信息添加到请求对象
    req.user = {
      userId: userResult.data[0]._id,
      openid: userResult.data[0].openid
    };
    
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        success: false,
        error: '无效的访问令牌'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        success: false,
        error: '访问令牌已过期'
      });
    }
    
    console.error('认证中间件错误:', error);
    res.status(500).json({ 
      success: false,
      error: '认证失败'
    });
  }
};
const crypto = require('crypto');
const tencentCloud = require('../utils/tencentCloud');
const Result = require('../models/Result');
const User = require('../models/User');

// 生成结果哈希值
const generateHash = (data) => {
  const str = JSON.stringify(data);
  return crypto.createHash('sha256').update(str).digest('hex');
};

// 创建结果
exports.createResult = async (req, res) => {
  try {
    // 初始化数据库模型
    let result, user;
    if (req.app.locals.USE_LOCAL_DB) {
      const LocalResult = req.app.locals.LocalResult;
      const LocalUser = req.app.locals.LocalUser;
      result = new LocalResult();
      user = new LocalUser();
    } else {
      result = new Result(req.app.locals.db);
      user = new User(req.app.locals.db);
    }
    
    // 查找或创建开发用户
    let userInfo = await user.findByOpenid('dev_user');
    if (!userInfo) {
      userInfo = await user.create({
        openid: 'dev_user',
        nickname: '开发者用户',
        avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
        gender: 0
      });
    }
    
    const resultData = req.body;
    
    const newResult = await result.create({
      ...resultData,
      userId
    });
    
    res.status(201).json(newResult);
  } catch (error) {
    console.error('创建结果失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
};

// 获取历史记录
exports.getHistory = async (req, res) => {
  try {
    // 初始化数据库模型
    let result, user;
    if (req.app.locals.USE_LOCAL_DB) {
      const LocalResult = req.app.locals.LocalResult;
      const LocalUser = req.app.locals.LocalUser;
      result = new LocalResult();
      user = new LocalUser();
    } else {
      result = new Result(req.app.locals.db);
      user = new User(req.app.locals.db);
    }
    
    // 查找或创建开发用户
    let userInfo = await user.findByOpenid('dev_user');
    if (!userInfo) {
      userInfo = await user.create({
        openid: 'dev_user',
        nickname: '开发者用户',
        avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
        gender: 0
      });
    }
    
    const { page = 1, limit = 10, functionType } = req.query;
    
    const history = await result.getHistoryByUserId(userId, parseInt(page), parseInt(limit), functionType);
    
    res.json(history);
  } catch (error) {
    console.error('获取历史记录失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
};

// 获取结果详情
exports.getResult = async (req, res) => {
  try {
    // 初始化数据库模型
    let result, user;
    if (req.app.locals.USE_LOCAL_DB) {
      const LocalResult = req.app.locals.LocalResult;
      const LocalUser = req.app.locals.LocalUser;
      result = new LocalResult();
      user = new LocalUser();
    } else {
      result = new Result(req.app.locals.db);
      user = new User(req.app.locals.db);
    }
    
    // 查找或创建开发用户
    let userInfo = await user.findByOpenid('dev_user');
    if (!userInfo) {
      userInfo = await user.create({
        openid: 'dev_user',
        nickname: '开发者用户',
        avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
        gender: 0
      });
    }
    
    const { id } = req.params;
    
    const resultData = await result.getById(id, userId);
    if (!resultData) {
      return res.status(404).json({ error: '结果不存在' });
    }
    
    res.json(resultData);
  } catch (error) {
    console.error('获取结果失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
};

// 删除结果
exports.deleteResult = async (req, res) => {
  try {
    // 初始化数据库模型
    let result, user;
    if (req.app.locals.USE_LOCAL_DB) {
      const LocalResult = req.app.locals.LocalResult;
      const LocalUser = req.app.locals.LocalUser;
      result = new LocalResult();
      user = new LocalUser();
    } else {
      result = new Result(req.app.locals.db);
      user = new User(req.app.locals.db);
    }
    
    // 查找或创建开发用户
    let userInfo = await user.findByOpenid('dev_user');
    if (!userInfo) {
      userInfo = await user.create({
        openid: 'dev_user',
        nickname: '开发者用户',
        avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
        gender: 0
      });
    }
    
    const { id } = req.params;
    
    const deleted = await result.deleteById(id, userId);
    if (!deleted) {
      return res.status(404).json({ error: '结果不存在或无权限删除' });
    }
    
    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除结果失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
};

// 验证结果
exports.verifyResult = async (req, res) => {
  try {
    const { id, hash } = req.body;
    
    if (!id || !hash) {
      return res.status(400).json({ 
        success: false,
        error: '缺少参数'
      });
    }
    
    // 调用腾讯云函数验证结果
    const cloudResult = await tencentCloud.invokeFunction('resultVerify', {
      action: 'verify',
      resultId: id,
      hash: hash
    });
    
    res.json({
      success: true,
      data: {
        isValid: cloudResult.isValid,
        resultHash: cloudResult.hash,
        createdAt: new Date()
      }
    });
  } catch (error) {
    console.error('验证结果失败:', error);
    res.status(500).json({ 
      success: false,
      error: '验证结果失败'
    });
  }
};
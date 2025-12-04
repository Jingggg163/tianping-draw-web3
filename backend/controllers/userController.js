const tencentCloud = require('../utils/tencentCloud');
const User = require('../models/User');
const Result = require('../models/Result');

// 获取用户信息
exports.getUserInfo = async (req, res) => {
  try {
    // 在开发模式下，创建一个默认用户
    // 初始化数据库模型
    let user, result;
    if (req.app.locals.USE_LOCAL_DB) {
      const LocalUser = req.app.locals.LocalUser;
      const LocalResult = req.app.locals.LocalResult;
      user = new LocalUser();
      result = new LocalResult();
    } else {
      user = new User(req.app.locals.db);
      result = new Result(req.app.locals.db);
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
    
    // 获取统计数据
    const totalUses = await result.countByUserId(userInfo._id);
    const todayUses = await result.countTodayByUserId(userInfo._id);
    const functionStats = await result.getFunctionStatsByUserId(userInfo._id);
    
    res.json({
      user: userInfo,
      stats: {
        totalUses,
        todayUses,
        functionStats
      }
    });
  } catch (error) {
    console.error('获取用户信息失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
};

// 更新用户信息
exports.updateUserInfo = async (req, res) => {
  try {
    // 初始化数据库模型
    let dbUser;
    if (req.app.locals.USE_LOCAL_DB) {
      const LocalUser = req.app.locals.LocalUser;
      dbUser = new LocalUser();
    } else {
      dbUser = new User(req.app.locals.db);
    }
    
    // 查找开发用户
    let userInfo = await dbUser.findByOpenid('dev_user');
    if (!userInfo) {
      userInfo = await dbUser.create({
        openid: 'dev_user',
        nickname: '开发者用户',
        avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
        gender: 0
      });
    }
    
    const updateData = req.body;
    
    // 移除不允许更新的字段
    delete updateData._id;
    delete updateData.openid;
    delete updateData.createdAt;
    
    const updatedUser = await dbUser.updateById(userInfo._id, updateData);
    res.json(updatedUser);
  } catch (error) {
    console.error('更新用户信息失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
};

// 获取用户统计信息
exports.getUserStats = async (req, res) => {
  try {
        // 获取数据库实例
    const db = req.app.locals.db;
    const resultsCollection = db.collection('draw_results');
    
    // 查找开发用户
    const user = new User(db);
    const userInfo = await user.findByOpenid('dev_user');
    const userId = userInfo._id;
    
    // 获取总使用次数
    const totalResult = await resultsCollection
      .where({ userId })
      .count();
    const totalUses = totalResult.total;
    
    // 获取今日使用次数
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayResult = await resultsCollection
      .where({
        userId,
        createdAt: db.command.gt(today)
      })
      .count();
    const todayUses = todayResult.total;
    
    // 获取各功能使用统计
    const functionStatsResult = await resultsCollection
      .aggregate()
      .match({ userId })
      .group({
        _id: '$functionType',
        count: db.command.aggregate.sum(1)
      })
      .sort({ count: -1 })
      .end();
    
    const functionStats = functionStatsResult.data;
    
    // 查找最常使用的功能
    let favoriteFunction = '暂无';
    if (functionStats.length > 0) {
      const functionMap = {
        'random-draw': '随机抽签',
        'smart-group': '智能分组',
        'fair-divide': '公平分工',
        'random-sort': '随机排序',
        'fun-decision': '趣味决策'
      };
      favoriteFunction = functionMap[functionStats[0]._id] || functionStats[0]._id;
    }
    
    res.json({
      success: true,
      data: {
        totalUses,
        todayUses,
        favoriteFunction,
        functionStats
      }
    });
  } catch (error) {
    console.error('获取用户统计信息失败:', error);
    res.status(500).json({ 
      success: false,
      error: '获取用户统计信息失败'
    });
  }
};
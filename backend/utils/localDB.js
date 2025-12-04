/**
 * 本地数据存储模块
 * 用于在开发环境中替代腾讯云数据库
 */

const fs = require('fs');
const path = require('path');

// 确保数据目录存在
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 数据文件路径
const usersFile = path.join(dataDir, 'users.json');
const resultsFile = path.join(dataDir, 'results.json');

// 初始化数据文件
const initializeFile = (filePath, initialData = []) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(initialData, null, 2));
  }
};

initializeFile(usersFile, []);
initializeFile(resultsFile, []);

// 读取数据
const readData = (filePath) => {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
};

// 写入数据
const writeData = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// 生成唯一ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// 本地用户模型
class LocalUser {
  constructor() {
    this.filePath = usersFile;
  }

  // 根据openid查找用户
  async findByOpenid(openid) {
    try {
      const users = readData(this.filePath);
      const user = users.find(u => u.openid === openid);
      return user || null;
    } catch (error) {
      throw new Error(`查找用户失败: ${error.message}`);
    }
  }

  // 创建新用户
  async create(userData) {
    try {
      const users = readData(this.filePath);
      const newUser = {
        _id: generateId(),
        ...userData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
        isActive: true
      };
      users.push(newUser);
      writeData(this.filePath, users);
      return newUser;
    } catch (error) {
      throw new Error(`创建用户失败: ${error.message}`);
    }
  }

  // 更新用户信息
  async updateById(id, updateData) {
    try {
      const users = readData(this.filePath);
      const userIndex = users.findIndex(u => u._id === id);
      if (userIndex === -1) {
        throw new Error('用户不存在');
      }
      
      users[userIndex] = {
        ...users[userIndex],
        ...updateData,
        updatedAt: new Date().toISOString()
      };
      
      writeData(this.filePath, users);
      return users[userIndex];
    } catch (error) {
      throw new Error(`更新用户失败: ${error.message}`);
    }
  }

  // 根据ID查找用户
  async findById(id) {
    try {
      const users = readData(this.filePath);
      const user = users.find(u => u._id === id);
      return user || null;
    } catch (error) {
      throw new Error(`查找用户失败: ${error.message}`);
    }
  }
}

// 本地结果模型
class LocalResult {
  constructor() {
    this.filePath = resultsFile;
  }

  // 创建新结果
  async create(resultData) {
    try {
      const results = readData(this.filePath);
      const newResult = {
        _id: generateId(),
        ...resultData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      results.push(newResult);
      writeData(this.filePath, results);
      return newResult;
    } catch (error) {
      throw new Error(`创建结果失败: ${error.message}`);
    }
  }

  // 根据用户ID获取历史记录
  async getHistoryByUserId(userId, page = 1, limit = 10, functionType = null) {
    try {
      const results = readData(this.filePath);
      let filteredResults = results.filter(r => r.userId === userId);
      
      if (functionType && functionType !== 'all') {
        filteredResults = filteredResults.filter(r => r.functionType === functionType);
      }
      
      // 按创建时间倒序排序
      filteredResults.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      // 分页
      const total = filteredResults.length;
      const startIndex = (page - 1) * limit;
      const paginatedResults = filteredResults.slice(startIndex, startIndex + limit);
      
      return {
        results: paginatedResults,
        pagination: {
          page,
          limit,
          total
        }
      };
    } catch (error) {
      throw new Error(`获取历史记录失败: ${error.message}`);
    }
  }

  // 根据ID获取结果
  async getById(id, userId) {
    try {
      const results = readData(this.filePath);
      const result = results.find(r => r._id === id && r.userId === userId);
      return result || null;
    } catch (error) {
      throw new Error(`获取结果失败: ${error.message}`);
    }
  }

  // 根据ID删除结果
  async deleteById(id, userId) {
    try {
      const results = readData(this.filePath);
      const initialLength = results.length;
      const filteredResults = results.filter(r => !(r._id === id && r.userId === userId));
      writeData(this.filePath, filteredResults);
      return initialLength > filteredResults.length;
    } catch (error) {
      throw new Error(`删除结果失败: ${error.message}`);
    }
  }

  // 根据用户ID统计使用次数
  async countByUserId(userId) {
    try {
      const results = readData(this.filePath);
      const count = results.filter(r => r.userId === userId).length;
      return count;
    } catch (error) {
      throw new Error(`统计使用次数失败: ${error.message}`);
    }
  }

  // 统计今日使用次数
  async countTodayByUserId(userId) {
    try {
      const results = readData(this.filePath);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const count = results.filter(r => {
        const createdAt = new Date(r.createdAt);
        return r.userId === userId && createdAt >= today;
      }).length;
      
      return count;
    } catch (error) {
      throw new Error(`统计今日使用次数失败: ${error.message}`);
    }
  }

  // 获取各功能使用统计
  async getFunctionStatsByUserId(userId) {
    try {
      const results = readData(this.filePath);
      const userResults = results.filter(r => r.userId === userId);
      
      // 统计各功能类型使用次数
      const stats = {};
      userResults.forEach(r => {
        if (stats[r.functionType]) {
          stats[r.functionType]++;
        } else {
          stats[r.functionType] = 1;
        }
      });
      
      // 转换为数组格式
      const statsArray = Object.keys(stats).map(key => ({
        _id: key,
        count: stats[key]
      }));
      
      // 按使用次数排序
      statsArray.sort((a, b) => b.count - a.count);
      
      return statsArray;
    } catch (error) {
      throw new Error(`获取功能统计失败: ${error.message}`);
    }
  }
}

module.exports = {
  LocalUser,
  LocalResult
};
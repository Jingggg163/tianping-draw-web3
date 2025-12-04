class Result {
  constructor(db) {
    this.collection = db ? db.collection('draw_results') : null;
    this.isLocalDB = !db; // 如果没有传入db，则认为是本地数据库模式
  }

  // 创建新结果
  async create(resultData) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const results = this.getAllResults();
      const newResult = {
        _id: this.generateId(),
        ...resultData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      results.push(newResult);
      this.saveResults(results);
      return newResult;
    } else {
      // 腾讯云数据库模式
      try {
        const result = await this.collection.add({
          ...resultData,
          createdAt: new Date(),
          updatedAt: new Date()
        });
        return { _id: result.id, ...resultData };
      } catch (error) {
        throw new Error(`创建结果失败: ${error.message}`);
      }
    }
  }

  // 根据用户ID获取历史记录
  async getHistoryByUserId(userId, page = 1, limit = 10, functionType = null) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const results = this.getAllResults();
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
    } else {
      // 腾讯云数据库模式
      try {
        let query = this.collection.where({ userId });
        
        if (functionType && functionType !== 'all') {
          query = query.where({ functionType });
        }
        
        const result = await query
          .orderBy('createdAt', 'desc')
          .skip((page - 1) * limit)
          .limit(limit)
          .get();
        
        const countResult = await query.count();
        
        return {
          results: result.data,
          pagination: {
            page,
            limit,
            total: countResult.total
          }
        };
      } catch (error) {
        throw new Error(`获取历史记录失败: ${error.message}`);
      }
    }
  }

  // 根据ID获取结果
  async getById(id, userId) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const results = this.getAllResults();
      const result = results.find(r => r._id === id && r.userId === userId);
      return result || null;
    } else {
      // 腾讯云数据库模式
      try {
        const result = await this.collection
          .where({ _id: id, userId })
          .get();
        return result.data.length > 0 ? result.data[0] : null;
      } catch (error) {
        throw new Error(`获取结果失败: ${error.message}`);
      }
    }
  }

  // 根据ID删除结果
  async deleteById(id, userId) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const results = this.getAllResults();
      const initialLength = results.length;
      const filteredResults = results.filter(r => !(r._id === id && r.userId === userId));
      this.saveResults(filteredResults);
      return initialLength > filteredResults.length;
    } else {
      // 腾讯云数据库模式
      try {
        const result = await this.collection
          .where({ _id: id, userId })
          .remove();
        return result.deleted > 0;
      } catch (error) {
        throw new Error(`删除结果失败: ${error.message}`);
      }
    }
  }

  // 根据用户ID统计使用次数
  async countByUserId(userId) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const results = this.getAllResults();
      const count = results.filter(r => r.userId === userId).length;
      return count;
    } else {
      // 腾讯云数据库模式
      try {
        const result = await this.collection
          .where({ userId })
          .count();
        return result.total;
      } catch (error) {
        throw new Error(`统计使用次数失败: ${error.message}`);
      }
    }
  }

  // 统计今日使用次数
  async countTodayByUserId(userId) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const results = this.getAllResults();
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const count = results.filter(r => {
        const createdAt = new Date(r.createdAt);
        return r.userId === userId && createdAt >= today;
      }).length;
      
      return count;
    } else {
      // 腾讯云数据库模式
      try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const result = await this.collection
          .where({
            userId,
            createdAt: tcb.database().gt(today)
          })
          .count();
        return result.total;
      } catch (error) {
        throw new Error(`统计今日使用次数失败: ${error.message}`);
      }
    }
  }

  // 获取各功能使用统计
  async getFunctionStatsByUserId(userId) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const results = this.getAllResults();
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
    } else {
      // 腾讯云数据库模式
      try {
        // 注意：腾讯云开发数据库的聚合操作语法
        const result = await this.collection
          .aggregate()
          .match({ userId })
          .group({
            _id: '$functionType',
            count: $.sum(1)
          })
          .sort({ count: -1 })
          .end();
        
        return result.data;
      } catch (error) {
        throw new Error(`获取功能统计失败: ${error.message}`);
      }
    }
  }

  // 本地数据库辅助方法
  getAllResults() {
    const fs = require('fs');
    const path = require('path');
    const resultsFile = path.join(__dirname, '..', 'data', 'results.json');
    
    if (!fs.existsSync(resultsFile)) {
      return [];
    }
    
    const data = fs.readFileSync(resultsFile, 'utf8');
    return JSON.parse(data);
  }

  saveResults(results) {
    const fs = require('fs');
    const path = require('path');
    const dataDir = path.join(__dirname, '..', 'data');
    const resultsFile = path.join(dataDir, 'results.json');
    
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

module.exports = Result;
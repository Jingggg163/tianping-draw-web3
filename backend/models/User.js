class User {
  constructor(db) {
    this.collection = db ? db.collection('users') : null;
    this.isLocalDB = !db; // 如果没有传入db，则认为是本地数据库模式
  }

  // 根据openid查找用户
  async findByOpenid(openid) {
    if (this.isLocalDB) {
      // 本地数据库模式下，使用本地方法
      const users = this.getAllUsers();
      const user = users.find(u => u.openid === openid);
      return user || null;
    } else {
      // 腾讯云数据库模式
      try {
        const result = await this.collection.where({ openid }).get();
        return result.data.length > 0 ? result.data[0] : null;
      } catch (error) {
        throw new Error(`查找用户失败: ${error.message}`);
      }
    }
  }

  // 创建新用户
  async create(userData) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const users = this.getAllUsers();
      const newUser = {
        _id: this.generateId(),
        ...userData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
        isActive: true
      };
      users.push(newUser);
      this.saveUsers(users);
      return newUser;
    } else {
      // 腾讯云数据库模式
      try {
        const result = await this.collection.add({
          ...userData,
          createdAt: new Date(),
          updatedAt: new Date(),
          lastLoginAt: new Date(),
          isActive: true
        });
        return { _id: result.id, ...userData };
      } catch (error) {
        throw new Error(`创建用户失败: ${error.message}`);
      }
    }
  }

  // 更新用户信息
  async updateById(id, updateData) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const users = this.getAllUsers();
      const userIndex = users.findIndex(u => u._id === id);
      if (userIndex === -1) {
        throw new Error('用户不存在');
      }
      
      users[userIndex] = {
        ...users[userIndex],
        ...updateData,
        updatedAt: new Date().toISOString()
      };
      
      this.saveUsers(users);
      return users[userIndex];
    } else {
      // 腾讯云数据库模式
      try {
        await this.collection.doc(id).update({
          ...updateData,
          updatedAt: new Date()
        });
        const result = await this.collection.doc(id).get();
        return result.data[0];
      } catch (error) {
        throw new Error(`更新用户失败: ${error.message}`);
      }
    }
  }

  // 根据ID查找用户
  async findById(id) {
    if (this.isLocalDB) {
      // 本地数据库模式
      const users = this.getAllUsers();
      const user = users.find(u => u._id === id);
      return user || null;
    } else {
      // 腾讯云数据库模式
      try {
        const result = await this.collection.doc(id).get();
        return result.data.length > 0 ? result.data[0] : null;
      } catch (error) {
        throw new Error(`查找用户失败: ${error.message}`);
      }
    }
  }

  // 本地数据库辅助方法
  getAllUsers() {
    const fs = require('fs');
    const path = require('path');
    const usersFile = path.join(__dirname, '..', 'data', 'users.json');
    
    if (!fs.existsSync(usersFile)) {
      return [];
    }
    
    const data = fs.readFileSync(usersFile, 'utf8');
    return JSON.parse(data);
  }

  saveUsers(users) {
    const fs = require('fs');
    const path = require('path');
    const dataDir = path.join(__dirname, '..', 'data');
    const usersFile = path.join(dataDir, 'users.json');
    
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

module.exports = User;
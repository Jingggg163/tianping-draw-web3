/**
 * 本地存储服务
 */

// Token相关操作
export const tokenService = {
  // 保存token
  saveToken: (token) => {
    localStorage.setItem('token', token);
  },
  
  // 获取token
  getToken: () => {
    return localStorage.getItem('token');
  },
  
  // 删除token
  removeToken: () => {
    localStorage.removeItem('token');
  },
  
  // 检查是否有有效的token
  hasToken: () => {
    return !!localStorage.getItem('token');
  }
};

// 用户信息相关操作
export const userService = {
  // 保存用户信息
  saveUserInfo: (userInfo) => {
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
  },
  
  // 获取用户信息
  getUserInfo: () => {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  },
  
  // 删除用户信息
  removeUserInfo: () => {
    localStorage.removeItem('userInfo');
  },
  
  // 更新用户信息
  updateUserInfo: (data) => {
    const userInfo = userService.getUserInfo();
    if (userInfo) {
      const updatedInfo = { ...userInfo, ...data };
      userService.saveUserInfo(updatedInfo);
      return updatedInfo;
    }
    return null;
  }
};

// 历史记录相关操作
export const historyService = {
  // 获取本地历史记录
  getLocalHistory: () => {
    const history = localStorage.getItem('localHistory');
    return history ? JSON.parse(history) : [];
  },
  
  // 添加到本地历史记录
  addToLocalHistory: (record) => {
    const history = historyService.getLocalHistory();
    history.unshift({
      ...record,
      timestamp: new Date().toISOString()
    });
    
    // 只保留最近100条记录
    if (history.length > 100) {
      history.splice(100);
    }
    
    localStorage.setItem('localHistory', JSON.stringify(history));
  },
  
  // 清空本地历史记录
  clearLocalHistory: () => {
    localStorage.removeItem('localHistory');
  }
};

// 设置相关操作
export const settingsService = {
  // 保存设置
  saveSettings: (settings) => {
    localStorage.setItem('settings', JSON.stringify(settings));
  },
  
  // 获取设置
  getSettings: () => {
    const settings = localStorage.getItem('settings');
    return settings ? JSON.parse(settings) : {};
  },
  
  // 更新设置
  updateSettings: (data) => {
    const settings = settingsService.getSettings();
    const updatedSettings = { ...settings, ...data };
    settingsService.saveSettings(updatedSettings);
    return updatedSettings;
  }
};
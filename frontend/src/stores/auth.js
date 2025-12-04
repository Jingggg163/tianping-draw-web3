import { defineStore } from 'pinia';
import { tokenService, userService } from '../services/storage';
import { authAPI, userAPI } from '../services/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: tokenService.getToken(),
    userInfo: userService.getUserInfo(),
    isLoggedIn: !!tokenService.getToken()
  }),
  
  getters: {
    isAuthenticated: (state) => state.isLoggedIn,
    user: (state) => state.userInfo
  },
  
  actions: {
    // 设置认证信息
    setAuth(token, userInfo) {
      this.token = token;
      this.userInfo = userInfo;
      this.isLoggedIn = true;
      
      // 保存到本地存储
      tokenService.saveToken(token);
      userService.saveUserInfo(userInfo);
    },
    
    // 清除认证信息
    clearAuth() {
      this.token = null;
      this.userInfo = null;
      this.isLoggedIn = false;
      
      // 清除本地存储
      tokenService.removeToken();
      userService.removeUserInfo();
    },
    
    // 微信登录
    async wechatLogin() {
      try {
        // 在开发模式下，直接设置用户信息
        const userInfo = {
          _id: 'dev-user-id',
          openid: 'dev_user',
          nickname: '开发者用户',
          avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
          gender: 0
        };
        
        this.setAuth('dev-token', userInfo);
        return { success: true, data: { token: 'dev-token', user: userInfo } };
      } catch (error) {
        return { success: false, error: error.message };
      }
    },
    
    // 刷新token
    async refreshToken() {
      try {
        if (!this.token) {
          throw new Error('没有可用的token');
        }
        
        // 开发模式下直接返回成功
        return { success: true };
      } catch (error) {
        this.clearAuth();
        return { success: false, error: error.message };
      }
    },
    
    // 获取用户信息
    async fetchUserInfo() {
      try {
        // 开发模式下返回默认用户信息
        const userInfo = {
          user: {
            _id: 'dev-user-id',
            openid: 'dev_user',
            nickname: '开发者用户',
            avatar: 'https://via.placeholder.com/100x100.png?text=Dev',
            gender: 0
          },
          stats: {
            totalUses: 0,
            todayUses: 0,
            functionStats: []
          }
        };
        
        this.userInfo = userInfo;
        userService.saveUserInfo(userInfo);
        return { success: true, data: userInfo };
      } catch (error) {
        return { success: false, error: error.message };
      }
    },
    
    // 退出登录
    logout() {
      this.clearAuth();
    }
  }
});
import { createPinia, setActivePinia } from 'pinia';
import { useAuthStore } from '../src/stores/auth';

// 模拟API服务
jest.mock('../src/services/api', () => ({
  authAPI: {
    webWechatLogin: jest.fn(),
    refreshToken: jest.fn()
  },
  userAPI: {
    getProfile: jest.fn()
  }
}));

// 模拟存储服务
jest.mock('../src/services/storage', () => ({
  tokenService: {
    getToken: jest.fn(),
    saveToken: jest.fn(),
    removeToken: jest.fn()
  },
  userService: {
    getUserInfo: jest.fn(),
    saveUserInfo: jest.fn(),
    removeUserInfo: jest.fn()
  }
}));

describe('认证存储测试', () => {
  let authStore;

  beforeEach(() => {
    // 创建Pinia实例
    setActivePinia(createPinia());
    authStore = useAuthStore();
  });

  describe('setAuth', () => {
    test('应该正确设置认证信息', () => {
      const token = 'test_token';
      const userInfo = { id: 'test_user_id', nickname: 'Test User' };
      
      authStore.setAuth(token, userInfo);
      
      expect(authStore.token).toBe(token);
      expect(authStore.userInfo).toEqual(userInfo);
      expect(authStore.isLoggedIn).toBe(true);
    });
  });

  describe('clearAuth', () => {
    test('应该清除认证信息', () => {
      authStore.token = 'test_token';
      authStore.userInfo = { id: 'test_user_id' nickname: 'Test User' };
      authStore.isLoggedIn = true;
      
      authStore.clearAuth();
      
      expect(authStore.token).toBeNull();
      expect(authStore.userInfo).toBeNull();
      expect(authStore.isLoggedIn).toBe(false);
    });
  });

  describe('wechatLogin', () => {
    test('应该处理微信登录成功', async () => {
      const { authAPI } = require('../src/services/api');
      authAPI.webWechatLogin.mockResolvedValue({
        success: true,
        data: {
          token: 'test_token',
          user: { id: 'test_user_id', nickname: 'Test User' }
        }
      });

      const result = await authStore.wechatLogin('test_code');
      
      expect(result.success).toBe(true);
      expect(authStore.token).toBe('test_token');
      expect(authStore.userInfo).toEqual({ id: 'test_user_id', nickname: 'Test User' });
    });

    test('应该处理微信登录失败', async () => {
      const { authAPI } = require('../src/services/api');
      authAPI.webWechatLogin.mockResolvedValue({
        success: false,
        error: '登录失败'
      });

      const result = await authStore.wechatLogin('test_code');
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('登录失败');
    });
  });

  describe('refreshToken', () => {
    test('没有token时应该返回错误', async () => {
      authStore.token = null;
      
      const result = await authStore.refreshToken();
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('没有可用的token');
    });

    test('应该成功刷新token', async () => {
      authStore.token = 'old_token';
      
      const { authAPI } = require('../src/services/api');
      authAPI.refreshToken.mockResolvedValue({
        success: true,
        data: { token: 'new_token' }
      });

      const result = await authStore.refreshToken();
      
      expect(result.success).toBe(true);
      expect(authStore.token).toBe('new_token');
    });
  });
});
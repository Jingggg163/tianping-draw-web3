import axios from 'axios';

// 创建axios实例
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3002/api',
  timeout: 10000
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 从localStorage获取token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // 简化模式下，忽略认证错误
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// 认证相关API
export const authAPI = {
  // 获取微信登录URL
  getWechatLoginUrl: () => {
    return api.get('/auth/wechat');
  },
  
  // Web端微信登录
  webWechatLogin: (code) => {
    return api.post('/auth/wechat/web-login', { code });
  },
  
  // 刷新token
  refreshToken: (token) => {
    return api.post('/auth/refresh', { token });
  }
};

// 用户相关API
export const userAPI = {
  // 获取用户信息
  getProfile: () => {
    return api.get('/user/profile');
  },
  
  // 更新用户信息
  updateProfile: (data) => {
    return api.put('/user/profile', data);
  },
  
  // 获取用户统计信息
  getUserStats: () => {
    return api.get('/user/stats');
  }
};

// 结果相关API
export const resultsAPI = {
  // 创建结果
  createResult: (data) => {
    return api.post('/results', data);
  },
  
  // 获取历史记录
  getHistory: (params) => {
    return api.get('/results/history', { params });
  },
  
  // 获取单个结果
  getResult: (id) => {
    return api.get(`/results/${id}`);
  },
  
  // 删除结果
  deleteResult: (id) => {
    return api.delete(`/results/${id}`);
  },
  
  // 验证结果
  verifyResult: (data) => {
    return api.post('/results/verify', data);
  }
};

export default api;
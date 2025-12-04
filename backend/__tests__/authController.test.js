const request = require('supertest');
const express = require('express');
const jwt = require('jsonwebtoken');
const authController = require('../controllers/authController');

// 创建测试用的Express应用
const app = express();
app.use(express.json());

// 模拟路由
app.get('/auth/wechat', authController.getWechatLoginUrl);
app.post('/auth/wechat/web-login', authController.webWechatLogin);
app.post('/auth/refresh', authController.refreshToken);

// 模拟环境变量
process.env.WECHAT_WEB_APP_ID = 'test_app_id';
process.env.WECHAT_WEB_APP_SECRET = 'test_app_secret';
process.env.JWT_SECRET = 'test_jwt_secret';
process.env.JWT_EXPIRES_IN = '7d';

// 模拟腾讯云服务
jest.mock('../utils/tencentCloud', () => ({
  invokeFunction: jest.fn()
}));

// 模拟用户模型
jest.mock('../models/User', () => {
  return jest.fn().mockImplementation(() => {
    return {
      save: jest.fn().mockResolvedValue(true),
      _id: 'test_user_id'
    };
  });
});

describe('认证控制器测试', () => {
  describe('getWechatLoginUrl', () => {
    test('应该返回微信登录URL', async () => {
      const response = await request(app)
        .get('/auth/wechat')
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('authorizeUrl');
      expect(response.body.data).toHaveProperty('state');
    });
  });

  describe('webWechatLogin', () => {
    test('缺少授权码时应该返回错误', async () => {
      const response = await request(app)
        .post('/auth/wechat/web-login')
        .send({})
        .expect(400);
      
      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('缺少授权码');
    });

    test('应该成功处理微信登录', async () => {
      const tencentCloud = require('../utils/tencentCloud');
      tencentCloud.invokeFunction.mockResolvedValue({
        success: true,
        user: {
          openid: 'test_openid',
          nickname: 'Test User',
          avatar: 'test_avatar_url',
          gender: 1,
          city: 'Test City',
          province: 'Test Province',
          country: 'Test Country'
        }
      });

      const response = await request(app)
        .post('/auth/wechat/web-login')
        .send({ code: 'test_code' })
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data).toHaveProperty('user');
    });
  });

  describe('refreshToken', () => {
    test('缺少token时应该返回错误', async () => {
      const response = await request(app)
        .post('/auth/refresh')
        .send({})
        .expect(400);
      
      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('缺少token');
    });

    test('应该成功刷新token', async () => {
      const token = jwt.sign({ userId: 'test_user_id' }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
      });

      const response = await request(app)
        .post('/auth/refresh')
        .send({ token })
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
    });
  });
});
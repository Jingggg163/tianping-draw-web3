const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// 微信登录相关路由
// router.get('/wechat', authController.getWechatLoginUrl);
// router.get('/wechat/callback', authController.wechatCallback);
// router.post('/wechat/web-login', authController.wechatLogin);

// JWT刷新
// router.post('/refresh', authController.refreshToken);

// 验证token
// router.get('/verify', authController.verifyToken);

// 开发用的直接访问路由
router.get('/direct-access', authController.directAccess);

module.exports = router;
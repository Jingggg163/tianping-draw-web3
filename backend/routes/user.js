const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
// const authMiddleware = require('../middleware/auth');

// 所有用户相关路由都需要认证
// router.use(authMiddleware);

// 用户信息路由
router.get('/profile', userController.getUserInfo);
router.put('/profile', userController.updateUserInfo);
// router.get('/stats', userController.getUserStats);

module.exports = router;
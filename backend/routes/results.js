const express = require('express');
const router = express.Router();
const resultsController = require('../controllers/resultsController');
// const authMiddleware = require('../middleware/auth');

// 所有结果相关路由都需要认证
// router.use(authMiddleware);

// 结果操作路由
router.post('/', resultsController.createResult);
router.get('/history', resultsController.getHistory);
router.get('/:id', resultsController.getResult);
router.delete('/:id', resultsController.deleteResult);

// 结果验证路由
router.post('/verify', resultsController.verifyResult);

module.exports = router;
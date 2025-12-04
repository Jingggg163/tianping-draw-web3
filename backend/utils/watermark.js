/**
 * 水印工具类
 */

/**
 * 生成动态水印文本
 * @param {String} userId - 用户ID
 * @param {String} timestamp - 时间戳
 * @returns {String} 水印文本
 */
exports.generateWatermarkText = (userId, timestamp) => {
  // 提取用户ID的部分字符和时间戳生成水印
  const userPart = userId.substring(0, 6);
  const timePart = new Date(timestamp).getTime().toString().substring(5, 10);
  return `${userPart}-${timePart}`;
};

/**
 * 生成水印样式
 * @param {String} text - 水印文本
 * @returns {Object} 水印样式对象
 */
exports.generateWatermarkStyle = (text) => {
  return {
    'background-image': `linear-gradient(rgba(102, 126, 234, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(102, 126, 234, 0.1) 1px, transparent 1px)`,
    'background-size': '20px 20px'
  };
};

/**
 * 生成防伪码
 * @param {String} data - 数据
 * @returns {String} 防伪码
 */
exports.generateAntiCounterfeitCode = (data) => {
  // 简化的防伪码生成逻辑
  const timestamp = Date.now().toString();
  const randomPart = Math.random().toString(36).substring(2, 8);
  return `${timestamp.substring(5, 10)}${randomPart}`;
};
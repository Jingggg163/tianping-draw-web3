const crypto = require('crypto');

/**
 * 安全工具类
 */

/**
 * 生成设备指纹
 * @param {Object} req - 请求对象
 * @returns {String} 设备指纹
 */
exports.generateDeviceFingerprint = (req) => {
  const userAgent = req.headers['user-agent'] || '';
  const ip = req.ip || req.connection.remoteAddress || '';
  const acceptLanguage = req.headers['accept-language'] || '';
  const acceptEncoding = req.headers['accept-encoding'] || '';
  
  const fingerprintStr = `${userAgent}${ip}${acceptLanguage}${acceptEncoding}`;
  return crypto.createHash('md5').update(fingerprintStr).digest('hex');
};

/**
 * 生成哈希值
 * @param {Object} data - 需要哈希的数据
 * @returns {String} 哈希值
 */
exports.generateHash = (data) => {
  const str = JSON.stringify(data);
  return crypto.createHash('sha256').update(str).digest('hex');
};

/**
 * 验证哈希值
 * @param {Object} data - 需要验证的数据
 * @param {String} hash - 哈希值
 * @returns {Boolean} 验证结果
 */
exports.verifyHash = (data, hash) => {
  const calculatedHash = this.generateHash(data);
  return calculatedHash === hash;
};

/**
 * 生成随机字符串
 * @param {Number} length - 字符串长度
 * @returns {String} 随机字符串
 */
exports.generateRandomString = (length = 32) => {
  return crypto.randomBytes(length).toString('hex');
};

/**
 * 生成时间戳
 * @returns {Number} 当前时间戳
 */
exports.generateTimestamp = () => {
  return Date.now();
};
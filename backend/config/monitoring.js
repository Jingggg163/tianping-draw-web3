/**
 * 性能监控配置
 */

// 应用性能监控 (APM) 配置
const apmConfig = {
  serviceName: 'tianping-draw-backend',
  secretToken: process.env.APM_SECRET_TOKEN || '',
  serverUrl: process.env.APM_SERVER_URL || 'http://localhost:8200',
  active: process.env.NODE_ENV === 'production'
};

// 日志配置
const logConfig = {
  level: process.env.LOG_LEVEL || 'info',
  format: process.env.LOG_FORMAT || 'json',
  transports: [
    {
      type: 'console',
      level: 'info'
    },
    {
      type: 'file',
      level: 'error',
      filename: 'logs/error.log',
      maxsize: 1000000, // 1MB
      maxFiles: 5
    }
  ]
};

// 数据库监控配置
const dbConfig = {
  slowQueryThreshold: 1000, // 慢查询阈值 (毫秒)
  logSlowQueries: true
};

// API监控配置
const apiConfig = {
  slowRequestThreshold: 5000, // 慢请求阈值 (毫秒)
  logSlowRequests: true
};

module.exports = {
  apm: apmConfig,
  log: logConfig,
  db: dbConfig,
  api: apiConfig
};
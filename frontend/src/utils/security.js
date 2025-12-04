// utils/security.js
/**
 * 安全工具类
 * 提供哈希生成、设备指纹、水印等安全功能
 */

class SecurityUtils {
  // 生成简单哈希
  generateSimpleHash(str) {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash
    }
    return Math.abs(hash).toString(16).toUpperCase()
  }

  // 生成验证码（基于确定性输入）
  generateVerificationCode(seed) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let result = ''
    
    // 如果没有提供种子，使用当前时间和其他因子生成
    if (!seed) {
      const timestamp = Date.now()
      const randomFactor = Math.random().toString(36).substring(2, 15)
      seed = timestamp + randomFactor
    }
    
    // 基于种子生成确定性哈希
    let hash = 0
    for (let i = 0; i < seed.toString().length; i++) {
      const char = seed.toString().charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash
    }
    
    // 使用哈希值生成8位验证码
    const absHash = Math.abs(hash)
    for (let i = 0; i < 8; i++) {
      const index = (absHash + i * 7) % chars.length
      result += chars.charAt(index)
    }
    
    return result
  }

  // 生成设备指纹（非设备相关，与小程序保持一致）
  generateDeviceFingerprint(userInfo = {}) {
    try {
      // 生成非设备相关的指纹（与小程序保持一致）
      const timestamp = Date.now()
      const randomSeed = Math.random().toString(36).substring(2, 15)
      
      const fingerprintData = {
        // 用户标识（如果已登录）
        openid: userInfo.openid || `anon_${timestamp}_${randomSeed}`,
        
        // 会话信息
        session: {
          startTime: timestamp,
          sessionId: 'session_' + Math.random().toString(36).substring(2)
        },
        
        // 唯一性保证
        timestamp: timestamp,
        
        // 多重随机数（增加随机性和唯一性）
        random: {
          primary: randomSeed,
          secondary: Math.random().toString(36).substring(2),
          tertiary: Date.now().toString(36)
        },
        
        // 应用信息（非设备相关）
        app: {
          version: '1.0.0',
          environment: 'web',
          page: 'index'
        }
      }
      
      // 生成指纹
      const fingerprint = this.generateSimpleHash(JSON.stringify(fingerprintData))
      
      return fingerprint
    } catch (error) {
      console.error('生成设备指纹失败:', error)
      // 使用纯随机方式作为备用指纹（与小程序保持一致）
      const fallbackData = {
        fallback: 'FP_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2),
        timestamp: Date.now(),
        random: Math.random().toString(36)
      }
      const finalFingerprint = this.generateSimpleHash(JSON.stringify(fallbackData))
      
      return finalFingerprint
    }
  }

  // 格式化设备指纹显示（只显示前4位和后4位，中间用星号代替，与小程序保持一致）
  formatDeviceFingerprint(fingerprint) {
    if (!fingerprint || fingerprint === '未知') {
      return '未知'
    }
    
    if (fingerprint.length <= 8) {
      // 如果长度小于等于8位，直接显示
      return fingerprint
    }
    
    // 显示前4位和后4位，中间用星号代替
    const prefix = fingerprint.substring(0, 4)
    const suffix = fingerprint.substring(fingerprint.length - 4)
    const middleLength = fingerprint.length - 8
    const stars = '*'.repeat(middleLength)
    
    return `${prefix}${stars}${suffix}`
  }

  // 创建防篡改记录
  createTamperProofRecord(data, userInfo) {
    const timestamp = Date.now()
    const hash = this.generateSimpleHash(JSON.stringify(data) + timestamp)
    
    return {
      hash: hash,
      timestamp: timestamp,
      userInfo: userInfo,
      data: data
    }
  }

  // 验证数据完整性
  verifyDataIntegrity(originalData, hash, timestamp) {
    try {
      const recalculatedHash = this.generateSimpleHash(JSON.stringify(originalData) + timestamp)
      return {
        valid: hash === recalculatedHash,
        originalHash: hash,
        calculatedHash: recalculatedHash,
        timestamp: timestamp
      }
    } catch (error) {
      return {
        valid: false,
        error: '数据验证失败：' + error.message
      }
    }
  }
}

// 导出单例实例
export default new SecurityUtils()
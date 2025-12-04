// utils/history.js
/**
 * 历史记录工具类
 * 提供历史记录的存储、检索和管理功能
 */

class HistoryUtils {
  constructor() {
    this.maxRecords = 50 // 最大记录数
    this.storageKey = 'processHistory'
  }

  // 保存历史记录
  saveHistoryRecord(record) {
    try {
      const history = this.getHistory()
      
      // 添加新记录
      const newRecord = {
        ...record,
        id: record.id || this.generateId(),
        timestamp: record.timestamp || Date.now(),
        timestampNumber: record.timestampNumber || Date.now()
      }
      
      // 将新记录添加到开头
      history.unshift(newRecord)
      
      // 限制记录数量
      if (history.length > this.maxRecords) {
        history.splice(this.maxRecords)
      }
      
      // 保存到本地存储
      localStorage.setItem(this.storageKey, JSON.stringify(history))
      
      return { success: true, data: newRecord }
    } catch (error) {
      console.error('保存历史记录失败:', error)
      return { success: false, error: error.message }
    }
  }

  // 获取历史记录
  getHistory() {
    try {
      const historyStr = localStorage.getItem(this.storageKey)
      return historyStr ? JSON.parse(historyStr) : []
    } catch (error) {
      console.error('获取历史记录失败:', error)
      return []
    }
  }

  // 根据ID获取历史记录详情
  getHistoryById(id) {
    try {
      const history = this.getHistory()
      return history.find(item => item.id === id) || null
    } catch (error) {
      console.error('获取历史记录详情失败:', error)
      return null
    }
  }

  // 删除历史记录
  deleteHistoryRecord(id) {
    try {
      const history = this.getHistory()
      const filteredHistory = history.filter(item => item.id !== id)
      localStorage.setItem(this.storageKey, JSON.stringify(filteredHistory))
      return { success: true }
    } catch (error) {
      console.error('删除历史记录失败:', error)
      return { success: false, error: error.message }
    }
  }

  // 清空历史记录
  clearHistory() {
    try {
      localStorage.removeItem(this.storageKey)
      return { success: true }
    } catch (error) {
      console.error('清空历史记录失败:', error)
      return { success: false, error: error.message }
    }
  }

  // 筛选历史记录
  filterHistory(filters = {}) {
    const history = this.getHistory()
    
    let filtered = [...history]
    
    // 按功能类型筛选
    if (filters.functionType && filters.functionType !== 'all') {
      filtered = filtered.filter(item => item.functionType === filters.functionType)
    }
    
    // 按时间范围筛选
    if (filters.timeRange) {
      const now = Date.now()
      const timeRanges = {
        'today': 24 * 60 * 60 * 1000,     // 今天
        'week': 7 * 24 * 60 * 60 * 1000,  // 本周
        'month': 30 * 24 * 60 * 60 * 1000 // 本月
      }
      
      if (timeRanges[filters.timeRange]) {
        const startTime = now - timeRanges[filters.timeRange]
        filtered = filtered.filter(item => item.timestamp >= startTime)
      }
    }
    
    // 按关键字搜索
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase()
      filtered = filtered.filter(item => 
        (item.projectName && item.projectName.toLowerCase().includes(keyword)) ||
        (item.functionName && item.functionName.toLowerCase().includes(keyword))
      )
    }
    
    // 按时间排序（最新的在前）
    filtered.sort((a, b) => b.timestamp - a.timestamp)
    
    return filtered
  }

  // 生成唯一ID
  generateId() {
    return `history_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  // 获取功能类型图标
  getTypeIcon(functionType) {
    const icons = {
      'random-draw': '🎲',
      'smart-group': '👥',
      'fair-divide': '⚖️',
      'random-sort': '🔀',
      'fun-decision': '🤔'
    }
    return icons[functionType] || '📋'
  }

  // 获取功能类型文本
  getFunctionTypeText(functionType) {
    const texts = {
      'random-draw': '随机抽签',
      'smart-group': '智能分组',
      'fair-divide': '公平分工',
      'random-sort': '随机排序',
      'fun-decision': '趣味决策'
    }
    return texts[functionType] || '未知功能'
  }

  // 格式化显示时间
  getDisplayTime(item) {
    if (!item.timestamp) return '未知时间'
    
    const timestamp = typeof item.timestamp === 'number' 
      ? item.timestamp 
      : new Date(item.timestamp).getTime()
    
    const date = new Date(timestamp)
    const now = new Date()
    
    // 如果是今天
    if (date.toDateString() === now.toDateString()) {
      return `今天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`
    }
    
    // 如果是今年
    if (date.getFullYear() === now.getFullYear()) {
      return date.toLocaleDateString('zh-CN', { 
        month: 'short', 
        day: 'numeric' 
      })
    }
    
    // 其他情况显示完整日期
    return date.toLocaleDateString('zh-CN')
  }

  // 获取历史记录统计信息
  getHistoryStats() {
    const history = this.getHistory()
    const now = Date.now()
    
    const stats = {
      total: history.length,
      today: 0,
      week: 0,
      month: 0,
      byType: {}
    }
    
    const oneDay = 24 * 60 * 60 * 1000
    const oneWeek = 7 * oneDay
    const oneMonth = 30 * oneDay
    
    history.forEach(item => {
      // 统计各时间段数量
      const timeDiff = now - item.timestamp
      if (timeDiff <= oneDay) stats.today++
      if (timeDiff <= oneWeek) stats.week++
      if (timeDiff <= oneMonth) stats.month++
      
      // 统计各类型数量
      const type = item.functionType || 'unknown'
      stats.byType[type] = (stats.byType[type] || 0) + 1
    })
    
    return stats
  }

  // 清理多余的历史记录
  cleanupHistoryRecords() {
    try {
      const history = this.getHistory()
      
      // 如果记录数超过限制，删除旧记录
      if (history.length > this.maxRecords) {
        const cleanedHistory = history.slice(0, this.maxRecords)
        localStorage.setItem(this.storageKey, JSON.stringify(cleanedHistory))
        console.log(`历史记录超过${this.maxRecords}条限制，已清理${history.length - this.maxRecords}条旧记录`)
      }
    } catch (error) {
      console.error('清理历史记录失败:', error)
    }
  }
}

// 导出单例实例
export default new HistoryUtils()
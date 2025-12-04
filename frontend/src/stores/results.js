import { defineStore } from 'pinia'

export const useResultsStore = defineStore('results', {
  state: () => ({
    results: [],
    currentResult: null,
    loading: false,
    error: null
  }),

  actions: {
    // 创建结果
    async createResult(data) {
      try {
        this.loading = true
        this.error = null
        
        // 在简化模式下，直接返回模拟数据
        const mockResult = {
          success: true,
          data: {
            id: 'mock-result-id-' + Date.now(),
            ...data,
            createdAt: new Date().toISOString()
          }
        }
        
        this.currentResult = mockResult.data
        return mockResult
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },

    // 获取历史记录
    async getHistory(params = {}) {
      try {
        this.loading = true
        this.error = null
        
        // 在简化模式下，返回空的历史记录
        return {
          success: true,
          data: {
            results: [],
            pagination: {
              page: 1,
              limit: 10,
              total: 0
            }
          }
        }
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },

    // 获取单个结果
    async getResult(id) {
      try {
        this.loading = true
        this.error = null
        
        // 在简化模式下，返回当前结果或模拟数据
        if (this.currentResult && this.currentResult.id === id) {
          return {
            success: true,
            data: this.currentResult
          }
        }
        
        return {
          success: true,
          data: {
            id,
            functionType: 'random-draw',
            projectName: '示例项目',
            parameters: {},
            result: ['示例结果'],
            createdAt: new Date().toISOString()
          }
        }
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },

    // 删除结果
    async deleteResult(id) {
      try {
        this.loading = true
        this.error = null
        
        // 在简化模式下，直接返回成功
        return { success: true }
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },

    // 验证结果
    async verifyResult(data) {
      try {
        this.loading = true
        this.error = null
        
        // 在简化模式下，直接返回验证成功
        return {
          success: true,
          data: {
            isValid: true,
            resultHash: 'mock-hash-' + Date.now(),
            createdAt: new Date().toISOString()
          }
        }
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    }
  }
})
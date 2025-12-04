<template>
  <div class="history min-h-screen">
    <header class="header">
      <div class="page-container">
        <el-page-header @back="goBack" content="历史记录" />
      </div>
    </header>

    <main class="main">
      <div class="page-container">
        <!-- 页面标题 -->
        <div class="header-card card mb-xl">
          <div class="text-center">
            <h1 class="title text-xxxl font-bold">📅 历史记录</h1>
            <p class="subtitle text-gray-2 mt-xs">查看您的所有决策历史</p>
            <div class="storage-limit-info text-sm text-gray-3 mt-md">📱 本地存储：自动保存最近50条记录，超出部分自动清理</div>
          </div>
        </div>

        <!-- 筛选选项 -->
        <div class="filter-section card mb-xl">
          <h2 class="filter-title text-xl font-semibold mb-lg">🔍 筛选条件</h2>
          <div class="filter-options grid grid-cols-1 md:grid-cols-2 gap-lg mb-lg">
            <div class="filter-item">
              <label class="filter-label text-base font-medium mb-xs">功能类型：</label>
              <el-select v-model="functionTypeFilter" placeholder="请选择功能类型" class="filter-select w-full">
                <el-option
                  v-for="type in functionTypes"
                  :key="type.value"
                  :label="type.label"
                  :value="type.value"
                />
              </el-select>
            </div>
            
            <div class="filter-item">
              <label class="filter-label text-base font-medium mb-xs">时间范围：</label>
              <el-select v-model="timeRangeFilter" placeholder="请选择时间范围" class="filter-select w-full">
                <el-option
                  v-for="range in timeRanges"
                  :key="range.value"
                  :label="range.label"
                  :value="range.value"
                />
              </el-select>
            </div>
          </div>
          
          <div class="filter-actions flex flex-col sm:flex-row gap-sm">
            <el-input
              v-model="searchKeyword"
              placeholder="搜索历史记录..."
              class="search-input flex-grow"
              clearable
            >
              <template #prefix>
                <i class="el-icon-search"></i>
              </template>
            </el-input>
            
            <el-button type="primary" @click="applyFilter" class="apply-btn btn btn-primary">应用筛选</el-button>
          </div>
        </div>

        <!-- 统计信息 -->
        <div class="stats-section card mb-xl" v-if="filteredHistory.length > 0">
          <h2 class="stats-title text-xl font-semibold mb-lg">📊 统计信息</h2>
          <div class="stats-content grid grid-cols-2 md:grid-cols-4 gap-md">
            <div class="stats-item card text-center py-lg">
              <div class="stats-value text-xxl font-bold text-primary">{{ stats.total }}</div>
              <div class="stats-label text-gray-2 mt-xs">总记录数</div>
            </div>
            <div class="stats-item card text-center py-lg">
              <div class="stats-value text-xxl font-bold text-primary">{{ stats.today }}</div>
              <div class="stats-label text-gray-2 mt-xs">今日记录</div>
            </div>
            <div class="stats-item card text-center py-lg">
              <div class="stats-value text-xxl font-bold text-primary">{{ stats.week }}</div>
              <div class="stats-label text-gray-2 mt-xs">本周记录</div>
            </div>
            <div class="stats-item card text-center py-lg">
              <div class="stats-value text-xxl font-bold text-primary">{{ stats.month }}</div>
              <div class="stats-label text-gray-2 mt-xs">本月记录</div>
            </div>
          </div>
        </div>

        <!-- 历史记录列表 -->
        <div class="history-list" v-if="filteredHistory.length > 0">
          <div 
            v-for="(item, index) in filteredHistory" 
            :key="item.id"
            class="history-item card card-interactive mb-base"
            @click="viewHistoryDetail(item)"
          >
            <!-- 卡片头部：只显示功能类型 -->
            <div class="history-header flex justify-between items-center mb-sm">
              <div class="history-type flex items-center">
                <span class="type-icon text-2xl mr-xs">{{ item.typeIcon }}</span>
                <span class="type-name text-lg font-semibold">{{ item.functionTypeText }}</span>
              </div>
              <div class="history-time text-sm text-gray-3">
                {{ item.displayTime }}
              </div>
            </div>
            
            <!-- 卡片内容：项目信息和时间 -->
            <div class="history-content">
              <div class="history-details">
                <div class="detail-item flex justify-between py-xs">
                  <span class="detail-label text-gray-2">项目名称：</span>
                  <span class="detail-value text-primary font-medium">{{ item.projectName || '抽签项目' }}</span>
                </div>
                <div class="detail-item flex justify-between py-xs">
                  <span class="detail-label text-gray-2">设备指纹：</span>
                  <span class="detail-value text-primary font-medium">{{ item.formattedDeviceFingerprint }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div class="empty-state card text-center py-xxl" v-else>
          <div class="empty-icon text-4xl mb-md">📋</div>
          <h3 class="empty-title text-xl font-semibold mb-xs">暂无历史记录</h3>
          <p class="empty-text text-gray-3 mb-lg">您还没有进行过任何决策，快去试试吧！</p>
          <el-button type="primary" @click="goHome" class="btn btn-primary">开始决策</el-button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import historyUtils from '../utils/history'
import securityUtils from '../utils/security'

const router = useRouter()

// 筛选选项
const functionTypes = [
  { value: 'all', label: '全部' },
  { value: 'random-draw', label: '随机抽签' },
  { value: 'smart-group', label: '智能分组' },
  { value: 'fair-divide', label: '公平分工' },
  { value: 'random-sort', label: '随机排序' },
  { value: 'fun-decision', label: '趣味决策' }
]

const timeRanges = [
  { value: 'all', label: '全部时间' },
  { value: 'today', label: '今天' },
  { value: 'week', label: '本周' },
  { value: 'month', label: '本月' }
]

// 筛选状态
const functionTypeFilter = ref('all')
const timeRangeFilter = ref('all')
const searchKeyword = ref('')

// 数据状态
const allHistory = ref([])
const filteredHistory = ref([])

// 统计信息
const stats = reactive({
  total: 0,
  today: 0,
  week: 0,
  month: 0
})

// 加载历史数据
const loadHistoryData = () => {
  try {
    // 清理多余的历史记录
    historyUtils.cleanupHistoryRecords()
    
    // 获取所有历史记录
    const history = historyUtils.getHistory()
    
    // 处理数据，添加显示字段
    const processedHistory = history.map(item => ({
      ...item,
      typeIcon: historyUtils.getTypeIcon(item.functionType),
      displayTime: historyUtils.getDisplayTime(item),
      functionTypeText: historyUtils.getFunctionTypeText(item.functionType),
      formattedDeviceFingerprint: securityUtils.formatDeviceFingerprint(item.deviceFingerprint)
    }))
    
    allHistory.value = processedHistory
    filteredHistory.value = [...processedHistory]
    
    // 计算统计信息
    calculateStats()
    
    console.log('历史数据加载完成，总记录数:', history.length)
  } catch (error) {
    console.error('加载历史数据失败:', error)
    ElMessage.error('加载历史数据失败')
  }
}

// 计算统计信息
const calculateStats = () => {
  const historyStats = historyUtils.getHistoryStats()
  stats.total = historyStats.total
  stats.today = historyStats.today
  stats.week = historyStats.week
  stats.month = historyStats.month
}

// 应用筛选
const applyFilter = () => {
  const filters = {
    functionType: functionTypeFilter.value,
    timeRange: timeRangeFilter.value,
    keyword: searchKeyword.value
  }
  
  filteredHistory.value = historyUtils.filterHistory(filters)
}

// 查看历史记录详情
const viewHistoryDetail = (item) => {
  // 跳转到结果页面，传递完整的历史记录数据
  router.push({
    name: 'Result',
    params: { id: item.id },
    query: { 
      data: JSON.stringify(item)
    }
  })
}

// 删除历史记录
const deleteResult = (item) => {
  ElMessageBox.confirm(
    `确定要删除 "${item.projectName || '抽签项目'}" 的历史记录吗？此操作不可恢复。`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    const result = historyUtils.deleteHistoryRecord(item.id)
    if (result.success) {
      ElMessage.success('删除成功')
      loadHistoryData() // 重新加载数据
    } else {
      ElMessage.error('删除失败: ' + (result.error || '未知错误'))
    }
  }).catch(() => {
    // 用户取消删除
  })
}

// 返回上一页
const goBack = () => {
  router.go(-1)
}

// 返回首页
const goHome = () => {
  router.push({ name: 'Home' })
}

// 页面加载时获取数据
onMounted(() => {
  loadHistoryData()
})
</script>

<style lang="scss" scoped>
.history {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  padding-bottom: var(--spacing-xxl);
}

.header {
  padding: var(--spacing-lg) 0;
  
  :deep(.el-page-header) {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: var(--border-radius-full);
    padding: var(--spacing-sm) var(--spacing-base);
  }
  
  :deep(.el-page-header__content) {
    color: var(--white);
    font-weight: var(--font-weight-bold);
    font-size: var(--font-size-lg);
  }
  
  :deep(.el-page-header__arrow) {
    color: var(--white);
  }
}

.main {
  padding: var(--spacing-xl) 0;
}

.header-card {
  .title {
    margin: 0;
    color: var(--gray-1);
  }
  
  .subtitle {
    margin: 0;
  }
  
  .storage-limit-info {
    background: var(--primary-surface);
    padding: var(--spacing-xs) var(--spacing-sm);
    border-radius: var(--border-radius-sm);
    display: inline-block;
  }
}

.filter-section {
  .filter-title {
    margin: 0 0 var(--spacing-lg) 0;
    color: var(--gray-1);
  }
  
  .filter-item {
    .filter-label {
      display: block;
      color: var(--gray-1);
    }
  }
  
  .apply-btn {
    align-self: flex-end;
  }
}

.stats-section {
  .stats-title {
    margin: 0 0 var(--spacing-lg) 0;
    color: var(--gray-1);
  }
  
  .stats-content {
    .stats-item {
      border: none;
      box-shadow: var(--box-shadow-sm);
      
      .stats-value {
        margin: 0;
      }
      
      .stats-label {
        margin: 0;
      }
    }
  }
}

.history-list {
  .history-item {
    border: none;
    box-shadow: var(--box-shadow-sm);
    cursor: pointer;
    transition: all var(--transition-duration) var(--transition-timing-function);
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: var(--box-shadow-md);
    }
    
    .history-header {
      .type-name {
        color: var(--gray-1);
      }
    }
    
    .history-content {
      .detail-item {
        .detail-label {
          color: var(--gray-2);
        }
        
        .detail-value {
          color: var(--primary-color);
          font-family: monospace;
          word-break: break-all;
          text-align: right;
        }
      }
    }
  }
}

.empty-state {
  border: none;
  box-shadow: var(--box-shadow-sm);
  
  .empty-title {
    color: var(--gray-1);
    margin: 0 0 var(--spacing-xs) 0;
  }
  
  .empty-text {
    margin: 0 0 var(--spacing-lg) 0;
  }
}

@media (max-width: 768px) {
  .filter-options {
    grid-template-columns: 1fr;
  }
  
  .stats-content {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
<template>
  <div class="profile min-h-screen">
    <header class="header">
      <div class="page-container">
        <el-page-header @back="goBack" content="个人中心" />
      </div>
    </header>

    <main class="main">
      <div class="page-container">
        <!-- 用户信息卡片 -->
        <div class="card mb-lg">
          <div class="card-body">
            <div class="user-info flex items-center">
              <img 
                :src="authStore.user?.avatar" 
                :alt="authStore.user?.nickname" 
                class="user-avatar w-16 h-16 rounded-full mr-lg"
              />
              <div class="user-details">
                <h2 class="user-name text-xl font-bold text-gray-1 mb-xs">{{ authStore.user?.nickname }}</h2>
                <p class="user-id text-gray-3">用户ID: {{ authStore.user?.openid?.substring(0, 8) }}...</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 统计信息 -->
        <div class="stats-grid grid grid-cols-1 md:grid-cols-3 gap-base mb-lg">
          <div class="stat-card card">
            <div class="card-body text-center">
              <div class="stat-value text-2xl font-bold text-primary">{{ userStats?.totalUses || 0 }}</div>
              <div class="stat-label text-gray-2 mt-xs">总使用次数</div>
            </div>
          </div>
          
          <div class="stat-card card">
            <div class="card-body text-center">
              <div class="stat-value text-2xl font-bold text-primary">{{ userStats?.todayUses || 0 }}</div>
              <div class="stat-label text-gray-2 mt-xs">今日使用</div>
            </div>
          </div>
          
          <div class="stat-card card">
            <div class="card-body text-center">
              <div class="stat-value text-2xl font-bold text-primary">{{ userStats?.favoriteFunction || '暂无' }}</div>
              <div class="stat-label text-gray-2 mt-xs">最常使用</div>
            </div>
          </div>
        </div>

        <!-- 功能列表 -->
        <div class="function-list card">
          <div class="card-body">
            <div class="list">
              <div 
                class="list-item cursor-pointer hover:bg-gray-6 transition-colors"
                @click="goToHistory"
              >
                <div class="list-item-icon">📋</div>
                <div class="list-item-content">
                  <h3 class="list-item-title">历史记录</h3>
                  <p class="list-item-subtitle">查看您的所有操作记录</p>
                </div>
                <div class="list-item-action">
                  <i class="el-icon-arrow-right text-gray-3"></i>
                </div>
              </div>
              
              <div 
                class="list-item cursor-pointer hover:bg-gray-6 transition-colors"
                @click="goToSettings"
              >
                <div class="list-item-icon">⚙️</div>
                <div class="list-item-content">
                  <h3 class="list-item-title">设置</h3>
                  <p class="list-item-subtitle">个性化设置和偏好</p>
                </div>
                <div class="list-item-action">
                  <i class="el-icon-arrow-right text-gray-3"></i>
                </div>
              </div>
              
              <div 
                class="list-item cursor-pointer hover:bg-gray-6 transition-colors"
                @click="logout"
              >
                <div class="list-item-icon">🚪</div>
                <div class="list-item-content">
                  <h3 class="list-item-title">退出登录</h3>
                  <p class="list-item-subtitle">安全退出当前账户</p>
                </div>
                <div class="list-item-action">
                  <i class="el-icon-arrow-right text-gray-3"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useResultsStore } from '../stores/results'
import { ElMessage } from 'element-plus'

const router = useRouter()
const authStore = useAuthStore()
const resultsStore = useResultsStore()

// 用户统计数据
const userStats = ref(null)

// 返回上一页
const goBack = () => {
  router.back()
}

// 前往历史记录页面
const goToHistory = () => {
  router.push('/history')
}

// 前往设置页面
const goToSettings = () => {
  ElMessage.info('设置功能将在后续版本中实现')
}

// 退出登录
const logout = () => {
  authStore.logout()
  ElMessage.success('已退出登录')
  router.push('/login')
}

onMounted(async () => {
  // 获取用户统计信息
  try {
    const statsResult = await resultsStore.getUserStats()
    if (statsResult.success) {
      userStats.value = statsResult.data
    } else {
      ElMessage.error('获取用户统计信息失败: ' + statsResult.error)
    }
  } catch (error) {
    ElMessage.error('获取用户统计信息时发生错误: ' + error.message)
  }
})
</script>

<style lang="scss" scoped>
.profile {
  background-color: var(--background-color);
}

.header {
  background-color: var(--white);
  box-shadow: var(--box-shadow-sm);
  padding: var(--spacing-base) 0;
}

.main {
  padding: var(--spacing-lg) 0;
}

.user-info {
  .user-avatar {
    width: 64px;
    height: 64px;
  }
  
  .user-name {
    margin: 0 0 var(--spacing-xs) 0;
  }
  
  .user-id {
    margin: 0;
  }
}

.stat-card {
  border: none;
  box-shadow: var(--box-shadow-sm);
  
  .stat-value {
    font-size: var(--font-size-xxl);
  }
  
  .stat-label {
    font-size: var(--font-size-sm);
  }
}

.function-list {
  border: none;
  box-shadow: var(--box-shadow-base);
}

@media (max-width: 768px) {
  .main {
    padding: var(--spacing-base);
  }
  
  .stats-grid {
    gap: var(--spacing-base);
  }
}
</style>
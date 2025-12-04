<template>
  <div class="home min-h-screen">
    <header class="header">
      <div class="page-container">
        <!-- Logo区域 -->
        <div class="logo-section">
          <div class="logo-card card">
            <div class="logo-icon">⚖️</div>
            <div class="logo-text text-lg font-bold">FAIRLOTTERY</div>
          </div>
          <div class="app-info">
            <h1 class="app-name text-xxl font-bold">天平抽签助手</h1>
            <p class="app-slogan text-sm text-gray-2">公平 · 透明 · 可信</p>
          </div>
        </div>
        
        <!-- 用户信息区域 -->
        <div class="user-section">
          <div class="user-info" v-if="authStore.isAuthenticated">
            <el-dropdown @command="handleUserCommand">
              <span class="el-dropdown-link user-profile btn btn-ghost">
                <img :src="authStore.user.avatar" alt="avatar" class="avatar rounded-full" />
                <span class="user-name text-base font-medium">{{ authStore.user.nickname }}</span>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                  <el-dropdown-item command="history">历史记录</el-dropdown-item>
                  <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
          <div class="login-btn" v-else>
            <el-button type="primary" @click="goToLogin" class="btn btn-primary">登录</el-button>
          </div>
        </div>
      </div>
    </header>

    <main class="main">
      <div class="page-container">
        <div class="section-header text-center mb-xl">
          <h2 class="section-title text-xxxl font-bold">🎯 选择功能</h2>
          <p class="section-description text-gray-3 mt-xs">选择您需要的抽签功能，开始公平决策之旅</p>
        </div>
        
        <div class="functions-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          <div 
            class="function-card card card-interactive animate-slide-up" 
            v-for="(func, index) in functions" 
            :key="func.type"
            :style="{ animationDelay: index * 0.1 + 's' }"
            @click="selectFunction(func.type)"
          >
            <div class="icon text-4xl">{{ func.icon }}</div>
            <h3 class="name text-xl font-semibold mt-sm">{{ func.name }}</h3>
            <p class="description text-sm text-gray-3 mt-xs">{{ func.description }}</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
```

```vue
e:\try\tianping-draw-web\frontend\src\views\Home.vue
```

```scss
<<<<<<< SEARCH
<style lang="scss" scoped>
.home {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg) 0;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  
  .page-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo-section {
    display: flex;
    align-items: center;
    gap: var(--spacing-lg);
  }
  
  .logo-card {
    background: var(--primary-color);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-base);
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: var(--box-shadow-lg);
    
    .logo-placeholder {
      width: 60px;
      height: 60px;
      background: var(--gray-6);
      border-radius: var(--border-radius-sm);
      margin-bottom: var(--spacing-sm);
    }
    
    .logo-text {
      color: var(--white);
      font-weight: var(--font-weight-bold);
      font-size: var(--font-size-sm);
      margin-bottom: var(--spacing-xs);
    }
    
    .logo-icon {
      font-size: var(--font-size-lg);
    }
  }
  
  .app-info {
    .app-name {
      color: var(--white);
      margin: 0 0 var(--spacing-xs) 0;
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
    }
    
    .app-slogan {
      color: var(--white);
      margin: 0;
      font-size: var(--font-size-sm);
      opacity: 0.9;
    }
  }
  
  .user-section {
    .user-profile {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      cursor: pointer;
      background: rgba(255, 255, 255, 0.2);
      padding: var(--spacing-sm) var(--spacing-base);
      border-radius: var(--border-radius-full);
      transition: all var(--transition-duration) var(--transition-timing-function);
      
      &:hover {
        background: rgba(255, 255, 255, 0.3);
      }
    }
    
    .avatar {
      width: 36px;
      height: 36px;
    }
    
    .user-name {
      color: var(--white);
      font-weight: var(--font-weight-medium);
    }
  }
}

.main {
  padding: var(--spacing-xl) 0;
  
  .section-title {
    color: var(--white);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-lg);
    text-align: center;
  }
}

.functions-grid {
  gap: var(--spacing-lg);
}

.function-card {
  background: var(--card-background);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
  cursor: pointer;
  transition: all var(--transition-duration) var(--transition-timing-function);
  border: none;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--box-shadow-lg);
  }
  
  .icon {
    font-size: 3rem;
    margin-bottom: var(--spacing-lg);
  }
  
  .name {
    margin: 0 0 var(--spacing-base) 0;
    color: var(--gray-1);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
  }
  
  .description {
    color: var(--gray-2);
    margin: 0;
    line-height: 1.5;
  }
}

@media (max-width: 768px) {
  .header {
    padding: var(--spacing-base);
    
    .page-container {
      flex-direction: column;
      gap: var(--spacing-lg);
      align-items: flex-start;
    }
  }
  
  .main {
    padding: var(--spacing-base);
  }
  
  .functions-grid {
    gap: var(--spacing-base);
  }
}
</style>
<style lang="scss" scoped>
.home {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  padding-bottom: var(--spacing-xxl);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg) 0;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  
  .page-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo-section {
    display: flex;
    align-items: center;
    gap: var(--spacing-lg);
  }
  
  .logo-card {
    background: var(--primary-color);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-base);
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: var(--box-shadow-lg);
    border: none;
    
    .logo-icon {
      font-size: var(--font-size-xxl);
      margin-bottom: var(--spacing-xs);
    }
    
    .logo-text {
      color: var(--white);
      margin: 0;
    }
  }
  
  .app-info {
    .app-name {
      color: var(--white);
      margin: 0 0 var(--spacing-xs) 0;
    }
    
    .app-slogan {
      color: var(--white);
      margin: 0;
      opacity: 0.9;
    }
  }
  
  .user-section {
    .user-profile {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      cursor: pointer;
      background: rgba(255, 255, 255, 0.2);
      padding: var(--spacing-sm) var(--spacing-base);
      border-radius: var(--border-radius-full);
      transition: all var(--transition-duration) var(--transition-timing-function);
      border: none;
      
      &:hover {
        background: rgba(255, 255, 255, 0.3);
      }
    }
    
    .avatar {
      width: 36px;
      height: 36px;
    }
    
    .user-name {
      color: var(--white);
    }
  }
}

.main {
  padding: var(--spacing-xl) 0;
}

.functions-grid {
  .function-card {
    background: var(--card-background);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-lg);
    text-align: center;
    cursor: pointer;
    transition: all var(--transition-duration) var(--transition-timing-function);
    border: none;
    box-shadow: var(--box-shadow-sm);
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: var(--box-shadow-lg);
    }
    
    .icon {
      font-size: 3rem;
      margin-bottom: var(--spacing-lg);
    }
    
    .name {
      margin: 0 0 var(--spacing-base) 0;
      color: var(--gray-1);
    }
    
    .description {
      color: var(--gray-3);
      margin: 0;
      line-height: 1.5;
    }
  }
}

@media (max-width: 768px) {
  .header {
    padding: var(--spacing-base);
    
    .page-container {
      flex-direction: column;
      gap: var(--spacing-lg);
    }
  }
  
  .logo-section {
    width: 100%;
    justify-content: center;
  }
  
  .user-section {
    width: 100%;
    display: flex;
    justify-content: center;
  }
}
</style>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { ElMessage } from 'element-plus'

// 定义功能模块
const functions = ref([
  {
    type: 'random-draw',
    name: '随机抽签',
    icon: '🎲',
    description: '数字抽签、名单抽签'
  },
  {
    type: 'smart-group',
    name: '智能分组',
    icon: '👥',
    description: '指定组数、指定人数'
  },
  {
    type: 'fair-divide',
    name: '公平分工',
    icon: '📋',
    description: '公平地将任务分配给参与者'
  },
  {
    type: 'random-sort',
    name: '随机排序',
    icon: '🔀',
    description: '对列表进行随机排序'
  },
  {
    type: 'fun-decision',
    name: '趣味决策',
    icon: '🎯',
    description: '提供娱乐性质的随机决策功能'
  }
])

const authStore = useAuthStore()
const router = useRouter()

// 选择功能
const selectFunction = (functionType) => {
  // 在简化模式下，直接允许用户使用功能
  router.push({
    name: 'Setup',
    params: {
      functionType: functionType
    }
  })
}

// 前往登录页
const goToLogin = () => {
  router.push('/login')
}

// 用户下拉菜单处理
const handleUserCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'history':
      router.push('/history')
      break
    case 'logout':
      // 执行登出逻辑
      authStore.logout()
      ElMessage.success('已退出登录')
      break
  }
}

onMounted(() => {
  // 页面加载时检查用户登录状态
  if (authStore.isAuthenticated) {
    // 可以在这里获取用户信息或其他初始化操作
    console.log('用户已登录:', authStore.user)
  }
})
</script>

<style lang="scss" scoped>
.home {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg) 0;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  
  .page-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo-section {
    display: flex;
    align-items: center;
    gap: var(--spacing-lg);
  }
  
  .logo-card {
    background: var(--primary-color);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-base);
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: var(--box-shadow-lg);
    
    .logo-placeholder {
      width: 60px;
      height: 60px;
      background: var(--gray-6);
      border-radius: var(--border-radius-sm);
      margin-bottom: var(--spacing-sm);
    }
    
    .logo-text {
      color: var(--white);
      font-weight: var(--font-weight-bold);
      font-size: var(--font-size-sm);
      margin-bottom: var(--spacing-xs);
    }
    
    .logo-icon {
      font-size: var(--font-size-lg);
    }
  }
  
  .app-info {
    .app-name {
      color: var(--white);
      margin: 0 0 var(--spacing-xs) 0;
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
    }
    
    .app-slogan {
      color: var(--white);
      margin: 0;
      font-size: var(--font-size-sm);
      opacity: 0.9;
    }
  }
  
  .user-section {
    .user-profile {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      cursor: pointer;
      background: rgba(255, 255, 255, 0.2);
      padding: var(--spacing-sm) var(--spacing-base);
      border-radius: var(--border-radius-full);
      transition: all var(--transition-duration) var(--transition-timing-function);
      
      &:hover {
        background: rgba(255, 255, 255, 0.3);
      }
    }
    
    .avatar {
      width: 36px;
      height: 36px;
    }
    
    .user-name {
      color: var(--white);
      font-weight: var(--font-weight-medium);
    }
  }
}

.main {
  padding: var(--spacing-xl) 0;
  
  .section-title {
    color: var(--white);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-lg);
    text-align: center;
  }
}

.functions-grid {
  gap: var(--spacing-lg);
}

.function-card {
  background: var(--card-background);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
  cursor: pointer;
  transition: all var(--transition-duration) var(--transition-timing-function);
  border: none;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--box-shadow-lg);
  }
  
  .icon {
    font-size: 3rem;
    margin-bottom: var(--spacing-lg);
  }
  
  .name {
    margin: 0 0 var(--spacing-base) 0;
    color: var(--gray-1);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
  }
  
  .description {
    color: var(--gray-2);
    margin: 0;
    line-height: 1.5;
  }
}

@media (max-width: 768px) {
  .header {
    padding: var(--spacing-base);
    
    .page-container {
      flex-direction: column;
      gap: var(--spacing-lg);
      align-items: flex-start;
    }
  }
  
  .main {
    padding: var(--spacing-base);
  }
  
  .functions-grid {
    gap: var(--spacing-base);
  }
}
</style>
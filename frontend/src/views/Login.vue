<template>
  <div class="login min-h-screen">
    <div class="login-container card">
      <div class="login-header text-center">
        <h1 class="text-2xl font-bold text-gray-1">天平抽签助手</h1>
        <p class="text-gray-2 mt-xs">三重验证，绝对公平，极简操作</p>
      </div>
      
      <div class="login-form">
        <button 
          type="button" 
          class="btn btn-primary btn-block btn-lg" 
          @click="wechatLogin" 
          :disabled="loading"
        >
          <span v-if="loading" class="loading-spinner"></span>
          <span v-else>📱</span>
          微信登录
        </button>
        
        <div class="divider">
          <span>或</span>
        </div>
        
        <p class="login-tips text-center text-gray-3 text-sm">
          点击上方按钮，使用微信扫码登录
        </p>
      </div>
      
      <div v-if="error" class="error-message mt-lg">
        <el-alert
          :title="error"
          type="error"
          show-icon
          closable
          @close="error = null"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const error = ref(null)

// 微信登录
const wechatLogin = async () => {
  loading.value = true;
  error.value = null;
  
  try {
    // 在简化模式下，直接设置用户信息并跳转
    const authStore = useAuthStore();
    await authStore.wechatLogin();
    
    // 登录成功，跳转到首页
    router.push('/');
  } catch (err) {
    error.value = '登录过程中发生错误';
    console.error('登录失败:', err);
  } finally {
    loading.value = false;
  }
};
</script>

<style lang="scss" scoped>
.login {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-lg);
}

.login-container {
  width: 100%;
  max-width: 400px;
  padding: var(--spacing-xl);
  box-shadow: var(--box-shadow-lg);
}

.login-header {
  margin-bottom: var(--spacing-xl);
  
  h1 {
    margin: 0 0 var(--spacing-sm) 0;
  }
}

.login-form {
  .btn {
    height: 48px;
    font-size: var(--font-size-lg);
  }
}

.divider {
  display: flex;
  align-items: center;
  margin: var(--spacing-xl) 0;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    border-bottom: var(--border-width) var(--border-style) var(--border-color);
  }
  
  span {
    padding: 0 var(--spacing-base);
    color: var(--gray-3);
    font-size: var(--font-size-sm);
  }
}

.login-tips {
  margin: 0;
}

.error-message {
  margin-top: var(--spacing-lg);
}

.loading-spinner {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: var(--white);
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
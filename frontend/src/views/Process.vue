<template>
  <div class="process min-h-screen">
    <header class="header">
      <div class="page-container">
        <el-page-header @back="goBack">
          <template #content>
            <span class="title text-xl font-semibold">{{ processData.functionName }}</span>
          </template>
        </el-page-header>
      </div>
    </header>

    <main class="main">
      <div class="page-container">
        <div class="card process-card">
          <div class="header-section text-center mb-xl">
            <h2 class="card-title text-xxl font-bold">{{ processData.functionName }}</h2>
          </div>
          
          <div class="process-content">
            <!-- 处理中状态 -->
            <div class="process-animation flex flex-col items-center justify-center py-xxl" v-if="processing">
              <div class="spinner loading-spinner loading-spinner-lg mb-lg"></div>
              <p class="process-text text-lg font-medium">正在处理中，请稍候...</p>
              <div class="w-full max-w-md mt-lg">
                <el-progress :percentage="progress" :show-text="false" />
              </div>
            </div>
            
            <!-- 处理完成状态 -->
            <div class="process-result" v-else>
              <!-- 安全信息 -->
              <div class="security-info card mb-xl">
                <h3 class="section-title text-xl font-semibold mb-lg">🔒 安全信息</h3>
                <div class="info-grid grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div class="info-item flex justify-between py-xs">
                    <strong class="text-gray-1">项目名称:</strong>
                    <span class="text-primary font-medium">{{ processData.projectName || '抽签项目' }}</span>
                  </div>
                  <div class="info-item flex justify-between py-xs">
                    <strong class="text-gray-1">处理时间:</strong>
                    <span class="text-primary font-medium">{{ completeTime }}</span>
                  </div>
                  <div class="info-item flex justify-between py-xs">
                    <strong class="text-gray-1">处理哈希:</strong>
                    <span class="text-primary font-medium">{{ processHash }}</span>
                  </div>
                  <div class="info-item flex justify-between py-xs">
                    <strong class="text-gray-1">设备指纹:</strong>
                    <span class="text-primary font-medium">{{ formattedDeviceFingerprint }}</span>
                  </div>
                </div>
              </div>
              
              <!-- 随机抽签结果 -->
              <div v-if="processData.functionType === 'random-draw'" class="result-section mb-xl">
                <h3 class="section-title text-xl font-semibold mb-lg">🎲 抽签结果</h3>
                <div class="result-list flex flex-wrap gap-sm">
                  <div 
                    class="result-item card flex items-center justify-center font-bold text-primary"
                    v-for="(item, index) in resultItems" 
                    :key="index"
                  >
                    {{ item }}
                  </div>
                </div>
              </div>
              
              <!-- 智能分组结果 -->
              <div v-else-if="processData.functionType === 'smart-group'" class="result-section mb-xl">
                <h3 class="section-title text-xl font-semibold mb-lg">👥 分组结果</h3>
                <div class="group-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
                  <div 
                    class="group-item card" 
                    v-for="(group, index) in resultGroups" 
                    :key="index"
                  >
                    <h4 class="group-title text-lg font-semibold mb-sm">第{{ index + 1 }}组 ({{ group.length }}人)</h4>
                    <ul class="group-members">
                      <li 
                        class="member-item py-xs px-sm rounded-sm mb-xs"
                        v-for="(member, mIndex) in group" 
                        :key="mIndex"
                      >
                        {{ member }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <!-- 公平分工结果 -->
              <div v-else-if="processData.functionType === 'fair-divide'" class="result-section mb-xl">
                <h3 class="section-title text-xl font-semibold mb-lg">📋 分工结果</h3>
                <div class="assignment-list grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div 
                    class="assignment-item card" 
                    v-for="(assignment, index) in resultAssignments" 
                    :key="index"
                  >
                    <h4 class="assignment-title text-lg font-semibold mb-sm">{{ assignment.person }} ({{ assignment.tasks.length }}个任务)</h4>
                    <ul class="assignment-tasks">
                      <li 
                        class="task-item py-xs px-sm rounded-sm mb-xs"
                        v-for="(task, tIndex) in assignment.tasks" 
                        :key="tIndex"
                      >
                        {{ task }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <!-- 随机排序结果 -->
              <div v-else-if="processData.functionType === 'random-sort'" class="result-section mb-xl">
                <h3 class="section-title text-xl font-semibold mb-lg">🔀 排序结果</h3>
                <div class="result-list">
                  <div 
                    class="result-item ordered card flex items-center py-sm px-base mb-xs"
                    v-for="(item, index) in resultItems" 
                    :key="index"
                  >
                    <span class="order-number font-bold text-primary mr-sm">{{ index + 1 }}.</span>
                    <span class="item-content">{{ item }}</span>
                  </div>
                </div>
              </div>
              
              <!-- 趣味决策结果 -->
              <div v-else-if="processData.functionType === 'fun-decision'" class="result-section mb-xl">
                <h3 class="section-title text-xl font-semibold mb-lg">🎯 决策结果</h3>
                <div class="decision-answer card text-center py-xl">
                  <div class="answer-content text-xxl font-bold text-primary">{{ resultAnswer }}</div>
                </div>
                <div class="decision-options flex flex-wrap gap-sm mt-lg">
                  <div 
                    class="option-item card py-sm px-base"
                    v-for="(option, index) in processData.customOptions" 
                    :key="index"
                  >
                    {{ option }}
                  </div>
                </div>
              </div>
              
              <div class="result-actions flex justify-center gap-lg mt-xl">
                <el-button type="primary" @click="viewResult" class="btn btn-primary">查看详细结果</el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    
    <!-- 水印组件 -->
    <Watermark 
      :device-fingerprint="deviceFingerprint" 
      :show="!processing"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import randomUtils from '../utils/random'
import securityUtils from '../utils/security'
import historyUtils from '../utils/history'

const route = useRoute()
const router = useRouter()

const functionType = computed(() => route.params.functionType)
const processing = ref(true)
const progress = ref(0)

// 处理数据
const processData = ref({})

// 结果数据
const resultItems = ref([])
const resultGroups = ref([])
const resultAssignments = ref([])
const resultAnswer = ref('')

// 安全信息
const completeTime = ref('')
const processHash = ref('')
const deviceFingerprint = ref('')
const formattedDeviceFingerprint = ref('')
const verificationCode = ref('')

// 获取传递的参数
const getProcessData = () => {
  try {
    // 检查是否有传递的数据
    if (!route.query || !route.query.data) {
      ElMessage.warning('未接收到处理数据')
      return null
    }
    
    // 解析传递的数据
    const data = JSON.parse(route.query.data)
    console.log('接收到的处理参数:', data)
    return data
  } catch (error) {
    ElMessage.error('参数解析失败: ' + error.message)
    console.error('参数解析错误:', error)
    return null
  }
}

// 生成处理安全信息
const generateProcessSecurityInfo = (data, result) => {
  try {
    // 生成完成时间
    const now = Date.now()
    completeTime.value = new Date(now).toLocaleString('zh-CN')
    
    // 生成处理哈希
    const hashInput = JSON.stringify(data) + JSON.stringify(result) + now
    processHash.value = securityUtils.generateSimpleHash(hashInput)
    
    // 生成设备指纹（非设备相关）
    deviceFingerprint.value = securityUtils.generateDeviceFingerprint()
    formattedDeviceFingerprint.value = securityUtils.formatDeviceFingerprint(deviceFingerprint.value)
  } catch (error) {
    console.error('生成处理安全信息失败:', error)
    
    // 使用默认值
    const now = Date.now()
    completeTime.value = new Date(now).toLocaleString('zh-CN')
    processHash.value = securityUtils.generateSimpleHash(JSON.stringify(result) + now)
    deviceFingerprint.value = securityUtils.generateDeviceFingerprint()
    formattedDeviceFingerprint.value = securityUtils.formatDeviceFingerprint(deviceFingerprint.value)
  }
}

// 保存历史记录
const saveHistoryRecord = (data, result) => {
  try {
    const historyRecord = {
      functionType: data.functionType,
      functionName: data.functionName,
      projectName: data.projectName || '抽签项目',
      originalData: data,
      resultItems: resultItems.value,
      resultGroups: resultGroups.value,
      resultAssignments: resultAssignments.value,
      decisionAnswer: resultAnswer.value,
      timestamp: Date.now(),
      // 添加处理时生成的安全信息
      processTime: completeTime.value,
      processHash: processHash.value,
      deviceFingerprint: deviceFingerprint.value,
      formattedDeviceFingerprint: formattedDeviceFingerprint.value
    }
    
    const saveResult = historyUtils.saveHistoryRecord(historyRecord)
    if (!saveResult.success) {
      console.error('保存历史记录失败:', saveResult.error)
    }
  } catch (error) {
    console.error('保存历史记录异常:', error)
  }
}

// 模拟处理数据
const processDataSimulation = async (data) => {
  try {
    // 模拟处理进度
    const interval = setInterval(() => {
      if (progress.value < 90) {
        progress.value += 10
      } else {
        clearInterval(interval)
      }
    }, 200)
    
    let result = {}
    
    // 根据功能类型处理数据
    switch (data.functionType) {
      case 'random-draw':
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        if (data.drawType === 'number') {
          // 数字抽签
          const numberItems = Array.from(
            { length: data.numberRange.max - data.numberRange.min + 1 }, 
            (_, i) => data.numberRange.min + i
          )
          resultItems.value = randomUtils.randomSelect(numberItems, data.drawCount)
          result = { items: resultItems.value }
        } else {
          // 名单抽签
          resultItems.value = randomUtils.randomSelect(data.nameList, data.drawCount)
          result = { items: resultItems.value }
        }
        break
        
      case 'smart-group':
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        if (data.groupMode === 'count') {
          resultGroups.value = randomUtils.smartGroup(data.nameList, data.groupCount, null)
        } else {
          resultGroups.value = randomUtils.smartGroup(data.nameList, null, data.groupSize)
        }
        result = { groups: resultGroups.value }
        break
        
      case 'fair-divide':
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const assignments = randomUtils.fairDivide(data.nameList, data.taskList)
        resultAssignments.value = Object.keys(assignments).map(person => ({
          person: person,
          tasks: assignments[person] || []
        }))
        result = { assignments: resultAssignments.value }
        break
        
      case 'random-sort':
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        resultItems.value = randomUtils.randomSort(data.nameList)
        result = { items: resultItems.value }
        break
        
      case 'fun-decision':
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        resultAnswer.value = randomUtils.randomSelect(data.customOptions, 1)[0]
        result = { answer: resultAnswer.value }
        break
    }
    
    // 生成处理安全信息
    generateProcessSecurityInfo(data, result)
    
    // 保存历史记录
    saveHistoryRecord(data, result)
    
    // 完成处理
    progress.value = 100
    setTimeout(() => {
      processing.value = false
    }, 300)
  } catch (error) {
    ElMessage.error('数据处理失败: ' + error.message)
    console.error('数据处理错误:', error)
  }
}

// 查看结果
const viewResult = () => {
  // 构建包含处理结果的数据对象
  const resultData = {
    ...processData.value,
    resultItems: resultItems.value,
    resultGroups: resultGroups.value,
    resultAssignments: resultAssignments.value,
    decisionAnswer: resultAnswer.value,
    // 添加处理时生成的安全信息
    processTime: completeTime.value,
    processHash: processHash.value,
    deviceFingerprint: deviceFingerprint.value,
    formattedDeviceFingerprint: formattedDeviceFingerprint.value,
    verificationCode: verificationCode.value
  };
  
  router.push({
    name: 'Result',
    params: {
      id: 'sample-id'
    },
    query: {
      data: JSON.stringify(resultData)
    }
  })
}

// 返回上一页
const goBack = () => {
  router.go(-1)
}

onMounted(() => {
  // 获取传递的参数
  const data = getProcessData()
  
  if (data) {
    processData.value = data
    // 开始处理数据
    processDataSimulation(data)
  } else {
    // 如果没有数据，直接跳转回上一页
    setTimeout(() => {
      router.back()
    }, 2000)
  }
})
</script>

<style lang="scss" scoped>
.process {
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

.process-card {
  max-width: 1000px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  
  .header-section {
    .card-title {
      margin: 0;
      color: var(--gray-1);
      text-align: center;
    }
  }
}

.process-content {
  .process-animation {
    .spinner {
      border-color: rgba(255, 107, 74, 0.3);
      border-top-color: var(--primary-color);
    }
    
    .process-text {
      color: var(--gray-1);
    }
    
    :deep(.el-progress-bar) {
      border-radius: var(--border-radius-full);
    }
    
    :deep(.el-progress-bar__outer) {
      background-color: var(--gray-6);
      border-radius: var(--border-radius-full);
    }
    
    :deep(.el-progress-bar__inner) {
      background-color: var(--primary-color);
      border-radius: var(--border-radius-full);
    }
  }
  
  .security-info {
    background: var(--card-background);
    
    .section-title {
      margin: 0 0 var(--spacing-lg) 0;
      color: var(--gray-1);
    }
    
    .info-grid {
      .info-item {
        strong {
          color: var(--gray-1);
        }
        
        span {
          color: var(--primary-color);
          font-family: monospace;
          word-break: break-all;
          text-align: right;
        }
      }
    }
  }
  
  .result-section {
    .section-title {
      margin: 0 0 var(--spacing-lg) 0;
      color: var(--gray-1);
    }
    
    .result-list {
      .result-item {
        min-width: 60px;
        min-height: 60px;
        border: none;
        box-shadow: var(--box-shadow-sm);
        
        &.ordered {
          .order-number {
            min-width: 30px;
          }
        }
      }
    }
    
    .group-list {
      .group-item {
        border: none;
        box-shadow: var(--box-shadow-sm);
        
        .group-title {
          margin: 0 0 var(--spacing-sm) 0;
          color: var(--gray-1);
        }
        
        .group-members {
          .member-item {
            background: var(--gray-6);
          }
        }
      }
    }
    
    .assignment-list {
      .assignment-item {
        border: none;
        box-shadow: var(--box-shadow-sm);
        
        .assignment-title {
          margin: 0 0 var(--spacing-sm) 0;
          color: var(--gray-1);
        }
        
        .assignment-tasks {
          .task-item {
            background: var(--gray-6);
          }
        }
      }
    }
    
    .decision-answer {
      border: none;
      box-shadow: var(--box-shadow-sm);
      
      .answer-content {
        color: var(--primary-color);
      }
    }
    
    .decision-options {
      .option-item {
        border: none;
        box-shadow: var(--box-shadow-sm);
      }
    }
  }
  
  .result-actions {
    .btn {
      min-width: 160px;
    }
  }
}

@media (max-width: 768px) {
  .process-card {
    margin: 0 var(--spacing-base);
  }
  
  .security-info {
    .info-grid {
      grid-template-columns: 1fr;
    }
  }
  
  .result-actions {
    flex-direction: column;
    
    .btn {
      width: 100%;
    }
  }
}
</style>
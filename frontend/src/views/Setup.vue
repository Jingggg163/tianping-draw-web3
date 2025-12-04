<template>
  <div class="setup min-h-screen">
    <header class="header">
      <div class="page-container">
        <el-page-header @back="goBack">
          <template #content>
            <span class="title text-xl font-semibold">{{ functionConfig.title }}</span>
          </template>
        </el-page-header>
      </div>
    </header>

    <main class="main">
      <div class="page-container">
        <div class="card setup-card">
          <div class="header-section text-center mb-xl">
            <h2 class="card-title text-xxl font-bold">{{ functionConfig.title }}</h2>
            <p class="card-description text-gray-3 mt-xs">{{ functionConfig.description }}</p>
          </div>
          
          <div class="setup-form">
            <!-- 项目名称 -->
            <div class="form-section mb-xl">
              <h3 class="section-title text-xl font-semibold mb-md">项目信息</h3>
              <div class="form-item">
                <label class="form-label text-base font-medium mb-xs">项目名称</label>
                <el-input
                  v-model="formData.projectName"
                  placeholder="请输入项目名称"
                  clearable
                  class="form-control"
                />
              </div>
            </div>
            
            <!-- 随机抽签 -->
            <div class="form-section mb-xl" v-if="functionType === 'random-draw'">
              <h3 class="section-title text-xl font-semibold mb-md">抽签设置</h3>
              
              <div class="form-item mb-lg">
                <label class="form-label text-base font-medium mb-xs">抽签类型</label>
                <el-radio-group v-model="formData.drawType" class="radio-group">
                  <el-radio label="number" class="radio-option">数字抽签</el-radio>
                  <el-radio label="name" class="radio-option">名单抽签</el-radio>
                </el-radio-group>
              </div>
              
              <div class="form-item mb-lg" v-if="formData.drawType === 'number'">
                <label class="form-label text-base font-medium mb-xs">数字范围</label>
                <div class="number-range flex items-center gap-base">
                  <el-input-number 
                    v-model="formData.minNumber" 
                    :min="1" 
                    :max="formData.maxNumber - 1" 
                    class="form-control"
                  />
                  <span class="separator text-gray-3">至</span>
                  <el-input-number 
                    v-model="formData.maxNumber" 
                    :min="formData.minNumber + 1" 
                    :max="10000" 
                    class="form-control"
                  />
                </div>
              </div>
              
              <div class="form-item mb-lg" v-else>
                <label class="form-label text-base font-medium mb-xs">名单列表</label>
                <el-input
                  v-model="formData.nameList"
                  type="textarea"
                  :rows="5"
                  placeholder="请输入名单，每行一个&#10;例如：&#10;张三&#10;李四&#10;王五"
                  class="form-control"
                />
              </div>
              
              <div class="form-item">
                <label class="form-label text-base font-medium mb-xs">抽取数量</label>
                <el-input-number 
                  v-model="formData.drawCount" 
                  :min="1" 
                  :max="formData.drawType === 'number' ? (formData.maxNumber - formData.minNumber + 1) : (formData.nameList ? formData.nameList.split('\n').filter(n => n.trim()).length : 100)"
                  class="form-control"
                />
              </div>
            </div>
            
            <!-- 智能分组 -->
            <div class="form-section mb-xl" v-else-if="functionType === 'smart-group'">
              <h3 class="section-title text-xl font-semibold mb-md">分组设置</h3>
              
              <div class="form-item mb-lg">
                <label class="form-label text-base font-medium mb-xs">人员名单</label>
                <el-input
                  v-model="formData.nameList"
                  type="textarea"
                  :rows="5"
                  placeholder="请输入人员名单，每行一个&#10;例如：&#10;张三&#10;李四&#10;王五"
                  class="form-control"
                />
              </div>
              
              <div class="form-item mb-lg">
                <label class="form-label text-base font-medium mb-xs">分组方式</label>
                <el-radio-group v-model="formData.groupMode" class="radio-group">
                  <el-radio label="count" class="radio-option">指定组数</el-radio>
                  <el-radio label="size" class="radio-option">指定每组人数</el-radio>
                </el-radio-group>
              </div>
              
              <div class="form-item mb-lg" v-if="formData.groupMode === 'count'">
                <label class="form-label text-base font-medium mb-xs">分组数量</label>
                <el-input-number 
                  v-model="formData.groupCount" 
                  :min="2" 
                  :max="20" 
                  class="form-control"
                />
              </div>
              
              <div class="form-item mb-lg" v-else>
                <label class="form-label text-base font-medium mb-xs">每组人数</label>
                <el-input-number 
                  v-model="formData.groupSize" 
                  :min="2" 
                  :max="50" 
                  class="form-control"
                />
              </div>
            </div>
            
            <!-- 公平分工 -->
            <div class="form-section mb-xl" v-else-if="functionType === 'fair-divide'">
              <h3 class="section-title text-xl font-semibold mb-md">分工设置</h3>
              
              <div class="form-item mb-lg">
                <label class="form-label text-base font-medium mb-xs">人员名单</label>
                <el-input
                  v-model="formData.nameList"
                  type="textarea"
                  :rows="5"
                  placeholder="请输入人员名单，每行一个&#10;例如：&#10;张三&#10;李四&#10;王五"
                  class="form-control"
                />
              </div>
              
              <div class="form-item mb-lg">
                <label class="form-label text-base font-medium mb-xs">任务清单</label>
                <el-input
                  v-model="formData.taskList"
                  type="textarea"
                  :rows="5"
                  placeholder="请输入任务清单，每行一个&#10;例如：&#10;任务一&#10;任务二&#10;任务三"
                  class="form-control"
                />
              </div>
              
              <div class="form-item">
                <label class="form-label text-base font-medium mb-xs">抽签次数</label>
                <el-input-number 
                  v-model="formData.drawCount" 
                  :min="1" 
                  :max="10" 
                  class="form-control"
                />
              </div>
            </div>
            
            <!-- 随机排序 -->
            <div class="form-section mb-xl" v-else-if="functionType === 'random-sort'">
              <h3 class="section-title text-xl font-semibold mb-md">排序设置</h3>
              
              <div class="form-item">
                <label class="form-label text-base font-medium mb-xs">人员名单</label>
                <el-input
                  v-model="formData.itemList"
                  type="textarea"
                  :rows="5"
                  placeholder="请输入人员名单，每行一个&#10;例如：&#10;张三&#10;李四&#10;王五"
                  class="form-control"
                />
              </div>
            </div>
            
            <!-- 趣味决策 -->
            <div class="form-section mb-xl" v-else-if="functionType === 'fun-decision'">
              <h3 class="section-title text-xl font-semibold mb-md">决策设置</h3>
              
              <div class="form-item mb-lg">
                <label class="form-label text-base font-medium mb-xs">问题</label>
                <el-input
                  v-model="formData.customQuestion"
                  placeholder="请输入问题，例如：今天吃什么？"
                  class="form-control"
                />
              </div>
              
              <div class="form-item mb-lg">
                <label class="form-label text-base font-medium mb-xs">选项列表</label>
                <el-input
                  v-model="formData.customOptions"
                  type="textarea"
                  :rows="5"
                  placeholder="请输入选项，每行一个&#10;例如：&#10;火锅&#10;烧烤&#10;日料"
                  class="form-control"
                />
              </div>
              
              <div class="form-item">
                <label class="form-label text-base font-medium mb-xs">抽签次数</label>
                <el-input-number 
                  v-model="formData.drawCount" 
                  :min="1" 
                  :max="10" 
                  class="form-control"
                />
              </div>
            </div>
            
            <!-- 操作按钮 -->
            <div class="form-actions flex justify-center gap-lg mt-xl">
              <el-button @click="goBack" class="btn btn-secondary">返回</el-button>
              <el-button type="primary" @click="startProcess" :disabled="!isFormValid" class="btn btn-primary">开始处理</el-button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()

const functionType = computed(() => route.params.functionType)
const processing = ref(false)

// 功能配置
const functionConfigs = {
  'random-draw': {
    title: '随机抽签',
    description: '从名单中随机抽取指定数量的结果'
  },
  'smart-group': {
    title: '智能分组',
    description: '将人员智能分配到不同组中'
  },
  'fair-divide': {
    title: '公平分工',
    description: '将任务公平地分配给参与者'
  },
  'random-sort': {
    title: '随机排序',
    description: '对列表进行随机排序'
  },
  'fun-decision': {
    title: '趣味决策',
    description: '提供娱乐性质的随机决策功能'
  }
}

const functionConfig = computed(() => functionConfigs[functionType.value] || {})

// 表单验证状态
const isFormValid = computed(() => {
  // 检查项目名称
  if (!formData.value.projectName.trim()) {
    return false
  }
  
  switch (functionType.value) {
    case 'random-draw':
      if (formData.value.drawType === 'number') {
        return formData.value.minNumber < formData.value.maxNumber && formData.value.drawCount >= 1
      } else {
        return formData.value.nameList.trim() && formData.value.drawCount >= 1
      }
      
    case 'smart-group':
      if (!formData.value.nameList.trim()) {
        return false
      }
      
      const nameCount = formData.value.nameList.split('\n').filter(name => name.trim()).length
      if (formData.value.groupMode === 'count') {
        return formData.value.groupCount >= 2 && formData.value.groupCount <= nameCount
      } else {
        return formData.value.groupSize >= 2 && formData.value.groupSize <= nameCount
      }
      
    case 'fair-divide':
      return formData.value.nameList.trim() && formData.value.taskList.trim()
      
    case 'random-sort':
      return formData.value.itemList.trim()
      
    case 'fun-decision':
      return formData.value.customQuestion.trim() && formData.value.customOptions.filter(opt => opt.trim()).length >= 2
      
    default:
      return false
  }
})

// 表单数据
const formData = ref({
  // 项目名称
  projectName: '',
  
  // 随机抽签
  drawType: 'number',
  minNumber: 1,
  maxNumber: 100,
  drawCount: 1,
  nameList: '',
  
  // 智能分组
  groupMode: 'count',
  groupCount: 2,
  groupSize: 3,
  
  // 公平分工
  taskList: '',
  
  // 随机排序
  itemList: '',
  
  // 趣味决策
  customQuestion: '今天要不要摸鱼？',
  customOptions: ['是', '否']
})

// 添加选项
const addOption = () => {
  formData.value.customOptions.push('')
}

// 删除选项
const removeOption = (index) => {
  formData.value.customOptions.splice(index, 1)
}

// 表单验证
const validateForm = () => {
  // 检查项目名称
  if (!formData.value.projectName.trim()) {
    ElMessage.warning('请输入项目名称')
    return false
  }
  
  switch (functionType.value) {
    case 'random-draw':
      if (formData.value.drawType === 'number') {
        if (formData.value.minNumber >= formData.value.maxNumber) {
          ElMessage.warning('最小数字必须小于最大数字')
          return false
        }
      } else {
        if (!formData.value.nameList.trim()) {
          ElMessage.warning('请输入名单列表')
          return false
        }
      }
      if (formData.value.drawCount < 1) {
        ElMessage.warning('抽取数量必须大于0')
        return false
      }
      break
      
    case 'smart-group':
      if (!formData.value.nameList.trim()) {
        ElMessage.warning('请输入人员名单')
        return false
      }
      
      const nameCount = formData.value.nameList.split('\n').filter(name => name.trim()).length
      if (formData.value.groupMode === 'count') {
        if (formData.value.groupCount < 2) {
          ElMessage.warning('分组数量必须至少为2')
          return false
        }
        if (formData.value.groupCount > nameCount) {
          ElMessage.warning('分组数量不能超过人员总数')
          return false
        }
      } else {
        if (formData.value.groupSize < 2) {
          ElMessage.warning('每组人数必须至少为2')
          return false
        }
        if (formData.value.groupSize > nameCount) {
          ElMessage.warning('每组人数不能超过人员总数')
          return false
        }
      }
      break
      
    case 'fair-divide':
      if (!formData.value.nameList.trim()) {
        ElMessage.warning('请输入人员名单')
        return false
      }
      if (!formData.value.taskList.trim()) {
        ElMessage.warning('请输入任务清单')
        return false
      }
      break
      
    case 'random-sort':
      if (!formData.value.itemList.trim()) {
        ElMessage.warning('请输入项目列表')
        return false
      }
      break
      
    case 'fun-decision':
      if (!formData.value.customQuestion.trim()) {
        ElMessage.warning('请输入决策问题')
        return false
      }
      if (formData.value.customOptions.filter(opt => opt.trim()).length < 2) {
        ElMessage.warning('至少需要2个选项')
        return false
      }
      break
  }
  
  return true
}

// 准备处理数据
const prepareProcessData = () => {
  const data = {
    functionType: functionType.value,
    functionName: functionConfig.value.title,
    projectName: formData.value.projectName
  }
  
  switch (functionType.value) {
    case 'random-draw':
      data.drawType = formData.value.drawType
      if (formData.value.drawType === 'number') {
        data.numberRange = {
          min: formData.value.minNumber,
          max: formData.value.maxNumber
        }
        data.drawCount = formData.value.drawCount
      } else {
        data.nameList = formData.value.nameList ? formData.value.nameList.split('\n').filter(name => name.trim()) : []
        data.drawCount = formData.value.drawCount
      }
      break
      
    case 'smart-group':
      data.nameList = formData.value.nameList ? formData.value.nameList.split('\n').filter(name => name.trim()) : []
      data.groupMode = formData.value.groupMode
      data.groupCount = formData.value.groupCount
      data.groupSize = formData.value.groupSize
      break
      
    case 'fair-divide':
      data.taskList = formData.value.taskList ? formData.value.taskList.split('\n').filter(task => task.trim()) : []
      data.nameList = formData.value.nameList ? formData.value.nameList.split('\n').filter(name => name.trim()) : []
      break
      
    case 'random-sort':
      data.nameList = formData.value.itemList ? formData.value.itemList.split('\n').filter(item => item.trim()) : []
      break
      
    case 'fun-decision':
      data.customQuestion = formData.value.customQuestion
      data.customOptions = formData.value.customOptions.filter(option => option.trim())
      break
  }
  
  return data
}

// 开始处理
const startProcess = async () => {
  processing.value = true
  
  try {
    // 验证表单
    if (!validateForm()) {
      processing.value = false
      return
    }
    
    // 准备处理数据
    const processData = prepareProcessData()
    
    // 跳转到处理页面并传递数据
    router.push({
      name: 'Process',
      params: {
        functionType: functionType.value
      },
      query: {
        data: JSON.stringify(processData)
      }
    })
  } catch (error) {
    ElMessage.error('处理失败: ' + error.message)
  } finally {
    processing.value = false
  }
}

// 返回上一页
const goBack = () => {
  router.go(-1)
}

onMounted(() => {
  // 可以在这里添加初始化逻辑
})
</script>

<style lang="scss" scoped>
.setup {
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

.setup-card {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  
  .header-section {
    .card-title {
      margin: 0;
      color: var(--gray-1);
      text-align: center;
    }
    
    .card-description {
      margin: 0;
      text-align: center;
    }
  }
}

.setup-form {
  .form-section {
    .section-title {
      margin: 0 0 var(--spacing-lg) 0;
      color: var(--gray-1);
    }
    
    .form-item {
      margin-bottom: var(--spacing-lg);
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .form-label {
        display: block;
        color: var(--gray-1);
      }
      
      :deep(.el-input__wrapper) {
        border-radius: var(--border-radius-md);
      }
      
      :deep(.el-textarea__inner) {
        border-radius: var(--border-radius-md);
      }
      
      :deep(.el-radio-group) {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-sm);
      }
      
      :deep(.el-radio) {
        margin-right: 0;
      }
    }
    
    .number-range {
      .separator {
        margin: 0 var(--spacing-sm);
      }
    }
  }
  
  .form-actions {
    .btn {
      min-width: 120px;
    }
  }
}

@media (max-width: 768px) {
  .setup-card {
    margin: 0 var(--spacing-base);
  }
  
  .form-actions {
    flex-direction: column;
    
    .btn {
      width: 100%;
    }
  }
}
</style>
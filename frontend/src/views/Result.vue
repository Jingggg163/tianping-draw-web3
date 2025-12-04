<template>
  <div class="result min-h-screen">
    <header class="header">
      <div class="page-container">
        <el-page-header @back="goHome">
          <template #content>
            <span class="title text-xl font-semibold">{{ resultData.functionName }}结果</span>
          </template>
        </el-page-header>
      </div>
    </header>

    <main class="main">
      <div class="page-container">
        <div class="card result-card">
          <div class="header-section text-center mb-xl">
            <h2 class="card-title text-xxl font-bold">{{ resultData.functionName }}结果</h2>
          </div>
          
          <div class="result-content">
            <!-- 时间和安全信息 -->
            <div class="security-info card mb-xl">
              <h3 class="section-title text-xl font-semibold mb-lg">🔒 安全信息</h3>
              <div class="info-grid grid grid-cols-1 md:grid-cols-2 gap-md">
                <div class="info-item flex justify-between py-xs">
                  <strong class="text-gray-1">项目名称:</strong>
                  <span class="text-primary font-medium">{{ resultData.projectName || '抽签项目' }}</span>
                </div>
                <div class="info-item flex justify-between py-xs">
                  <strong class="text-gray-1">时间戳:</strong>
                  <span class="text-primary font-medium">{{ timestamp }}</span>
                </div>
                <div class="info-item flex justify-between py-xs">
                  <strong class="text-gray-1">哈希值:</strong>
                  <span class="text-primary font-medium">{{ resultHash }}</span>
                </div>
                <div class="info-item flex justify-between py-xs">
                  <strong class="text-gray-1">验证码:</strong>
                  <span class="text-primary font-medium">{{ verificationCode }}</span>
                </div>
                <div class="info-item flex justify-between py-xs">
                  <strong class="text-gray-1">设备指纹:</strong>
                  <span class="text-primary font-medium">{{ formattedDeviceFingerprint }}</span>
                </div>
              </div>
              
              <div class="transparency-toggle mt-lg text-center">
                <el-button 
                  type="primary" 
                  @click="toggleTransparencyDetails" 
                  size="small"
                  class="btn btn-primary btn-sm"
                >
                  {{ showTransparencyDetails ? '隐藏透明度详情' : '查看透明度详情' }}
                </el-button>
              </div>
            </div>
            
            <!-- 透明度详情 -->
            <div v-show="showTransparencyDetails" class="transparency-details card mb-xl">
              <h3 class="section-title text-xl font-semibold mb-lg">👁️ 透明度详情</h3>
              
              <!-- 基础信息 -->
              <div class="debug-item flex py-xs">
                <strong class="debug-label text-gray-1 w-24 flex-shrink-0">功能类型:</strong>
                <span class="debug-value text-primary font-medium">{{ resultData.functionType || '未知' }}</span>
              </div>
              
              <!-- 根据功能类型显示不同的详细信息 -->
              <!-- 随机抽签功能 -->
              <div v-if="(resultData.functionType || resultData.originalData?.functionType) === 'random-draw'">
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">项目名称:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultData.projectName || resultData.originalData?.projectName || '未设置' }}</span>
                </div>
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">抽签类型:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.drawType || resultData.originalData?.drawType) === 'number' ? '数字范围' : (resultData.drawType || resultData.originalData?.drawType) === 'name' ? '参与者名单' : '未知' }}</span>
                </div>
                <div class="debug-item flex py-xs" v-if="(resultData.drawType || resultData.originalData?.drawType) === 'number' && (resultData.numberRange || resultData.originalData?.numberRange)">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">数字范围:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.numberRange || resultData.originalData?.numberRange)?.min }} - {{ (resultData.numberRange || resultData.originalData?.numberRange)?.max }}</span>
                </div>
                <div class="debug-item flex py-xs" v-if="(resultData.drawType || resultData.originalData?.drawType) === 'name' && (resultData.nameList || resultData.originalData?.nameList)">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">参与者名单:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.nameList || resultData.originalData?.nameList)?.join('、') }}</span>
                </div>
                
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">抽取数量:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultData.drawCount || resultData.originalData?.drawCount }}</span>
                </div>
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">抽签结果:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultItems && resultItems.length > 0 ? resultItems.join('、') : '暂无结果' }}</span>
                </div>
              </div>
              
              <!-- 智能分组功能 -->
              <div v-else-if="(resultData.functionType || resultData.originalData?.functionType) === 'smart-group'">
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">项目名称:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultData.projectName || resultData.originalData?.projectName || '未设置' }}</span>
                </div>
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">分组方式:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.groupMode || resultData.originalData?.groupMode) === 'count' ? '指定组数' : (resultData.groupMode || resultData.originalData?.groupMode) === 'size' ? '指定每组人数' : '未知' }}</span>
                </div>
                <div class="debug-item flex py-xs" v-if="resultData.nameList || resultData.originalData?.nameList">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">参与者名单:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.nameList || resultData.originalData?.nameList)?.join('、') }}</span>
                </div>
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">分组参数:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.groupMode || resultData.originalData?.groupMode) === 'count' ? `分组数量: ${resultData.groupCount || resultData.originalData?.groupCount}` : `每组人数: ${resultData.groupSize || resultData.originalData?.groupSize}` }}</span>
                </div>
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">分组结果:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultGroups?.length) || 0 }}组</span>
                </div>
                <div class="debug-item py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">分组详情:</strong>
                  <div class="debug-value group-details mt-xs">
                    <div v-if="resultGroups && resultGroups.length > 0">
                      <div v-for="(group, index) in resultGroups" :key="index" class="group-detail-item flex py-xs">
                        <span class="group-name text-primary font-medium mr-sm">第{{ index + 1 }}组：</span>
                        <span class="group-members">{{ group && group.length ? group.join('、') : '' }}</span>
                      </div>
                    </div>
                    <div v-else>
                      <span class="debug-empty text-gray-3">暂无分组数据</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 公平分工功能 -->
              <div v-else-if="(resultData.functionType || resultData.originalData?.functionType) === 'fair-divide'">
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">项目名称:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultData.projectName || resultData.originalData?.projectName || '未设置' }}</span>
                </div>
                <div class="debug-item flex py-xs" v-if="resultData.nameList || resultData.originalData?.nameList">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">参与者名单:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.nameList || resultData.originalData?.nameList)?.join('、') }}</span>
                </div>
                <div class="debug-item flex py-xs" v-if="resultData.taskList || resultData.originalData?.taskList">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">任务清单:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.taskList || resultData.originalData?.taskList)?.join('、') }}</span>
                </div>
                <div class="debug-item py-xs" v-if="resultAssignments && resultAssignments.length > 0">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">分配结果:</strong>
                  <div class="debug-value assignment-details mt-xs">
                    <div v-for="(assignment, index) in resultAssignments" :key="index" class="assignment-detail-item flex py-xs">
                      <span class="person-name text-primary font-medium mr-sm">{{ assignment.person }}：</span>
                      <span class="assigned-tasks">{{ assignment.tasks && assignment.tasks.length ? assignment.tasks.join('、') : '无任务' }}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 随机排序功能 -->
              <div v-else-if="(resultData.functionType || resultData.originalData?.functionType) === 'random-sort'">
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">项目名称:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultData.projectName || resultData.originalData?.projectName || '未设置' }}</span>
                </div>
                <div class="debug-item flex py-xs" v-if="resultData.nameList || resultData.originalData?.nameList">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">参与者名单:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.nameList || resultData.originalData?.nameList)?.join('、') }}</span>
                </div>
                <div class="debug-item py-xs" v-if="resultItems && resultItems.length > 0">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">排序结果:</strong>
                  <div class="debug-value sort-details mt-xs">
                    <div v-for="(item, index) in resultItems" :key="index" class="sort-detail-item flex py-xs">
                      <span class="sort-index text-primary font-medium mr-sm">{{ index + 1 }}.</span>
                      <span class="sort-item">{{ item }}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 趣味决策功能 -->
              <div v-else-if="(resultData.functionType || resultData.originalData?.functionType) === 'fun-decision'">
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">项目名称:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultData.projectName || resultData.originalData?.projectName || '未设置' }}</span>
                </div>
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">问题描述:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultData.customQuestion || resultData.originalData?.customQuestion }}</span>
                </div>
                <div class="debug-item flex py-xs" v-if="resultData.customOptions || resultData.originalData?.customOptions">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">选项列表:</strong>
                  <span class="debug-value text-primary font-medium">{{ (resultData.customOptions || resultData.originalData?.customOptions)?.join('、') }}</span>
                </div>
                <div class="debug-item flex py-xs">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">抽签次数:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultData.drawCount || resultData.originalData?.drawCount }}</span>
                </div>
                <div class="debug-item flex py-xs" v-if="resultAnswer">
                  <strong class="debug-label text-gray-1 w-24 flex-shrink-0">决策结果:</strong>
                  <span class="debug-value text-primary font-medium">{{ resultAnswer }}</span>
                </div>
              </div>
              
              <!-- 数据状态信息 -->
              <div class="debug-item flex py-xs">
                <strong class="debug-label text-gray-1 w-24 flex-shrink-0">原始数据状态:</strong>
                <span class="debug-value text-primary font-medium">{{ resultData.originalData ? '已加载' : '未加载' }}</span>
              </div>
              <div class="debug-item flex py-xs" v-if="resultData.originalData">
                <strong class="debug-label text-gray-1 w-24 flex-shrink-0">数据完整性:</strong>
                <span class="debug-value text-primary font-medium">{{ resultData.originalData?.projectName ? '完整' : '不完整' }}</span>
              </div>
            </div>
            
            <!-- 随机抽签结果 -->
            <div v-if="(resultData.functionType || resultData.originalData?.functionType) === 'random-draw'" class="result-section mb-xl">
              <h3 class="section-title text-xl font-semibold mb-lg">🎲 抽签详情</h3>
              <div class="result-info card mb-lg">
                <p class="mb-xs"><strong>抽签类型：</strong>{{ (resultData.drawType || resultData.originalData?.drawType) === 'number' ? '数字抽签' : '名单抽签' }}</p>
                <p class="mb-xs" v-if="(resultData.drawType || resultData.originalData?.drawType) === 'number' && (resultData.originalData?.numberRange || resultData.numberRange)">
                  <strong>数字范围：</strong>{{ (resultData.originalData?.numberRange || resultData.numberRange)?.min }} - {{ (resultData.originalData?.numberRange || resultData.numberRange)?.max }}
                </p>
                <p class="mb-xs" v-else-if="(resultData.drawType || resultData.originalData?.drawType) === 'name' && (resultData.originalData?.nameList || resultData.nameList)">
                  <strong>参与者名单：</strong>{{ (resultData.originalData?.nameList || resultData.nameList)?.join('、') }}
                </p>
                <p class="mb-xs"><strong>抽取数量：</strong>{{ resultData.originalData?.drawCount || resultData.drawCount }}</p>
              </div>
              
              <h3 class="section-title text-xl font-semibold mb-lg">🎯 抽签结果</h3>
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
            <div v-else-if="(resultData.functionType || resultData.originalData?.functionType) === 'smart-group'" class="result-section mb-xl">
              <h3 class="section-title text-xl font-semibold mb-lg">👥 分组详情</h3>
              <div class="result-info card mb-lg">
                <p class="mb-xs"><strong>分组方式：</strong>{{ (resultData.originalData?.groupMode || resultData.groupMode) === 'count' ? `分为 ${(resultData.originalData?.groupCount || resultData.groupCount)} 组` : `每组 ${(resultData.originalData?.groupSize || resultData.groupSize)} 人` }}</p>
                <p class="mb-xs" v-if="resultData.originalData?.nameList || resultData.nameList"><strong>参与者名单：</strong>{{ (resultData.originalData?.nameList || resultData.nameList)?.join('、') }}</p>
              </div>
              
              <h3 class="section-title text-xl font-semibold mb-lg">🎯 分组结果</h3>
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
                      v-for="(member, memberIndex) in group" 
                      :key="memberIndex"
                    >
                      {{ member }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <!-- 公平分工结果 -->
            <div v-else-if="(resultData.functionType || resultData.originalData?.functionType) === 'fair-divide'" class="result-section mb-xl">
              <h3 class="section-title text-xl font-semibold mb-lg">📋 分工详情</h3>
              <div class="result-info card mb-lg">
                <p class="mb-xs" v-if="resultData.originalData?.nameList || resultData.nameList"><strong>参与者名单：</strong>{{ (resultData.originalData?.nameList || resultData.nameList)?.join('、') }}</p>
                <p class="mb-xs" v-if="resultData.originalData?.taskList || resultData.taskList"><strong>任务清单：</strong>{{ (resultData.originalData?.taskList || resultData.taskList)?.join('、') }}</p>
              </div>
              
              <h3 class="section-title text-xl font-semibold mb-lg">🎯 分工结果</h3>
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
                      v-for="(task, taskIndex) in assignment.tasks" 
                      :key="taskIndex"
                    >
                      {{ task }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <!-- 随机排序结果 -->
            <div v-else-if="(resultData.functionType || resultData.originalData?.functionType) === 'random-sort'" class="result-section mb-xl">
              <h3 class="section-title text-xl font-semibold mb-lg">🔀 排序详情</h3>
              <div class="result-info card mb-lg">
                <p class="mb-xs" v-if="resultData.originalData?.nameList || resultData.nameList"><strong>参与者名单：</strong>{{ (resultData.originalData?.nameList || resultData.nameList)?.join('、') }}</p>
              </div>
              
              <h3 class="section-title text-xl font-semibold mb-lg">🎯 排序结果</h3>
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
            <div v-else-if="(resultData.functionType || resultData.originalData?.functionType) === 'fun-decision'" class="result-section mb-xl">
              <h3 class="section-title text-xl font-semibold mb-lg">🎯 决策详情</h3>
              <div class="result-info card mb-lg">
                <p class="mb-xs"><strong>问题：</strong>{{ resultData.originalData?.customQuestion || resultData.customQuestion }}</p>
              </div>
              
              <h3 class="section-title text-xl font-semibold mb-lg">🎯 决策结果</h3>
              <div class="decision-answer card text-center py-xl mb-lg">
                <div class="answer-content text-xxl font-bold text-primary">{{ resultAnswer }}</div>
              </div>
              
              <h3 class="section-title text-xl font-semibold mb-lg">📋 选项列表</h3>
              <div class="decision-options flex flex-wrap gap-sm">
                <div 
                  class="option-item card py-sm px-base"
                  v-for="(option, index) in (resultData.originalData?.customOptions || resultData.customOptions)" 
                  :key="index"
                >
                  {{ option }}
                </div>
              </div>
            </div>
            
            <div class="result-actions flex justify-center gap-lg">
              <el-button type="primary" @click="goHome" class="btn btn-primary">回到主页</el-button>
              <el-button type="primary" @click="shareResult" class="btn btn-primary">分享结果</el-button>
            </div>
          </div>
        </div>
      </div>
    </main>
    
    <!-- 水印组件 -->
    <Watermark 
      :device-fingerprint="deviceFingerprint" 
      :show="true"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import randomUtils from '../utils/random'
import securityUtils from '../utils/security'
import Watermark from '../components/Watermark.vue'

const route = useRoute()
const router = useRouter()

// 结果数据
const resultData = ref({})
const resultItems = ref([])
const resultGroups = ref([])
const resultAssignments = ref([])
const resultAnswer = ref('')

// 安全信息
const timestamp = ref('')
const resultHash = ref('')
const verificationCode = ref('')
const deviceFingerprint = ref('')
const formattedDeviceFingerprint = ref('')

// 透明度详情显示状态
const showTransparencyDetails = ref(false)

// 获取结果数据
const getResultData = () => {
  try {
    // 检查是否有传递的数据
    if (!route.query || !route.query.data) {
      ElMessage.warning('未接收到结果数据')
      return null
    }
    
    // 解析传递的数据
    const data = JSON.parse(route.query.data)
    console.log('接收到的结果参数:', data)
    return data
  } catch (error) {
    ElMessage.error('结果数据解析失败: ' + error.message)
    console.error('结果数据解析错误:', error)
    return null
  }
}

// 生成安全信息
const generateSecurityInfo = (data, result) => {
  try {
    // 优先使用历史记录中保存的时间戳
    if (data.processTime) {
      timestamp.value = data.processTime
    } else {
      const now = Date.now()
      timestamp.value = new Date(now).toLocaleString('zh-CN')
    }
    
    // 优先使用历史记录中保存的设备指纹
    if (data.deviceFingerprint) {
      deviceFingerprint.value = data.deviceFingerprint
      formattedDeviceFingerprint.value = data.formattedDeviceFingerprint || securityUtils.formatDeviceFingerprint(data.deviceFingerprint)
    } else {
      deviceFingerprint.value = securityUtils.generateDeviceFingerprint()
      formattedDeviceFingerprint.value = securityUtils.formatDeviceFingerprint(deviceFingerprint.value)
    }
    
    // 优先使用历史记录中保存的哈希值
    if (data.processHash) {
      resultHash.value = data.processHash
    } else {
      const hashInput = JSON.stringify(result) + Date.now()
      resultHash.value = securityUtils.generateSimpleHash(hashInput)
    }
    
    // 优先使用历史记录中保存的验证码
    if (data.verificationCode) {
      verificationCode.value = data.verificationCode
    } else {
      const hashInput = JSON.stringify(result) + Date.now()
      verificationCode.value = securityUtils.generateVerificationCode(hashInput)
    }
  } catch (error) {
    console.error('生成安全信息失败:', error)
    
    // 使用默认值
    const now = Date.now()
    timestamp.value = new Date(now).toLocaleString('zh-CN')
    deviceFingerprint.value = securityUtils.generateDeviceFingerprint()
    formattedDeviceFingerprint.value = securityUtils.formatDeviceFingerprint(deviceFingerprint.value)
    resultHash.value = securityUtils.generateSimpleHash(JSON.stringify(result) + now)
    verificationCode.value = securityUtils.generateVerificationCode()
  }
}

// 显示历史记录中的结果
const displayHistoryResult = (data) => {
  try {
    // 根据功能类型显示历史记录中的结果
    switch (data.functionType) {
      case 'random-draw':
        // 显示历史记录中的抽签结果
        if (data.resultItems && data.resultItems.length > 0) {
          resultItems.value = data.resultItems
        } else {
          // 如果没有保存的结果，则重新生成（用于兼容旧版本数据）
          if (data.drawType === 'number' && data.numberRange) {
            const numberItems = Array.from(
              { length: data.numberRange.max - data.numberRange.min + 1 }, 
              (_, i) => data.numberRange.min + i
            )
            resultItems.value = randomUtils.randomSelect(numberItems, data.drawCount)
          } else if (data.nameList) {
            resultItems.value = randomUtils.randomSelect(data.nameList, data.drawCount)
          }
        }
        break
        
      case 'smart-group':
        // 显示历史记录中的分组结果
        if (data.resultGroups && data.resultGroups.length > 0) {
          resultGroups.value = data.resultGroups
        } else {
          // 如果没有保存的结果，则重新生成（用于兼容旧版本数据）
          if (data.groupMode === 'count') {
            resultGroups.value = randomUtils.smartGroup(data.nameList, data.groupCount, null)
          } else {
            resultGroups.value = randomUtils.smartGroup(data.nameList, null, data.groupSize)
          }
        }
        break
        
      case 'fair-divide':
        // 显示历史记录中的分工结果
        if (data.resultAssignments && data.resultAssignments.length > 0) {
          resultAssignments.value = data.resultAssignments
        } else {
          // 如果没有保存的结果，则重新生成（用于兼容旧版本数据）
          const assignments = randomUtils.fairDivide(data.nameList, data.taskList)
          resultAssignments.value = Object.keys(assignments).map(person => ({
            person: person,
            tasks: assignments[person] || []
          }))
        }
        break
        
      case 'random-sort':
        // 显示历史记录中的排序结果
        if (data.resultItems && data.resultItems.length > 0) {
          resultItems.value = data.resultItems
        } else {
          // 如果没有保存的结果，则重新生成（用于兼容旧版本数据）
          resultItems.value = randomUtils.randomSort(data.nameList)
        }
        break
        
      case 'fun-decision':
        // 显示历史记录中的决策结果
        if (data.decisionAnswer) {
          resultAnswer.value = data.decisionAnswer
        } else if (data.resultAnswer) {
          resultAnswer.value = data.resultAnswer
        } else {
          // 如果没有保存的结果，则重新生成（用于兼容旧版本数据）
          resultAnswer.value = randomUtils.randomSelect(data.customOptions, 1)[0]
        }
        break
    }
    
    // 生成安全信息
    const result = {
      items: resultItems.value,
      groups: resultGroups.value,
      assignments: resultAssignments.value,
      answer: resultAnswer.value
    }
    generateSecurityInfo(data, result)
  } catch (error) {
    ElMessage.error('结果显示失败: ' + error.message)
    console.error('结果显示错误:', error)
  }
}

// 分享结果
const shareResult = () => {
  ElMessage.success('分享功能已触发')
  // 在实际应用中，这里可以实现具体的分享逻辑
}

// 回到主页
const goHome = () => {
  router.push({ name: 'Home' })
}

// 切换透明度详情显示
const toggleTransparencyDetails = () => {
  showTransparencyDetails.value = !showTransparencyDetails.value
}

onMounted(() => {
  // 获取传递的参数
  const data = getResultData()
  
  if (data) {
    resultData.value = data
    // 显示历史记录中的结果
    displayHistoryResult(data)
  } else {
    // 如果没有数据，直接跳转回主页
    setTimeout(() => {
      goHome()
    }, 2000)
  }
})
</script>

<style lang="scss" scoped>
.result {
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

.result-card {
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

.result-content {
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
    
    .transparency-toggle {
      .btn {
        background: var(--primary-color);
        border-color: var(--primary-color);
        
        &:hover {
          background: var(--primary-dark);
          border-color: var(--primary-dark);
        }
      }
    }
  }
  
  // 透明度详情样式
  .transparency-details {
    background: var(--card-background);
    
    .section-title {
      margin: 0 0 var(--spacing-lg) 0;
      color: var(--primary-color);
    }
    
    .debug-item {
      .debug-label {
        color: var(--gray-1);
      }
      
      .debug-value {
        color: var(--primary-color);
        font-family: monospace;
        word-break: break-all;
      }
      
      .group-details,
      .assignment-details,
      .sort-details {
        .group-detail-item,
        .assignment-detail-item,
        .sort-detail-item {
          &:not(:last-child) {
            margin-bottom: var(--spacing-xs);
          }
        }
      }
    }
  }
  
  .result-section {
    .section-title {
      margin: 0 0 var(--spacing-lg) 0;
      color: var(--gray-1);
    }
    
    .result-info {
      background: var(--card-background);
      
      p {
        margin: 0;
        color: var(--gray-1);
        
        strong {
          color: var(--gray-1);
        }
      }
    }
    
    .result-list {
      .result-item {
        min-width: 60px;
        min-height: 60px;
        border: none;
        box-shadow: var(--box-shadow-sm);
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
    margin-top: var(--spacing-xl);
    
    .btn {
      min-width: 120px;
    }
  }
}

@media (max-width: 768px) {
  .result-card {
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
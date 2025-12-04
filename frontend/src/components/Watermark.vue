<template>
  <div class="watermark-overlay" v-if="showWatermark">
    <div 
      class="watermark-text" 
      v-for="(item, index) in watermarkItems" 
      :key="index"
      :style="{ left: item.x + 'px', top: item.y + 'px' }"
    >
      {{ watermarkContent }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import securityUtils from '../utils/security'

const props = defineProps({
  deviceFingerprint: {
    type: String,
    default: ''
  },
  show: {
    type: Boolean,
    default: true
  }
})

const watermarkItems = ref([])
const watermarkContent = ref('')
const showWatermark = ref(true)

// 格式化设备指纹
const formatDeviceFingerprint = (fingerprint) => {
  return securityUtils.formatDeviceFingerprint(fingerprint)
}

// 生成水印
const generateWatermark = () => {
  const fingerprint = props.deviceFingerprint
  if (!fingerprint) return

  const formattedFingerprint = formatDeviceFingerprint(fingerprint)
  
  // 获取屏幕信息
  const screenWidth = window.screen.width
  const screenHeight = window.screen.height
  
  // 水印配置
  const spacing = 30 // 间隔
  const textWidth = 120 // 估算文字宽度
  const textHeight = 20 // 估算文字高度
  
  // 考虑45度旋转后的实际占用空间
  const rotatedWidth = Math.sqrt(textWidth * textWidth + textHeight * textHeight)
  const rotatedHeight = rotatedWidth
  
  // 计算需要的水印数量
  const cols = Math.ceil(screenWidth / (rotatedWidth + spacing)) + 2
  const rows = Math.ceil(screenHeight / (rotatedHeight + spacing)) + 2
  
  // 生成水印位置数组
  const items = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * (rotatedWidth + spacing) - rotatedWidth / 2
      const y = row * (rotatedHeight + spacing) - rotatedHeight / 2
      
      items.push({
        x: x,
        y: y
      })
    }
  }
  
  watermarkItems.value = items
  watermarkContent.value = formattedFingerprint
}

// 窗口大小变化处理
const handleResize = () => {
  generateWatermark()
}

// 监听属性变化
watch(() => props.deviceFingerprint, (newVal) => {
  if (newVal) {
    generateWatermark()
  }
})

watch(() => props.show, (newVal) => {
  showWatermark.value = newVal
})

onMounted(() => {
  generateWatermark()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.watermark-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
  overflow: hidden;
}

.watermark-text {
  position: absolute;
  color: rgba(255, 165, 0, 0.15);
  font-size: 14px;
  font-weight: 500;
  transform: rotate(45deg);
  white-space: nowrap;
  user-select: none;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
</style>
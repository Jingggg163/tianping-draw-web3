// utils/random.js
/**
 * 随机算法工具函数
 * 提供各种随机生成和抽签功能
 */

class RandomUtils {
  constructor() {
    this.seed = Date.now()
  }

  // 设置随机种子
  setSeed(seed) {
    this.seed = seed
  }

  // 生成随机数
  random() {
    this.seed = (this.seed * 9301 + 49297) % 233280
    return this.seed / 233280
  }

  // 随机选择
  randomSelect(items, count = 1) {
    if (!Array.isArray(items) || items.length === 0) {
      return []
    }
    
    if (count >= items.length) {
      return this.shuffleArray([...items])
    }
    
    const shuffled = this.shuffleArray([...items])
    return shuffled.slice(0, count)
  }

  // 洗牌算法
  shuffleArray(array) {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(this.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  // 智能分组
  smartGroup(names, groupCount = null, groupSize = null) {
    if (!Array.isArray(names) || names.length === 0) {
      return []
    }
    
    const shuffledNames = this.shuffleArray([...names])
    
    if (groupCount) {
      // 按组数分组 - 使用均匀分配算法
      const groups = []
      const baseSize = Math.floor(names.length / groupCount)
      const remainder = names.length % groupCount
      
      let currentIndex = 0
      for (let i = 0; i < groupCount; i++) {
        // 前 remainder 组分配 baseSize+1 人，后面的组分配 baseSize 人
        const groupSize = i < remainder ? baseSize + 1 : baseSize
        const group = shuffledNames.slice(currentIndex, currentIndex + groupSize)
        if (group.length > 0) {
          groups.push(group)
        }
        currentIndex += groupSize
      }
      
      return groups
    } else if (groupSize) {
      // 按每组人数分组
      const groups = []
      for (let i = 0; i < names.length; i += groupSize) {
        groups.push(shuffledNames.slice(i, i + groupSize))
      }
      return groups
    } else {
      // 默认分成2组
      const mid = Math.ceil(names.length / 2)
      return [
        shuffledNames.slice(0, mid),
        shuffledNames.slice(mid)
      ]
    }
  }

  // 随机排序算法
  randomSort(items) {
    if (!Array.isArray(items) || items.length === 0) {
      return []
    }
    
    // 使用 Fisher-Yates 洗牌算法进行随机排序
    const shuffled = [...items]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(this.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    
    return shuffled
  }

  // 基础公平分工算法
  fairDivide(names, tasks) {
    console.log('基础公平分工开始:', {
      names: names?.length || 0,
      tasks: tasks?.length || 0
    })

    if (!Array.isArray(names) || !Array.isArray(tasks) || names.length === 0 || tasks.length === 0) {
      console.error('公平分工参数无效')
      return {}
    }

    const nameCount = names.length
    const taskCount = tasks.length
    
    let result = {}

    try {
      if (nameCount === taskCount) {
        // 场景1：人数 = 任务数
        result = this.handleEqualCountSimple(names, tasks)
      } else if (nameCount > taskCount) {
        // 场景2：人数 > 任务数
        result = this.handleMorePeopleThanTasksSimple(names, tasks)
      } else {
        // 场景3：人数 < 任务数
        result = this.handleMoreTasksThanPeopleSimple(names, tasks)
      }

      console.log('基础公平分工完成:', {
        resultKeys: Object.keys(result).length,
        totalAssignments: Object.values(result).reduce((sum, tasks) => sum + tasks.length, 0)
      })

      return result
    } catch (error) {
      console.error('基础公平分工失败，使用备用算法:', error)
      return this.fallbackFairDivide(names, tasks)
    }
  }

  // 处理人数等于任务数的情况（简化版）
  handleEqualCountSimple(names, tasks) {
    console.log('处理人数等于任务数的情况')
    
    const assignments = {}
    const shuffledNames = this.shuffleArray([...names])
    const shuffledTasks = this.shuffleArray([...tasks])
    
    for (let i = 0; i < shuffledNames.length; i++) {
      const member = shuffledNames[i]
      const task = shuffledTasks[i]
      assignments[member] = [task]
    }
    
    return assignments
  }

  // 处理人数大于任务数的情况（简化版）
  handleMorePeopleThanTasksSimple(names, tasks) {
    console.log('处理人数大于任务数的情况')
    
    const assignments = {}
    const shuffledNames = this.shuffleArray([...names])
    const shuffledTasks = this.shuffleArray([...tasks])
    
    // 计算每个任务需要的人数
    const peoplePerTask = Math.floor(names.length / tasks.length)
    const remainingPeople = names.length % tasks.length
    
    let nameIndex = 0
    
    for (let i = 0; i < shuffledTasks.length; i++) {
      const task = shuffledTasks[i]
      const peopleNeeded = peoplePerTask + (i < remainingPeople ? 1 : 0)
      
      assignments[task] = []
      for (let j = 0; j < peopleNeeded && nameIndex < shuffledNames.length; j++) {
        assignments[task].push(shuffledNames[nameIndex])
        nameIndex++
      }
    }
    
    // 重新组织为以人员为键的结构
    const personAssignments = {}
    shuffledNames.forEach(name => personAssignments[name] = [])
    
    Object.keys(assignments).forEach(task => {
      assignments[task].forEach(person => {
        personAssignments[person].push(task)
      })
    })
    
    return personAssignments
  }

  // 处理人数小于任务数的情况（简化版）
  handleMoreTasksThanPeopleSimple(names, tasks) {
    console.log('处理人数小于任务数的情况')
    
    const assignments = {}
    const shuffledNames = this.shuffleArray([...names])
    const shuffledTasks = this.shuffleArray([...tasks])
    
    // 计算每个人需要的任务数
    const tasksPerPerson = Math.floor(tasks.length / names.length)
    const remainingTasks = tasks.length % names.length
    
    let taskIndex = 0
    
    for (let i = 0; i < shuffledNames.length; i++) {
      const person = shuffledNames[i]
      const tasksNeeded = tasksPerPerson + (i < remainingTasks ? 1 : 0)
      
      assignments[person] = []
      for (let j = 0; j < tasksNeeded && taskIndex < shuffledTasks.length; j++) {
        assignments[person].push(shuffledTasks[taskIndex])
        taskIndex++
      }
    }
    
    return assignments
  }

  // 备用公平分工算法
  fallbackFairDivide(names, tasks) {
    console.log('使用备用公平分工算法')
    
    const assignments = {}
    const shuffledNames = this.shuffleArray([...names])
    const shuffledTasks = this.shuffleArray([...tasks])
    
    // 简单轮询分配
    shuffledNames.forEach((name, index) => {
      assignments[name] = []
    })
    
    shuffledTasks.forEach((task, index) => {
      const personIndex = index % shuffledNames.length
      const person = shuffledNames[personIndex]
      assignments[person].push(task)
    })
    
    return assignments
  }

  // 验证公平分工结果
  validateFairDivideResult(result, names, tasks) {
    const validation = {
      isValid: true,
      errors: []
    }
    
    // 检查所有人员都被分配
    const assignedNames = Object.keys(result)
    const missingNames = names.filter(name => !assignedNames.includes(name))
    if (missingNames.length > 0) {
      validation.isValid = false
      validation.errors.push(`未分配人员: ${missingNames.join(', ')}`)
    }
    
    // 检查所有任务都被分配
    const assignedTasks = Object.values(result).flat()
    const missingTasks = tasks.filter(task => !assignedTasks.includes(task))
    if (missingTasks.length > 0) {
      validation.isValid = false
      validation.errors.push(`未分配任务: ${missingTasks.join(', ')}`)
    }
    
    return validation
  }
}

// 导出单例实例
export default new RandomUtils()
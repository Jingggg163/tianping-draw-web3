/**
 * 随机算法工具类
 */

/**
 * Fisher-Yates 洗牌算法实现
 * @param {Array} array - 需要打乱的数组
 * @returns {Array} 打乱后的数组
 */
exports.shuffleArray = (array) => {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

/**
 * 随机抽签算法
 * @param {Array|Object} options - 抽签选项
 * @param {Number} count - 抽取数量
 * @returns {Array} 抽签结果
 */
exports.randomDraw = (options, count = 1) => {
  // 如果是数字范围
  if (typeof options === 'object' && options.start !== undefined && options.end !== undefined) {
    const numbers = [];
    for (let i = options.start; i <= options.end; i++) {
      numbers.push(i);
    }
    const shuffled = this.shuffleArray(numbers);
    return shuffled.slice(0, count);
  }
  
  // 如果是名单数组
  if (Array.isArray(options)) {
    const shuffled = this.shuffleArray(options);
    return shuffled.slice(0, count);
  }
  
  throw new Error('无效的抽签选项');
};

/**
 * 智能分组算法
 * @param {Array} items - 需要分组的项目
 * @param {Number|Object} groupConfig - 分组配置
 * @returns {Array} 分组结果
 */
exports.smartGroup = (items, groupConfig) => {
  const shuffled = this.shuffleArray(items);
  let groups;
  
  // 按组数分组
  if (typeof groupConfig === 'number') {
    const groupCount = groupConfig;
    groups = Array.from({ length: groupCount }, () => []);
    
    shuffled.forEach((item, index) => {
      groups[index % groupCount].push(item);
    });
    
    return groups;
  }
  
  // 按每组人数分组
  if (typeof groupConfig === 'object' && groupConfig.size) {
    groups = [];
    for (let i = 0; i < shuffled.length; i += groupConfig.size) {
      groups.push(shuffled.slice(i, i + groupConfig.size));
    }
    
    return groups;
  }
  
  throw new Error('无效的分组配置');
};

/**
 * 公平分工算法
 * @param {Array} tasks - 任务列表
 * @param {Array} participants - 参与者列表
 * @returns {Object} 分工结果
 */
exports.fairDivide = (tasks, participants) => {
  const shuffledTasks = this.shuffleArray(tasks);
  const assignments = {};
  
  participants.forEach(participant => {
    assignments[participant] = [];
  });
  
  shuffledTasks.forEach((task, index) => {
    const assignee = participants[index % participants.length];
    assignments[assignee].push(task);
  });
  
  return assignments;
};

/**
 * 随机排序算法
 * @param {Array} items - 需要排序的项目
 * @returns {Array} 排序结果
 */
exports.randomSort = (items) => {
  return this.shuffleArray([...items]);
};

/**
 * 趣味决策算法
 * @param {Array} options - 选项列表
 * @returns {*} 决策结果
 */
exports.funDecision = (options) => {
  const shuffled = this.shuffleArray(options);
  return shuffled[0]; // 返回第一个选项作为结果
};
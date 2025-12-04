const { shuffleArray, randomDraw, smartGroup, fairDivide, randomSort, funDecision } = require('../utils/random');

describe('随机算法测试', () => {
  describe('shuffleArray', () => {
    test('应该打乱数组顺序', () => {
      const original = [1, 2, 3, 4, 5];
      const shuffled = shuffleArray(original);
      
      // 长度应该相同
      expect(shuffled.length).toBe(original.length);
      
      // 应该包含相同的元素
      expect(shuffled.sort()).toEqual(original.sort());
      
      // 大概率不会与原数组相同（虽然理论上可能相同）
      // 进行多次测试以确保打乱效果
      let sameOrderCount = 0;
      for (let i = 0; i < 100; i++) {
        const result = shuffleArray(original);
        if (JSON.stringify(result) === JSON.stringify(original)) {
          sameOrderCount++;
        }
      }
      // 相同顺序的概率应该很低
      expect(sameOrderCount).toBeLessThan(10);
    });
  });

  describe('randomDraw', () => {
    test('应该从数组中随机抽取指定数量的元素', () => {
      const options = ['A', 'B', 'C', 'D', 'E'];
      const result = randomDraw(options, 3);
      
      expect(result.length).toBe(3);
      result.forEach(item => {
        expect(options).toContain(item);
      });
    });

    test('应该从数字范围中随机抽取', () => {
      const options = { start: 1, end: 10 };
      const result = randomDraw(options, 3);
      
      expect(result.length).toBe(3);
      result.forEach(num => {
        expect(num).toBeGreaterThanOrEqual(1);
        expect(num).toBeLessThanOrEqual(10);
      });
    });
  });

  describe('smartGroup', () => {
    test('应该按组数分组', () => {
      const items = ['A', 'B', 'C', 'D', 'E', 'F'];
      const groups = smartGroup(items, 3);
      
      expect(groups.length).toBe(3);
      expect(groups.flat().sort()).toEqual(items.sort());
    });

    test('应该按每组人数分组', () => {
      const items = ['A', 'B', 'C', 'D', 'E', 'F'];
      const groups = smartGroup(items, { size: 2 });
      
      expect(groups.length).toBe(3);
      expect(groups.flat().sort()).toEqual(items.sort());
      groups.forEach(group => {
        expect(group.length).toBeLessThanOrEqual(2);
      });
    });
  });

  describe('fairDivide', () => {
    test('应该公平分配任务', () => {
      const tasks = ['任务1', '任务2', '任务3', '任务4'];
      const participants = ['张三', '李四'];
      const assignments = fairDivide(tasks, participants);
      
      expect(Object.keys(assignments)).toEqual(participants);
      expect(assignments['张三'].length + assignments['李四'].length).toBe(tasks.length);
    });
  });

  describe('randomSort', () => {
    test('应该随机排序数组', () => {
      const items = ['A', 'B', 'C', 'D'];
      const sorted = randomSort(items);
      
      expect(sorted.length).toBe(items.length);
      expect(sorted.sort()).toEqual(items.sort());
    });
  });

  describe('funDecision', () => {
    test('应该从选项中随机选择一个', () => {
      const options = ['选项1', '选项2', '选项3'];
      const decision = funDecision(options);
      
      expect(options).toContain(decision);
    });
  });
});
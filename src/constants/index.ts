// 宠物品种
export const PET_BREEDS = {
  dog: [
    '金毛', '拉布拉多', '哈士奇', '萨摩耶', '阿拉斯加',
    '柯基', '柴犬', '边牧', '德牧', '泰迪', '比熊',
    '博美', '吉娃娃', '雪纳瑞', '约克夏', '马尔济斯',
    '法斗', '巴哥', '其他'
  ],
  cat: [
    '英短', '美短', '波斯猫', '加菲猫', '暹罗猫',
    '布偶猫', '苏格兰折耳猫', '俄罗斯蓝猫', '孟加拉豹猫',
    '中华田园猫', '缅因猫', '挪威森林猫', '其他'
  ],
  other: [
    '兔子', '仓鼠', '龙猫', '豚鼠', '乌龟', '鱼', '其他'
  ]
};

// 宠物性格
export const PET_PERSONALITIES = [
  '活泼', '安静', '黏人', '独立', '调皮', '温顺', '害羞', '勇敢'
];

// 记账分类
export const EXPENSE_CATEGORIES = [
  { key: 'food', label: '食物', icon: 'food' },
  { key: 'medical', label: '医疗', icon: 'medical' },
  { key: 'beauty', label: '美容', icon: 'beauty' },
  { key: 'supplies', label: '用品', icon: 'supplies' },
  { key: 'other', label: '其他', icon: 'other' }
];

// 纪念日类型
export const ANNIVERSARY_TYPES = [
  { key: 'birthday', label: '生日', icon: 'cake' },
  { key: 'adoption', label: '领养日', icon: 'home' },
  { key: 'vaccine', label: '疫苗接种', icon: 'medical' },
  { key: 'deworming', label: '驱虫', icon: 'bug' },
  { key: 'neutering', label: '绝育', icon: 'cut' },
  { key: 'checkup', label: '体检', icon: 'clipboard' },
  { key: 'anniversary', label: '纪念日', icon: 'heart' },
  { key: 'custom', label: '自定义', icon: 'star' }
];

// 提醒天数选项
export const REMIND_DAYS_OPTIONS = [
  { value: 1, label: '提前1天' },
  { value: 3, label: '提前3天' },
  { value: 7, label: '提前7天' }
];

// 颜色主题
export const COLORS = {
  primary: '#FF6B6B',      // 主色 - 珊瑚红
  secondary: '#4ECDC4',    // 辅色 - 青绿
  background: '#F8F9FA',  // 背景
  card: '#FFFFFF',        // 卡片
  text: '#333333',        // 文字
  textSecondary: '#666666', // 次要文字
  border: '#E0E0E0',      // 边框
  error: '#FF5252',       // 错误
  success: '#4CAF50',     // 成功
  warning: '#FFC107',     // 警告
  male: '#2196F3',        // 雄性
  female: '#E91E63',      // 雌性
};

// 生成唯一ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// 格式化日期
export const formatDate = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('zh-CN');
};

// 计算年龄
export const calculateAge = (birthDate: string): string => {
  const birth = new Date(birthDate);
  const now = new Date();
  const years = now.getFullYear() - birth.getFullYear();
  const months = now.getMonth() - birth.getMonth();

  if (years === 0) {
    return `${months}个月`;
  }
  return `${years}岁${months > 0 ? `${months}个月` : ''}`;
};
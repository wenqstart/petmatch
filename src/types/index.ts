// 宠物类型
export type PetSpecies = 'dog' | 'cat' | 'other';
export type PetGender = 'male' | 'female';

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  gender: PetGender;
  birthDate: string;
  avatar: string;
  personality: string;
  isNeutered: boolean;
  weight?: number;
  photos?: string[];
  description?: string;
  ownerMessage?: string;
}

// 记账类型
export type ExpenseCategory =
  | 'food'
  | 'medical'
  | 'beauty'
  | 'supplies'
  | 'other';

export interface Expense {
  id: string;
  petId: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  note?: string;
  receipt?: string;
}

// 纪念日类型
export type AnniversaryType =
  | 'birthday'      // 生日
  | 'adoption'     // 领养日
  | 'vaccine'       // 疫苗接种
  | 'deworming'    // 驱虫
  | 'neutering'    // 绝育
  | 'checkup'      // 体检
  | 'anniversary'  // 纪念日
  | 'custom';      // 自定义

export interface Anniversary {
  id: string;
  petId: string;
  type: AnniversaryType;
  name: string;
  date: string;
  remindDays: number;  // 提前提醒天数: 1, 3, 7
  calendarType: 'solar' | 'lunar';  // 公历/农历
}

// 社区动态类型
export interface Post {
  id: string;
  userId: string;
  petId?: string;
  content: string;
  images: string[];
  topic?: string;
  likes: number;
  comments: number;
  createdAt: string;
  isLiked?: boolean;
}

// 用户类型
export interface User {
  id: string;
  nickname: string;
  avatar: string;
  createdAt: string;
}

// 配对请求类型
export interface MatchRequest {
  id: string;
  fromPetId: string;
  toPetId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

// 收藏/心仪类型
export interface Favorite {
  id: string;
  petId: string;
  createdAt: string;
}
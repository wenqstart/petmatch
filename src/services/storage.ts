import AsyncStorage from '@react-native-async-storage/async-storage';
import { Pet, Expense, Anniversary, Post, Favorite, User } from '../types';

const KEYS = {
  PETS: 'pets',
  EXPENSES: 'expenses',
  ANNIVERSARIES: 'anniversaries',
  POSTS: 'posts',
  FAVORITES: 'favorites',
  USER: 'user',
  CURRENT_PET: 'currentPet'
};

// 宠物相关
export const getPets = async (): Promise<Pet[]> => {
  const data = await AsyncStorage.getItem(KEYS.PETS);
  return data ? JSON.parse(data) : [];
};

export const savePets = async (pets: Pet[]): Promise<void> => {
  await AsyncStorage.setItem(KEYS.PETS, JSON.stringify(pets));
};

export const addPet = async (pet: Pet): Promise<void> => {
  const pets = await getPets();
  pets.push(pet);
  await savePets(pets);
};

export const updatePet = async (pet: Pet): Promise<void> => {
  const pets = await getPets();
  const index = pets.findIndex(p => p.id === pet.id);
  if (index !== -1) {
    pets[index] = pet;
    await savePets(pets);
  }
};

export const deletePet = async (petId: string): Promise<void> => {
  const pets = await getPets();
  const filtered = pets.filter(p => p.id !== petId);
  await savePets(filtered);
};

// 当前选中的宠物
export const getCurrentPetId = async (): Promise<string | null> => {
  return await AsyncStorage.getItem(KEYS.CURRENT_PET);
};

export const setCurrentPetId = async (petId: string): Promise<void> => {
  await AsyncStorage.setItem(KEYS.CURRENT_PET, petId);
};

// 记账相关
export const getExpenses = async (): Promise<Expense[]> => {
  const data = await AsyncStorage.getItem(KEYS.EXPENSES);
  return data ? JSON.parse(data) : [];
};

export const saveExpenses = async (expenses: Expense[]): Promise<void> => {
  await AsyncStorage.setItem(KEYS.EXPENSES, JSON.stringify(expenses));
};

export const addExpense = async (expense: Expense): Promise<void> => {
  const expenses = await getExpenses();
  expenses.push(expense);
  await saveExpenses(expenses);
};

export const deleteExpense = async (expenseId: string): Promise<void> => {
  const expenses = await getExpenses();
  const filtered = expenses.filter(e => e.id !== expenseId);
  await saveExpenses(filtered);
};

// 纪念日相关
export const getAnniversaries = async (): Promise<Anniversary[]> => {
  const data = await AsyncStorage.getItem(KEYS.ANNIVERSARIES);
  return data ? JSON.parse(data) : [];
};

export const saveAnniversaries = async (anniversaries: Anniversary[]): Promise<void> => {
  await AsyncStorage.setItem(KEYS.ANNIVERSARIES, JSON.stringify(anniversaries));
};

export const addAnniversary = async (anniversary: Anniversary): Promise<void> => {
  const anniversaries = await getAnniversaries();
  anniversaries.push(anniversary);
  await saveAnniversaries(anniversaries);
};

export const updateAnniversary = async (anniversary: Anniversary): Promise<void> => {
  const anniversaries = await getAnniversaries();
  const index = anniversaries.findIndex(a => a.id === anniversary.id);
  if (index !== -1) {
    anniversaries[index] = anniversary;
    await saveAnniversaries(anniversaries);
  }
};

export const deleteAnniversary = async (anniversaryId: string): Promise<void> => {
  const anniversaries = await getAnniversaries();
  const filtered = anniversaries.filter(a => a.id !== anniversaryId);
  await saveAnniversaries(filtered);
};

// 收藏相关
export const getFavorites = async (): Promise<Favorite[]> => {
  const data = await AsyncStorage.getItem(KEYS.FAVORITES);
  return data ? JSON.parse(data) : [];
};

export const saveFavorites = async (favorites: Favorite[]): Promise<void> => {
  await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
};

export const addFavorite = async (favorite: Favorite): Promise<void> => {
  const favorites = await getFavorites();
  // 检查是否已收藏
  const exists = favorites.some(f => f.petId === favorite.petId);
  if (!exists) {
    favorites.push(favorite);
    await saveFavorites(favorites);
  }
};

export const removeFavorite = async (petId: string): Promise<void> => {
  const favorites = await getFavorites();
  const filtered = favorites.filter(f => f.petId !== petId);
  await saveFavorites(filtered);
};

// 社区动态相关
export const getPosts = async (): Promise<Post[]> => {
  const data = await AsyncStorage.getItem(KEYS.POSTS);
  return data ? JSON.parse(data) : [];
};

export const savePosts = async (posts: Post[]): Promise<void> => {
  await AsyncStorage.setItem(KEYS.POSTS, JSON.stringify(posts));
};

export const addPost = async (post: Post): Promise<void> => {
  const posts = await getPosts();
  posts.unshift(post);
  await savePosts(posts);
};

export const deletePost = async (postId: string): Promise<void> => {
  const posts = await getPosts();
  const filtered = posts.filter(p => p.id !== postId);
  await savePosts(filtered);
};

// 用户相关
export const getUser = async (): Promise<User | null> => {
  const data = await AsyncStorage.getItem(KEYS.USER);
  return data ? JSON.parse(data) : null;
};

export const saveUser = async (user: User): Promise<void> => {
  await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
};

// 清除所有数据
export const clearAllData = async (): Promise<void> => {
  const keys = Object.values(KEYS);
  for (const key of keys) {
    await AsyncStorage.removeItem(key);
  }
};
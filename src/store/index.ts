import { create } from 'zustand';
import { Pet, Expense, Anniversary, Post, Favorite, User } from '../types';
import * as storage from '../services/storage';
import { generateId } from '../constants';

// 宠物Store
interface PetStore {
  pets: Pet[];
  currentPetId: string | null;
  loading: boolean;
  loadPets: () => Promise<void>;
  addPet: (pet: Omit<Pet, 'id'>) => Promise<void>;
  updatePet: (pet: Pet) => Promise<void>;
  deletePet: (petId: string) => Promise<void>;
  setCurrentPet: (petId: string) => Promise<void>;
  getCurrentPet: () => Pet | null;
}

export const usePetStore = create<PetStore>((set, get) => ({
  pets: [],
  currentPetId: null,
  loading: false,

  loadPets: async () => {
    set({ loading: true });
    const pets = await storage.getPets();
    const currentPetId = await storage.getCurrentPetId();
    set({ pets, currentPetId: currentPetId || (pets.length > 0 ? pets[0].id : null), loading: false });
  },

  addPet: async (petData) => {
    const pet: Pet = { ...petData, id: generateId() };
    await storage.addPet(pet);
    const { pets } = get();
    const newPets = [...pets, pet];
    set({ pets: newPets, currentPetId: pet.id });
    await storage.setCurrentPetId(pet.id);
  },

  updatePet: async (pet) => {
    await storage.updatePet(pet);
    const { pets } = get();
    set({ pets: pets.map(p => p.id === pet.id ? pet : p) });
  },

  deletePet: async (petId) => {
    await storage.deletePet(petId);
    const { pets, currentPetId } = get();
    const newPets = pets.filter(p => p.id !== petId);
    const newCurrentId = currentPetId === petId
      ? (newPets.length > 0 ? newPets[0].id : null)
      : currentPetId;
    set({ pets: newPets, currentPetId: newCurrentId });
    if (newCurrentId) {
      await storage.setCurrentPetId(newCurrentId);
    }
  },

  setCurrentPet: async (petId) => {
    set({ currentPetId: petId });
    await storage.setCurrentPetId(petId);
  },

  getCurrentPet: () => {
    const { pets, currentPetId } = get();
    return pets.find(p => p.id === currentPetId) || null;
  }
}));

// 记账Store
interface ExpenseStore {
  expenses: Expense[];
  loading: boolean;
  loadExpenses: () => Promise<void>;
  addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
  deleteExpense: (expenseId: string) => Promise<void>;
  getExpensesByPet: (petId: string) => Expense[];
  getExpensesByMonth: (petId: string, year: number, month: number) => Expense[];
  getTotalByCategory: (petId: string, year: number, month: number) => Record<string, number>;
}

export const useExpenseStore = create<ExpenseStore>((set, get) => ({
  expenses: [],
  loading: false,

  loadExpenses: async () => {
    set({ loading: true });
    const expenses = await storage.getExpenses();
    set({ expenses, loading: false });
  },

  addExpense: async (expenseData) => {
    const expense: Expense = { ...expenseData, id: generateId() };
    await storage.addExpense(expense);
    set({ expenses: [...get().expenses, expense] });
  },

  deleteExpense: async (expenseId) => {
    await storage.deleteExpense(expenseId);
    set({ expenses: get().expenses.filter(e => e.id !== expenseId) });
  },

  getExpensesByPet: (petId) => {
    return get().expenses.filter(e => e.petId === petId);
  },

  getExpensesByMonth: (petId, year, month) => {
    return get().expenses.filter(e => {
      const date = new Date(e.date);
      return e.petId === petId && date.getFullYear() === year && date.getMonth() === month;
    });
  },

  getTotalByCategory: (petId, year, month) => {
    const expenses = get().getExpensesByMonth(petId, year, month);
    const totals: Record<string, number> = {};
    expenses.forEach(e => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return totals;
  }
}));

// 纪念日Store
interface AnniversaryStore {
  anniversaries: Anniversary[];
  loading: boolean;
  loadAnniversaries: () => Promise<void>;
  addAnniversary: (anniversary: Omit<Anniversary, 'id'>) => Promise<void>;
  updateAnniversary: (anniversary: Anniversary) => Promise<void>;
  deleteAnniversary: (anniversaryId: string) => Promise<void>;
  getAnniversariesByPet: (petId: string) => Anniversary[];
  getUpcomingAnniversaries: (petId: string, days: number) => Anniversary[];
}

export const useAnniversaryStore = create<AnniversaryStore>((set, get) => ({
  anniversaries: [],
  loading: false,

  loadAnniversaries: async () => {
    set({ loading: true });
    const anniversaries = await storage.getAnniversaries();
    set({ anniversaries, loading: false });
  },

  addAnniversary: async (data) => {
    const anniversary: Anniversary = { ...data, id: generateId() };
    await storage.addAnniversary(anniversary);
    set({ anniversaries: [...get().anniversaries, anniversary] });
  },

  updateAnniversary: async (anniversary) => {
    await storage.updateAnniversary(anniversary);
    set({ anniversaries: get().anniversaries.map(a => a.id === anniversary.id ? anniversary : a) });
  },

  deleteAnniversary: async (anniversaryId) => {
    await storage.deleteAnniversary(anniversaryId);
    set({ anniversaries: get().anniversaries.filter(a => a.id !== anniversaryId) });
  },

  getAnniversariesByPet: (petId) => {
    return get().anniversaries.filter(a => a.petId === petId);
  },

  getUpcomingAnniversaries: (petId, days) => {
    const now = new Date();
    const future = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    return get().anniversaries.filter(a => {
      const anniversaryDate = new Date(a.date);
      // 简化处理：按月日比较，不考虑年份
      const thisYear = new Date(now.getFullYear(), anniversaryDate.getMonth(), anniversaryDate.getDate());
      return a.petId === petId && thisYear >= now && thisYear <= future;
    });
  }
}));

// 收藏Store
interface FavoriteStore {
  favorites: Favorite[];
  loading: boolean;
  loadFavorites: () => Promise<void>;
  toggleFavorite: (petId: string) => Promise<void>;
  isFavorited: (petId: string) => boolean;
}

export const useFavoriteStore = create<FavoriteStore>((set, get) => ({
  favorites: [],
  loading: false,

  loadFavorites: async () => {
    set({ loading: true });
    const favorites = await storage.getFavorites();
    set({ favorites, loading: false });
  },

  toggleFavorite: async (petId) => {
    const { favorites } = get();
    const exists = favorites.some(f => f.petId === petId);
    if (exists) {
      await storage.removeFavorite(petId);
      set({ favorites: favorites.filter(f => f.petId !== petId) });
    } else {
      const favorite: Favorite = { id: generateId(), petId, createdAt: new Date().toISOString() };
      await storage.addFavorite(favorite);
      set({ favorites: [...favorites, favorite] });
    }
  },

  isFavorited: (petId) => {
    return get().favorites.some(f => f.petId === petId);
  }
}));

// 社区Store
interface PostStore {
  posts: Post[];
  loading: boolean;
  loadPosts: () => Promise<void>;
  addPost: (post: Omit<Post, 'id' | 'likes' | 'comments' | 'createdAt'>) => Promise<void>;
  likePost: (postId: string) => void;
  deletePost: (postId: string) => Promise<void>;
}

export const usePostStore = create<PostStore>((set, get) => ({
  posts: [],
  loading: false,

  loadPosts: async () => {
    set({ loading: true });
    const posts = await storage.getPosts();
    set({ posts, loading: false });
  },

  addPost: async (postData) => {
    const post: Post = {
      ...postData,
      id: generateId(),
      likes: 0,
      comments: 0,
      createdAt: new Date().toISOString()
    };
    await storage.addPost(post);
    set({ posts: [post, ...get().posts] });
  },

  likePost: (postId) => {
    set({
      posts: get().posts.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            likes: p.isLiked ? p.likes - 1 : p.likes + 1,
            isLiked: !p.isLiked
          };
        }
        return p;
      })
    });
  },

  deletePost: async (postId) => {
    await storage.deletePost(postId);
    set({ posts: get().posts.filter(p => p.id !== postId) });
  }
}));
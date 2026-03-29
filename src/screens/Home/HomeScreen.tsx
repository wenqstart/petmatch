import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList
} from 'react-native';
import { usePetStore, useFavoriteStore } from '../../store';
import { COLORS, calculateAge, generateId } from '../../constants';
import { Pet } from '../../types';

// 模拟的推荐宠物数据（用于演示相亲功能）
const mockRecommendedPets: Pet[] = [
  {
    id: 'rec1',
    name: '豆豆',
    species: 'dog',
    breed: '金毛',
    gender: 'female',
    birthDate: '2022-05-15',
    avatar: 'https://via.placeholder.com/150/FFD700/000000?text=豆豆',
    personality: '活泼',
    isNeutered: true,
    weight: 25,
    photos: ['https://via.placeholder.com/300/FFD700/000000?text=photo1'],
    description: '性格温顺，喜欢交朋友',
    ownerMessage: '给女儿找对象，要求对方健康性格好'
  },
  {
    id: 'rec2',
    name: '布丁',
    species: 'cat',
    breed: '英短',
    gender: 'male',
    birthDate: '2021-08-20',
    avatar: 'https://via.placeholder.com/150/808080/000000?text=布丁',
    personality: '黏人',
    isNeutered: true,
    weight: 4.5,
    photos: ['https://via.placeholder.com/300/808080/000000?text=photo1'],
    description: '安静的小王子，喜欢晒太阳',
    ownerMessage: '给儿子找女朋友'
  },
  {
    id: 'rec3',
    name: '旺财',
    species: 'dog',
    breed: '柯基',
    gender: 'female',
    birthDate: '2023-01-10',
    avatar: 'https://via.placeholder.com/150/FF8C00/000000?text=旺财',
    personality: '调皮',
    isNeutered: false,
    weight: 12,
    photos: ['https://via.placeholder.com/300/FF8C00/000000?text=photo1'],
    description: '短腿小可爱，精力旺盛',
    ownerMessage: '颜值党，找一个帅气的男朋友'
  }
];

export default function HomeScreen({ navigation }: any) {
  const { pets, currentPetId, loadPets, setCurrentPet } = usePetStore();
  const { favorites, loadFavorites, toggleFavorite, isFavorited } = useFavoriteStore();

  useEffect(() => {
    loadPets();
    loadFavorites();
  }, []);

  const renderPetTab = ({ item }: { item: Pet }) => (
    <TouchableOpacity
      style={[
        styles.petTab,
        currentPetId === item.id && styles.petTabActive
      ]}
      onPress={() => setCurrentPet(item.id)}
    >
      <Image source={{ uri: item.avatar }} style={styles.petTabAvatar} />
      <Text style={[
        styles.petTabName,
        currentPetId === item.id && styles.petTabNameActive
      ]} numberOfLines={1}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderRecommendPet = ({ item }: { item: Pet }) => (
    <TouchableOpacity
      style={styles.recommendCard}
      onPress={() => navigation.navigate('PetDetail', { pet: item })}
    >
      <Image source={{ uri: item.avatar }} style={styles.recommendAvatar} />
      <View style={styles.recommendInfo}>
        <Text style={styles.recommendName}>{item.name}</Text>
        <Text style={styles.recommendBreed}>{item.breed} · {calculateAge(item.birthDate)}</Text>
        <View style={styles.recommendTags}>
          <View style={[
            styles.genderTag,
            { backgroundColor: item.gender === 'male' ? COLORS.male : COLORS.female }
          ]}>
            <Text style={styles.genderTagText}>
              {item.gender === 'male' ? '弟弟' : '妹妹'}
            </Text>
          </View>
          {item.isNeutered && (
            <View style={styles.neuteredTag}>
              <Text style={styles.neuteredTagText}>已绝育</Text>
            </View>
          )}
        </View>
      </View>
      <TouchableOpacity
        style={styles.favoriteBtn}
        onPress={() => toggleFavorite(item.id)}
      >
        <Text style={styles.favoriteIcon}>
          {isFavorited(item.id) ? '❤️' : '🤍'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* 宠物切换Tabs */}
      <View style={styles.petTabsContainer}>
        <FlatList
          horizontal
          data={pets}
          keyExtractor={(item) => item.id}
          renderItem={renderPetTab}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.petTabsList}
          ListHeaderComponent={
            pets.length > 0 ? null : (
              <TouchableOpacity
                style={styles.addPetTab}
                onPress={() => navigation.navigate('AddPet')}
              >
                <Text style={styles.addPetTabText}>+ 添加宠物</Text>
              </TouchableOpacity>
            )
          }
        />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* 当前宠物信息 */}
        {pets.length > 0 && currentPetId ? (
          <TouchableOpacity
            style={styles.currentPetCard}
            onPress={() => {
              const pet = pets.find((p: Pet) => p.id === currentPetId);
              if (pet) navigation.navigate('PetDetail', { pet, isOwner: true });
            }}
          >
            <Image
              source={{ uri: pets.find((p: Pet) => p.id === currentPetId)?.avatar }}
              style={styles.currentPetAvatar}
            />
            <View style={styles.currentPetInfo}>
              <Text style={styles.currentPetName}>
                {pets.find((p: Pet) => p.id === currentPetId)?.name}
              </Text>
              <Text style={styles.currentPetDesc}>
                点击编辑我的资料
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.emptyPetCard}
            onPress={() => navigation.navigate('AddPet')}
          >
            <Text style={styles.emptyPetText}>添加你的宠物，开启相亲之旅</Text>
          </TouchableOpacity>
        )}

        {/* 推荐列表标题 */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>为TA找对象</Text>
          <Text style={styles.sectionSubtitle}>
            {pets.length === 0 ? '添加宠物后开启配对' : '附近的好朋友们'}
          </Text>
        </View>

        {/* 推荐列表 */}
        <FlatList
          data={mockRecommendedPets}
          keyExtractor={(item) => item.id}
          renderItem={renderRecommendPet}
          scrollEnabled={false}
          contentContainerStyle={styles.recommendList}
        />

        {/* 筛选按钮 */}
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterBtnText}>🔍 筛选</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  petTabsContainer: {
    backgroundColor: COLORS.card,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border
  },
  petTabsList: {
    paddingHorizontal: 16
  },
  petTab: {
    alignItems: 'center',
    marginRight: 16,
    padding: 4
  },
  petTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary
  },
  petTabAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.border
  },
  petTabName: {
    marginTop: 4,
    fontSize: 12,
    color: COLORS.textSecondary
  },
  petTabNameActive: {
    color: COLORS.primary,
    fontWeight: '600'
  },
  addPetTab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16
  },
  addPetTabText: {
    color: COLORS.primary,
    fontSize: 14
  },
  content: {
    flex: 1
  },
  currentPetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  currentPetAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.border
  },
  currentPetInfo: {
    flex: 1,
    marginLeft: 12
  },
  currentPetName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text
  },
  currentPetDesc: {
    marginTop: 4,
    fontSize: 14,
    color: COLORS.textSecondary
  },
  arrow: {
    fontSize: 24,
    color: COLORS.textSecondary
  },
  emptyPetCard: {
    backgroundColor: COLORS.card,
    margin: 16,
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.border
  },
  emptyPetText: {
    color: COLORS.textSecondary,
    fontSize: 16
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text
  },
  sectionSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: COLORS.textSecondary
  },
  recommendList: {
    paddingHorizontal: 16
  },
  recommendCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    marginBottom: 12,
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1
  },
  recommendAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.border
  },
  recommendInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center'
  },
  recommendName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text
  },
  recommendBreed: {
    marginTop: 4,
    fontSize: 14,
    color: COLORS.textSecondary
  },
  recommendTags: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8
  },
  genderTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4
  },
  genderTagText: {
    fontSize: 12,
    color: '#fff'
  },
  neuteredTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: COLORS.secondary
  },
  neuteredTagText: {
    fontSize: 12,
    color: '#fff'
  },
  favoriteBtn: {
    padding: 8
  },
  favoriteIcon: {
    fontSize: 24
  },
  filterBtn: {
    margin: 16,
    padding: 12,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    alignItems: 'center'
  },
  filterBtnText: {
    fontSize: 16,
    color: COLORS.primary
  }
});
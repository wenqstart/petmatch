import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';
import { useAnniversaryStore, usePetStore } from '../../store';
import { COLORS, formatDate, ANNIVERSARY_TYPES, REMIND_DAYS_OPTIONS } from '../../constants';
import { Anniversary } from '../../types';

export default function CalendarScreen({ navigation }: any) {
  const { anniversaries, loadAnniversaries, deleteAnniversary, getAnniversariesByPet } = useAnniversaryStore();
  const { currentPetId, pets } = usePetStore();

  useEffect(() => {
    loadAnniversaries();
  }, []);

  const petAnniversaries = currentPetId ? getAnniversariesByPet(currentPetId) : [];
  const currentPet = pets.find(p => p.id === currentPetId);

  // 按日期排序
  const sortedAnniversaries = [...petAnniversaries].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateA.getTime() - dateB.getTime();
  });

  const getTypeLabel = (type: string) => {
    const t = ANNIVERSARY_TYPES.find(item => item.key === type);
    return t ? t.label : type;
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      birthday: '🎂',
      adoption: '🏠',
      vaccine: '💉',
      deworming: '🐛',
      neutering: '✂️',
      checkup: '🩺',
      anniversary: '❤️',
      custom: '⭐'
    };
    return icons[type] || '📅';
  };

  const getRemindLabel = (days: number) => {
    const opt = REMIND_DAYS_OPTIONS.find(o => o.value === days);
    return opt ? opt.label : '';
  };

  // 计算距离下次还有多少天
  const getDaysUntil = (dateStr: string) => {
    const now = new Date();
    const target = new Date(dateStr);
    // 设为今年的日期
    target.setFullYear(now.getFullYear());
    if (target < now) {
      target.setFullYear(now.getFullYear() + 1);
    }
    const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const handleDelete = (id: string) => {
    Alert.alert('确认删除', '确定要删除这个纪念日吗？', [
      { text: '取消', style: 'cancel' },
      { text: '删除', style: 'destructive', onPress: () => deleteAnniversary(id) }
    ]);
  };

  const renderAnniversary = ({ item }: { item: Anniversary }) => {
    const daysUntil = getDaysUntil(item.date);

    return (
      <TouchableOpacity
        style={styles.anniversaryItem}
        onLongPress={() => handleDelete(item.id)}
      >
        <View style={styles.anniversaryLeft}>
          <Text style={styles.anniversaryIcon}>{getTypeIcon(item.type)}</Text>
        </View>
        <View style={styles.anniversaryCenter}>
          <Text style={styles.anniversaryName}>{item.name}</Text>
          <Text style={styles.anniversaryType}>{getTypeLabel(item.type)}</Text>
          <Text style={styles.anniversaryDate}>
            {formatDate(item.date)} · {getRemindLabel(item.remindDays)}
          </Text>
        </View>
        <View style={styles.anniversaryRight}>
          {daysUntil <= 7 && (
            <View style={styles.upcomingBadge}>
              <Text style={styles.upcomingBadgeText}>
                {daysUntil === 0 ? '今天' : `${daysUntil}天后`}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 当前宠物 */}
      {currentPet ? (
        <View style={styles.petHeader}>
          <Text style={styles.petHeaderText}>
            {currentPet.name} 的纪念日
          </Text>
        </View>
      ) : (
        <View style={styles.petHeader}>
          <Text style={styles.petHeaderText}>
            添加宠物后设置纪念日
          </Text>
        </View>
      )}

      {/* 纪念日列表 */}
      <View style={styles.listSection}>
        {sortedAnniversaries.length > 0 ? (
          <FlatList
            data={sortedAnniversaries}
            keyExtractor={(item) => item.id}
            renderItem={renderAnniversary}
            scrollEnabled={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyText}>暂无纪念日</Text>
            <Text style={styles.emptySubtext}>
              {currentPetId ? '点击下方添加纪念日' : '请先添加宠物'}
            </Text>
          </View>
        )}
      </View>

      {/* 添加按钮 */}
      <TouchableOpacity
        style={[styles.addBtn, !currentPetId && styles.addBtnDisabled]}
        onPress={() => currentPetId && navigation.navigate('AddAnniversary')}
        disabled={!currentPetId}
      >
        <Text style={styles.addBtnText}>+ 添加纪念日</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  petHeader: {
    padding: 20,
    backgroundColor: COLORS.card,
    alignItems: 'center'
  },
  petHeaderText: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text
  },
  listSection: {
    padding: 16
  },
  anniversaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12
  },
  anniversaryLeft: {
    marginRight: 12
  },
  anniversaryIcon: {
    fontSize: 32
  },
  anniversaryCenter: {
    flex: 1
  },
  anniversaryName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text
  },
  anniversaryType: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4
  },
  anniversaryDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4
  },
  anniversaryRight: {
    alignItems: 'flex-end'
  },
  upcomingBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },
  upcomingBadgeText: {
    fontSize: 12,
    color: '#fff'
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 8
  },
  addBtn: {
    margin: 16,
    marginTop: 0,
    padding: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center'
  },
  addBtnDisabled: {
    backgroundColor: COLORS.border
  },
  addBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff'
  }
});
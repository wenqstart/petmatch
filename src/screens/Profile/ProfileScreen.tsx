import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  Alert
} from 'react-native';
import { usePetStore, useExpenseStore, useAnniversaryStore } from '../../store';
import { COLORS } from '../../constants';

export default function ProfileScreen({ navigation }: any) {
  const { pets, loadPets } = usePetStore();
  const { expenses, loadExpenses } = useExpenseStore();
  const { anniversaries, loadAnniversaries } = useAnniversaryStore();

  const handleClearData = () => {
    Alert.alert(
      '清除数据',
      '确定要清除所有数据吗？此操作不可恢复。',
      [
        { text: '取消', style: 'cancel' },
        { text: '确定', style: 'destructive', onPress: () => {
          // 这里可以添加清除数据的逻辑
          Alert.alert('提示', '功能开发中');
        }}
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 用户信息 */}
      <View style={styles.userSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>🐾</Text>
        </View>
        <Text style={styles.userName}>宠物主人</Text>
        <Text style={styles.userSubtext}>PetMatch 让爱延续</Text>
      </View>

      {/* 数据统计 */}
      <View style={styles.statsSection}>
        <View style={styles.statsItem}>
          <Text style={styles.statsNumber}>{pets.length}</Text>
          <Text style={styles.statsLabel}>我的宠物</Text>
        </View>
        <View style={styles.statsDivider} />
        <View style={styles.statsItem}>
          <Text style={styles.statsNumber}>{expenses.length}</Text>
          <Text style={styles.statsLabel}>记账记录</Text>
        </View>
        <View style={styles.statsDivider} />
        <View style={styles.statsItem}>
          <Text style={styles.statsNumber}>{anniversaries.length}</Text>
          <Text style={styles.statsLabel}>纪念日</Text>
        </View>
      </View>

      {/* 功能菜单 */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>我的</Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Home', { screen: 'AddPet' })}
        >
          <Text style={styles.menuIcon}>🐕</Text>
          <Text style={styles.menuText}>宠物管理</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('提示', '功能开发中')}
        >
          <Text style={styles.menuIcon}>💬</Text>
          <Text style={styles.menuText}>消息通知</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('提示', '功能开发中')}
        >
          <Text style={styles.menuIcon}>❤️</Text>
          <Text style={styles.menuText}>我的收藏</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('提示', '功能开发中')}
        >
          <Text style={styles.menuIcon}>📊</Text>
          <Text style={styles.menuText}>数据统计</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* 设置 */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>设置</Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('提示', '功能开发中')}
        >
          <Text style={styles.menuIcon}>🔔</Text>
          <Text style={styles.menuText}>通知设置</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('提示', '功能开发中')}
        >
          <Text style={styles.menuIcon}>🔒</Text>
          <Text style={styles.menuText}>隐私设置</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('提示', '功能开发中')}
        >
          <Text style={styles.menuIcon}>📤</Text>
          <Text style={styles.menuText}>导出数据</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* 关于 */}
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>关于</Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('PetMatch', '版本 1.0.0\n让爱延续，为宠物找对象')}
        >
          <Text style={styles.menuIcon}>ℹ️</Text>
          <Text style={styles.menuText}>关于我们</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('提示', '功能开发中')}
        >
          <Text style={styles.menuIcon}>📝</Text>
          <Text style={styles.menuText}>用户协议</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* 清除数据 */}
      <TouchableOpacity
        style={styles.dangerBtn}
        onPress={handleClearData}
      >
        <Text style={styles.dangerBtnText}>清除所有数据</Text>
      </TouchableOpacity>

      <Text style={styles.version}>PetMatch v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  userSection: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: COLORS.card
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12
  },
  avatarText: {
    fontSize: 40
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text
  },
  userSubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4
  },
  statsSection: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    marginTop: 12,
    paddingVertical: 20
  },
  statsItem: {
    flex: 1,
    alignItems: 'center'
  },
  statsDivider: {
    width: 1,
    backgroundColor: COLORS.border
  },
  statsNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.primary
  },
  statsLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4
  },
  menuSection: {
    marginTop: 20,
    paddingHorizontal: 16
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 12,
    paddingLeft: 4
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 14,
    borderRadius: 12,
    marginBottom: 8
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 12
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text
  },
  menuArrow: {
    fontSize: 20,
    color: COLORS.textSecondary
  },
  dangerBtn: {
    margin: 16,
    marginTop: 30,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.error
  },
  dangerBtnText: {
    fontSize: 16,
    color: COLORS.error
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 40
  }
});
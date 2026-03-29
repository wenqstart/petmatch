import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';
import { useExpenseStore, usePetStore } from '../../store';
import { COLORS, formatDate, EXPENSE_CATEGORIES } from '../../constants';
import { Expense, ExpenseCategory } from '../../types';

export default function AccountScreen({ navigation }: any) {
  const { expenses, loadExpenses, deleteExpense, getExpensesByMonth, getTotalByCategory } = useExpenseStore();
  const { currentPetId, pets } = usePetStore();

  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);

  useEffect(() => {
    loadExpenses();
  }, []);

  // 获取当前宠物的记账数据
  const petExpenses = currentPetId ? getExpensesByMonth(currentPetId, selectedYear, selectedMonth) : [];
  const categoryTotals = currentPetId ? getTotalByCategory(currentPetId, selectedYear, selectedMonth) : {};
  const monthTotal = Object.values(categoryTotals).reduce((sum, val) => sum + val, 0);

  const handleDelete = (expenseId: string) => {
    Alert.alert('确认删除', '确定要删除这条记录吗？', [
      { text: '取消', style: 'cancel' },
      { text: '删除', style: 'destructive', onPress: () => deleteExpense(expenseId) }
    ]);
  };

  const getCategoryLabel = (category: ExpenseCategory) => {
    const cat = EXPENSE_CATEGORIES.find(c => c.key === category);
    return cat ? cat.label : category;
  };

  const getCategoryIcon = (category: ExpenseCategory) => {
    const icons: Record<ExpenseCategory, string> = {
      food: '🍖',
      medical: '🏥',
      beauty: '✂️',
      supplies: '🧸',
      other: '📦'
    };
    return icons[category] || '📦';
  };

  const renderExpense = ({ item }: { item: Expense }) => (
    <TouchableOpacity
      style={styles.expenseItem}
      onLongPress={() => handleDelete(item.id)}
    >
      <View style={styles.expenseLeft}>
        <Text style={styles.expenseIcon}>{getCategoryIcon(item.category)}</Text>
        <View style={styles.expenseInfo}>
          <Text style={styles.expenseCategory}>{getCategoryLabel(item.category)}</Text>
          {item.note && <Text style={styles.expenseNote}>{item.note}</Text>}
        </View>
      </View>
      <View style={styles.expenseRight}>
        <Text style={styles.expenseAmount}>¥{item.amount.toFixed(2)}</Text>
        <Text style={styles.expenseDate}>{formatDate(item.date)}</Text>
      </View>
    </TouchableOpacity>
  );

  // 月份选择
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 月份选择 */}
      <View style={styles.monthSelector}>
        <TouchableOpacity
          style={styles.monthArrow}
          onPress={() => setSelectedYear(y => y - 1)}
        >
          <Text style={styles.monthArrowText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.yearText}>{selectedYear}年</Text>
        <TouchableOpacity
          style={styles.monthArrow}
          onPress={() => setSelectedYear(y => y + 1)}
        >
          <Text style={styles.monthArrowText}>›</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.monthList}
      >
        {months.map((m) => (
          <TouchableOpacity
            key={m}
            style={[
              styles.monthItem,
              selectedMonth === m && styles.monthItemActive
            ]}
            onPress={() => setSelectedMonth(m)}
          >
            <Text style={[
              styles.monthItemText,
              selectedMonth === m && styles.monthItemTextActive
            ]}>
              {m}月
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 本月统计 */}
      <View style={styles.statsCard}>
        <Text style={styles.statsLabel}>本月支出</Text>
        <Text style={styles.statsAmount}>¥{monthTotal.toFixed(2)}</Text>

        {/* 分类统计 */}
        <View style={styles.categoryStats}>
          {Object.entries(categoryTotals).map(([cat, total]) => (
            <View key={cat} style={styles.categoryStatItem}>
              <Text style={styles.categoryStatIcon}>{getCategoryIcon(cat as ExpenseCategory)}</Text>
              <Text style={styles.categoryStatLabel}>{getCategoryLabel(cat as ExpenseCategory)}</Text>
              <Text style={styles.categoryStatAmount}>¥{total.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 记账列表 */}
      <View style={styles.listSection}>
        <Text style={styles.listTitle}>记账明细</Text>
        {petExpenses.length > 0 ? (
          <FlatList
            data={petExpenses}
            keyExtractor={(item) => item.id}
            renderItem={renderExpense}
            scrollEnabled={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>暂无记账记录</Text>
            <Text style={styles.emptySubtext}>点击下方按钮添加第一笔开销</Text>
          </View>
        )}
      </View>

      {/* 添加按钮 */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate('AddExpense')}
      >
        <Text style={styles.addBtnText}>+ 添加记账</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16
  },
  monthArrow: {
    padding: 12
  },
  monthArrowText: {
    fontSize: 28,
    color: COLORS.primary
  },
  yearText: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    marginHorizontal: 20
  },
  monthList: {
    paddingHorizontal: 16,
    marginBottom: 16
  },
  monthItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    marginRight: 8
  },
  monthItemActive: {
    backgroundColor: COLORS.primary
  },
  monthItemText: {
    fontSize: 14,
    color: COLORS.textSecondary
  },
  monthItemTextActive: {
    color: '#fff'
  },
  statsCard: {
    margin: 16,
    padding: 20,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    alignItems: 'center'
  },
  statsLabel: {
    fontSize: 14,
    color: COLORS.textSecondary
  },
  statsAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 8
  },
  categoryStats: {
    width: '100%',
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 16
  },
  categoryStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8
  },
  categoryStatIcon: {
    fontSize: 16,
    marginRight: 8
  },
  categoryStatLabel: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text
  },
  categoryStatAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text
  },
  listSection: {
    padding: 16,
    paddingTop: 0
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 14,
    borderRadius: 12,
    marginBottom: 8
  },
  expenseLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  expenseIcon: {
    fontSize: 24,
    marginRight: 12
  },
  expenseInfo: {
    flex: 1
  },
  expenseCategory: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.text
  },
  expenseNote: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4
  },
  expenseRight: {
    alignItems: 'flex-end'
  },
  expenseAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text
  },
  expenseDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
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
  addBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff'
  }
});
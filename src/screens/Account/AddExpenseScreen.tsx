import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { useExpenseStore, usePetStore } from '../../store';
import { COLORS, EXPENSE_CATEGORIES } from '../../constants';
import { ExpenseCategory } from '../../types';

export default function AddExpenseScreen({ navigation }: any) {
  const { addExpense } = useExpenseStore();
  const { currentPetId, pets } = usePetStore();

  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const currentPet = pets.find(p => p.id === currentPetId);

  const handleSubmit = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('提示', '请输入有效金额');
      return;
    }
    if (!currentPetId) {
      Alert.alert('提示', '请先添加宠物');
      return;
    }

    await addExpense({
      petId: currentPetId,
      amount: parseFloat(amount),
      category,
      date,
      note: note.trim() || undefined
    });

    Alert.alert('成功', '记账添加成功！', [
      { text: '确定', onPress: () => navigation.goBack() }
    ]);
  };

  const getCategoryIcon = (cat: ExpenseCategory) => {
    const icons: Record<ExpenseCategory, string> = {
      food: '🍖',
      medical: '🏥',
      beauty: '✂️',
      supplies: '🧸',
      other: '📦'
    };
    return icons[cat] || '📦';
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 金额输入 */}
      <View style={styles.amountSection}>
        <Text style={styles.amountLabel}>金额</Text>
        <View style={styles.amountInputContainer}>
          <Text style={styles.amountPrefix}>¥</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            placeholder="0.00"
            keyboardType="decimal-pad"
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>
      </View>

      {/* 分类选择 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>分类</Text>
        <View style={styles.categoryGrid}>
          {EXPENSE_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.key}
              style={[
                styles.categoryItem,
                category === cat.key && styles.categoryItemActive
              ]}
              onPress={() => setCategory(cat.key as ExpenseCategory)}
            >
              <Text style={styles.categoryIcon}>{getCategoryIcon(cat.key as ExpenseCategory)}</Text>
              <Text style={[
                styles.categoryLabel,
                category === cat.key && styles.categoryLabelActive
              ]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 日期选择 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>日期</Text>
        <TextInput
          style={styles.dateInput}
          value={date}
          onChangeText={setDate}
          placeholder="格式: 2024-01-01"
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      {/* 备注 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>备注 (可选)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={note}
          onChangeText={setNote}
          placeholder="添加备注..."
          multiline
          numberOfLines={3}
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      {/* 当前宠物 */}
      {currentPet && (
        <View style={styles.currentPetSection}>
          <Text style={styles.currentPetLabel}>为 {currentPet.name} 记账</Text>
        </View>
      )}

      {/* 提交按钮 */}
      <TouchableOpacity
        style={[styles.submitBtn, !amount && styles.submitBtnDisabled]}
        onPress={handleSubmit}
        disabled={!amount}
      >
        <Text style={styles.submitBtnText}>保存</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16
  },
  amountSection: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 20
  },
  amountLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 8
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  amountPrefix: {
    fontSize: 32,
    fontWeight: '600',
    color: COLORS.text
  },
  amountInput: {
    fontSize: 48,
    fontWeight: '700',
    color: COLORS.primary,
    minWidth: 150,
    textAlign: 'center'
  },
  section: {
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12
  },
  categoryItem: {
    width: '30%',
    paddingVertical: 16,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  categoryItemActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  categoryIcon: {
    fontSize: 28,
    marginBottom: 8
  },
  categoryLabel: {
    fontSize: 14,
    color: COLORS.text
  },
  categoryLabelActive: {
    color: '#fff'
  },
  dateInput: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top'
  },
  currentPetSection: {
    alignItems: 'center',
    marginBottom: 20
  },
  currentPetLabel: {
    fontSize: 14,
    color: COLORS.textSecondary
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40
  },
  submitBtnDisabled: {
    backgroundColor: COLORS.border
  },
  submitBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff'
  }
});
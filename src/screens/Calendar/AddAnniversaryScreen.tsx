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
import { useAnniversaryStore, usePetStore } from '../../store';
import { COLORS, ANNIVERSARY_TYPES, REMIND_DAYS_OPTIONS } from '../../constants';
import { AnniversaryType } from '../../types';

export default function AddAnniversaryScreen({ navigation }: any) {
  const { addAnniversary } = useAnniversaryStore();
  const { currentPetId, pets } = usePetStore();

  const [name, setName] = useState('');
  const [type, setType] = useState<AnniversaryType>('birthday');
  const [date, setDate] = useState('');
  const [remindDays, setRemindDays] = useState(1);
  const [calendarType, setCalendarType] = useState<'solar' | 'lunar'>('solar');

  const currentPet = pets.find(p => p.id === currentPetId);

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('提示', '请输入名称');
      return;
    }
    if (!date) {
      Alert.alert('提示', '请输入日期');
      return;
    }
    if (!currentPetId) {
      Alert.alert('提示', '请先添加宠物');
      return;
    }

    await addAnniversary({
      petId: currentPetId,
      name: name.trim(),
      type,
      date,
      remindDays,
      calendarType
    });

    Alert.alert('成功', '纪念日添加成功！', [
      { text: '确定', onPress: () => navigation.goBack() }
    ]);
  };

  const getTypeIcon = (t: AnniversaryType) => {
    const icons: Record<AnniversaryType, string> = {
      birthday: '🎂',
      adoption: '🏠',
      vaccine: '💉',
      deworming: '🐛',
      neutering: '✂️',
      checkup: '🩺',
      anniversary: '❤️',
      custom: '⭐'
    };
    return icons[t] || '📅';
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 纪念日名称 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>名称 *</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="例如：豆豆的生日"
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      {/* 纪念日类型 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>类型 *</Text>
        <View style={styles.typeGrid}>
          {ANNIVERSARY_TYPES.map((t) => (
            <TouchableOpacity
              key={t.key}
              style={[
                styles.typeItem,
                type === t.key && styles.typeItemActive
              ]}
              onPress={() => setType(t.key as AnniversaryType)}
            >
              <Text style={styles.typeIcon}>{getTypeIcon(t.key as AnniversaryType)}</Text>
              <Text style={[
                styles.typeLabel,
                type === t.key && styles.typeLabelActive
              ]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 日期 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>日期 *</Text>
        <TextInput
          style={styles.input}
          value={date}
          onChangeText={setDate}
          placeholder="格式: 2024-01-01"
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      {/* 公历/农历 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>日历类型</Text>
        <View style={styles.calendarTypeButtons}>
          <TouchableOpacity
            style={[
              styles.calendarTypeBtn,
              calendarType === 'solar' && styles.calendarTypeBtnActive
            ]}
            onPress={() => setCalendarType('solar')}
          >
            <Text style={[
              styles.calendarTypeBtnText,
              calendarType === 'solar' && styles.calendarTypeBtnTextActive
            ]}>
              🗓️ 公历
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.calendarTypeBtn,
              calendarType === 'lunar' && styles.calendarTypeBtnActive
            ]}
            onPress={() => setCalendarType('lunar')}
          >
            <Text style={[
              styles.calendarTypeBtnText,
              calendarType === 'lunar' && styles.calendarTypeBtnTextActive
            ]}>
              🌙 农历
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 提醒设置 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>提前提醒</Text>
        <View style={styles.remindButtons}>
          {REMIND_DAYS_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[
                styles.remindBtn,
                remindDays === opt.value && styles.remindBtnActive
              ]}
              onPress={() => setRemindDays(opt.value)}
            >
              <Text style={[
                styles.remindBtnText,
                remindDays === opt.value && styles.remindBtnTextActive
              ]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 当前宠物 */}
      {currentPet && (
        <View style={styles.currentPetSection}>
          <Text style={styles.currentPetLabel}>为 {currentPet.name} 添加</Text>
        </View>
      )}

      {/* 提交按钮 */}
      <TouchableOpacity
        style={[styles.submitBtn, (!name || !date) && styles.submitBtnDisabled]}
        onPress={handleSubmit}
        disabled={!name || !date}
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
  section: {
    marginBottom: 24
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12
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
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  typeItem: {
    width: '30%',
    paddingVertical: 14,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  typeItemActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  typeIcon: {
    fontSize: 24,
    marginBottom: 6
  },
  typeLabel: {
    fontSize: 12,
    color: COLORS.text
  },
  typeLabelActive: {
    color: '#fff'
  },
  calendarTypeButtons: {
    flexDirection: 'row',
    gap: 12
  },
  calendarTypeBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  calendarTypeBtnActive: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary
  },
  calendarTypeBtnText: {
    fontSize: 16,
    color: COLORS.text
  },
  calendarTypeBtnTextActive: {
    color: '#fff'
  },
  remindButtons: {
    flexDirection: 'row',
    gap: 12
  },
  remindBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  remindBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  remindBtnText: {
    fontSize: 14,
    color: COLORS.text
  },
  remindBtnTextActive: {
    color: '#fff'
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
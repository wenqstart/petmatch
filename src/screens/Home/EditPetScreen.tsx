import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import { usePetStore } from '../../store';
import { COLORS, PET_BREEDS, PET_PERSONALITIES } from '../../constants';
import { Pet, PetSpecies, PetGender } from '../../types';

export default function EditPetScreen({ route, navigation }: any) {
  const { pet } = route.params as { pet: Pet };
  const { updatePet, deletePet } = usePetStore();

  const [name, setName] = useState(pet.name);
  const [species, setSpecies] = useState<PetSpecies>(pet.species);
  const [breed, setBreed] = useState(pet.breed);
  const [gender, setGender] = useState<PetGender>(pet.gender);
  const [birthDate, setBirthDate] = useState(pet.birthDate);
  const [avatar, setAvatar] = useState(pet.avatar);
  const [personality, setPersonality] = useState(pet.personality);
  const [isNeutered, setIsNeutered] = useState(pet.isNeutered);
  const [weight, setWeight] = useState(pet.weight?.toString() || '');
  const [description, setDescription] = useState(pet.description || '');
  const [ownerMessage, setOwnerMessage] = useState(pet.ownerMessage || '');

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('提示', '请输入宠物昵称');
      return;
    }
    if (!breed) {
      Alert.alert('提示', '请选择品种');
      return;
    }
    if (!birthDate) {
      Alert.alert('提示', '请输入出生日期');
      return;
    }

    await updatePet({
      ...pet,
      name: name.trim(),
      species,
      breed,
      gender,
      birthDate,
      avatar,
      personality: personality || '未知',
      isNeutered,
      weight: weight ? parseFloat(weight) : undefined,
      description: description.trim() || undefined,
      ownerMessage: ownerMessage.trim() || undefined
    });

    Alert.alert('成功', '宠物信息已更新！', [
      { text: '确定', onPress: () => navigation.goBack() }
    ]);
  };

  const handleDelete = () => {
    Alert.alert(
      '确认删除',
      '确定要删除这只宠物吗？此操作不可恢复。',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: async () => {
            await deletePet(pet.id);
            navigation.goBack();
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 头像选择 */}
      <TouchableOpacity style={styles.avatarSection}>
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: avatar }}
            style={styles.avatar}
          />
          <Text style={styles.avatarText}>点击更换头像</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.form}>
        {/* 昵称 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>昵称 *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="请输入宠物昵称"
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        {/* 物种选择 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>物种 *</Text>
          <View style={styles.speciesButtons}>
            {(['dog', 'cat', 'other'] as PetSpecies[]).map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.speciesBtn,
                  species === item && styles.speciesBtnActive
                ]}
                onPress={() => {
                  setSpecies(item);
                  setBreed('');
                }}
              >
                <Text style={[
                  styles.speciesBtnText,
                  species === item && styles.speciesBtnTextActive
                ]}>
                  {item === 'dog' ? '🐕 狗狗' : item === 'cat' ? '🐱 猫咪' : '🐾 其他'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 品种选择 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>品种 *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.breedButtons}>
              {PET_BREEDS[species].map((b: string) => (
                <TouchableOpacity
                  key={b}
                  style={[
                    styles.breedBtn,
                    breed === b && styles.breedBtnActive
                  ]}
                  onPress={() => setBreed(b)}
                >
                  <Text style={[
                    styles.breedBtnText,
                    breed === b && styles.breedBtnTextActive
                  ]}>
                    {b}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* 性别 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>性别 *</Text>
          <View style={styles.genderButtons}>
            <TouchableOpacity
              style={[
                styles.genderBtn,
                gender === 'male' && styles.genderBtnActive
              ]}
              onPress={() => setGender('male')}
            >
              <Text style={[
                styles.genderBtnText,
                gender === 'male' && styles.genderBtnTextActive
              ]}>
                ♂ 弟弟
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.genderBtn,
                gender === 'female' && styles.genderBtnActive
              ]}
              onPress={() => setGender('female')}
            >
              <Text style={[
                styles.genderBtnText,
                gender === 'female' && styles.genderBtnTextActive
              ]}>
                ♀ 妹妹
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 出生日期 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>出生日期 *</Text>
          <TextInput
            style={styles.input}
            value={birthDate}
            onChangeText={setBirthDate}
            placeholder="格式: 2022-01-01"
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        {/* 性格 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>性格</Text>
          <View style={styles.personalityButtons}>
            {PET_PERSONALITIES.map((p: string) => (
              <TouchableOpacity
                key={p}
                style={[
                  styles.personalityBtn,
                  personality === p && styles.personalityBtnActive
                ]}
                onPress={() => setPersonality(p)}
              >
                <Text style={[
                  styles.personalityBtnText,
                  personality === p && styles.personalityBtnTextActive
                ]}>
                  {p}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 绝育状态 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>绝育状态</Text>
          <TouchableOpacity
            style={[
              styles.neuteredBtn,
              isNeutered && styles.neuteredBtnActive
            ]}
            onPress={() => setIsNeutered(!isNeutered)}
          >
            <Text style={[
              styles.neuteredBtnText,
              isNeutered && styles.neuteredBtnTextActive
            ]}>
              {isNeutered ? '✓ 已绝育' : '○ 未绝育'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 体重 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>体重 (kg)</Text>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            placeholder="请输入体重"
            keyboardType="decimal-pad"
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        {/* 详细介绍 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>详细介绍</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="介绍一下你的宠物吧"
            multiline
            numberOfLines={4}
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        {/* 主人寄语 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>主人寄语</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={ownerMessage}
            onChangeText={setOwnerMessage}
            placeholder="想对未来对象的主人说什么？"
            multiline
            numberOfLines={3}
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        {/* 提交按钮 */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>保存修改</Text>
        </TouchableOpacity>

        {/* 删除按钮 */}
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.deleteBtnText}>删除宠物</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: COLORS.card
  },
  avatarContainer: {
    alignItems: 'center'
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.border
  },
  avatarText: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.primary
  },
  form: {
    padding: 16
  },
  inputGroup: {
    marginBottom: 20
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8
  },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top'
  },
  speciesButtons: {
    flexDirection: 'row',
    gap: 12
  },
  speciesBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  speciesBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  speciesBtnText: {
    fontSize: 16,
    color: COLORS.text
  },
  speciesBtnTextActive: {
    color: '#fff'
  },
  breedButtons: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 4
  },
  breedBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  breedBtnActive: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary
  },
  breedBtnText: {
    fontSize: 14,
    color: COLORS.text
  },
  breedBtnTextActive: {
    color: '#fff'
  },
  genderButtons: {
    flexDirection: 'row',
    gap: 12
  },
  genderBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  genderBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  genderBtnText: {
    fontSize: 16,
    color: COLORS.text
  },
  genderBtnTextActive: {
    color: '#fff'
  },
  personalityButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  personalityBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  personalityBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  personalityBtnText: {
    fontSize: 14,
    color: COLORS.text
  },
  personalityBtnTextActive: {
    color: '#fff'
  },
  neuteredBtn: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border
  },
  neuteredBtnActive: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success
  },
  neuteredBtnText: {
    fontSize: 16,
    color: COLORS.text
  },
  neuteredBtnTextActive: {
    color: '#fff'
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20
  },
  submitBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff'
  },
  deleteBtn: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 40
  },
  deleteBtnText: {
    fontSize: 16,
    color: COLORS.error
  }
});
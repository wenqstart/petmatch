import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView
} from 'react-native';
import { usePostStore, usePetStore } from '../../store';
import { COLORS } from '../../constants';

const TOPICS = ['萌宠日常', '宠物趣事', '养宠知识', '宠物穿搭', '美食分享'];

export default function AddPostScreen({ navigation }: any) {
  const { addPost } = usePostStore();
  const { pets } = usePetStore();

  const [content, setContent] = useState('');
  const [topic, setTopic] = useState('');
  const [selectedPetId, setSelectedPetId] = useState('');

  const handleSubmit = async () => {
    if (!content.trim()) {
      Alert.alert('提示', '请输入内容');
      return;
    }

    await addPost({
      userId: 'user1',
      petId: selectedPetId || undefined,
      content: content.trim(),
      images: [],
      topic: topic || undefined,
      isLiked: false
    });

    Alert.alert('成功', '发布成功！', [
      { text: '确定', onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 内容输入 */}
      <View style={styles.inputSection}>
        <TextInput
          style={styles.contentInput}
          value={content}
          onChangeText={setContent}
          placeholder="分享你的萌宠日常..."
          multiline
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      {/* 关联宠物 */}
      {pets.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>关联宠物</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[
                styles.petChip,
                !selectedPetId && styles.petChipActive
              ]}
              onPress={() => setSelectedPetId('')}
            >
              <Text style={[
                styles.petChipText,
                !selectedPetId && styles.petChipTextActive
              ]}>
                不关联
              </Text>
            </TouchableOpacity>
            {pets.map((pet) => (
              <TouchableOpacity
                key={pet.id}
                style={[
                  styles.petChip,
                  selectedPetId === pet.id && styles.petChipActive
                ]}
                onPress={() => setSelectedPetId(pet.id)}
              >
                <Text style={[
                  styles.petChipText,
                  selectedPetId === pet.id && styles.petChipTextActive
                ]}>
                  {pet.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* 话题选择 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>添加话题</Text>
        <View style={styles.topicContainer}>
          {TOPICS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.topicChip,
                topic === t && styles.topicChipActive
              ]}
              onPress={() => setTopic(topic === t ? '' : t)}
            >
              <Text style={[
                styles.topicChipText,
                topic === t && styles.topicChipTextActive
              ]}>
                #{t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 图片上传占位 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>添加图片</Text>
        <TouchableOpacity style={styles.imageUpload}>
          <Text style={styles.imageUploadText}>📷 点击添加图片</Text>
        </TouchableOpacity>
      </View>

      {/* 发布按钮 */}
      <TouchableOpacity
        style={[styles.submitBtn, !content.trim() && styles.submitBtnDisabled]}
        onPress={handleSubmit}
        disabled={!content.trim()}
      >
        <Text style={styles.submitBtnText}>发布</Text>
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
  inputSection: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20
  },
  contentInput: {
    fontSize: 16,
    color: COLORS.text,
    minHeight: 120,
    textAlignVertical: 'top'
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
  petChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  petChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  petChipText: {
    fontSize: 14,
    color: COLORS.text
  },
  petChipTextActive: {
    color: '#fff'
  },
  topicContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  topicChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  topicChipActive: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary
  },
  topicChipText: {
    fontSize: 14,
    color: COLORS.text
  },
  topicChipTextActive: {
    color: '#fff'
  },
  imageUpload: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.border
  },
  imageUploadText: {
    fontSize: 16,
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
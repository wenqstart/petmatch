import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { COLORS, calculateAge } from '../../constants';
import { Pet } from '../../types';

const { width } = Dimensions.get('window');

export default function PetDetailScreen({ route, navigation }: any) {
  const { pet, isOwner } = route.params as { pet: Pet; isOwner?: boolean };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 头部大图 */}
      <View style={styles.headerImage}>
        <Image
          source={{ uri: pet.avatar }}
          style={styles.mainImage}
        />
        <View style={styles.headerOverlay}>
          <Text style={styles.petName}>{pet.name}</Text>
          <View style={styles.headerTags}>
            <View style={[
              styles.genderBadge,
              { backgroundColor: pet.gender === 'male' ? COLORS.male : COLORS.female }
            ]}>
              <Text style={styles.genderBadgeText}>
                {pet.gender === 'male' ? '♂ 弟弟' : '♀ 妹妹'}
              </Text>
            </View>
            {pet.isNeutered && (
              <View style={styles.neuteredBadge}>
                <Text style={styles.neuteredBadgeText}>已绝育</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      <View style={styles.content}>
        {/* 基本信息 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>基本信息</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>品种</Text>
              <Text style={styles.infoValue}>{pet.breed}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>年龄</Text>
              <Text style={styles.infoValue}>{calculateAge(pet.birthDate)}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>性格</Text>
              <Text style={styles.infoValue}>{pet.personality}</Text>
            </View>
            {pet.weight && (
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>体重</Text>
                <Text style={styles.infoValue}>{pet.weight}kg</Text>
              </View>
            )}
          </View>
        </View>

        {/* 详细介绍 */}
        {pet.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>详细介绍</Text>
            <Text style={styles.description}>{pet.description}</Text>
          </View>
        )}

        {/* 主人寄语 */}
        {pet.ownerMessage && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>主人寄语</Text>
            <View style={styles.ownerMessageBox}>
              <Text style={styles.ownerMessage}>{pet.ownerMessage}</Text>
            </View>
          </View>
        )}

        {/* 照片相册 */}
        {pet.photos && pet.photos.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>生活相册</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {pet.photos.map((photo, index) => (
                <Image
                  key={index}
                  source={{ uri: photo }}
                  style={styles.photo}
                />
              ))}
            </ScrollView>
          </View>
        )}

        {/* 操作按钮 */}
        <View style={styles.actions}>
          {!isOwner ? (
            <>
              <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>💬 联系主人</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, styles.actionBtnPrimary]}>
                <Text style={[styles.actionBtnText, styles.actionBtnTextPrimary]}>
                  ❤️ 发起配对
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={[styles.actionBtn, styles.actionBtnPrimary]}
              onPress={() => navigation.navigate('EditPet', { pet })}
            >
              <Text style={[styles.actionBtnText, styles.actionBtnTextPrimary]}>
                ✏️ 编辑资料
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  headerImage: {
    height: 280,
    position: 'relative'
  },
  mainImage: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.border
  },
  headerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.4)'
  },
  petName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8
  },
  headerTags: {
    flexDirection: 'row',
    gap: 8
  },
  genderBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12
  },
  genderBadgeText: {
    color: '#fff',
    fontSize: 14
  },
  neuteredBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: COLORS.secondary
  },
  neuteredBadgeText: {
    color: '#fff',
    fontSize: 14
  },
  content: {
    padding: 16
  },
  section: {
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12
  },
  infoItem: {
    width: (width - 64) / 2,
    backgroundColor: COLORS.card,
    padding: 12,
    borderRadius: 8
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.text
  },
  description: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22
  },
  ownerMessageBox: {
    backgroundColor: '#FFF5F5',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary
  },
  ownerMessage: {
    fontSize: 15,
    color: COLORS.text,
    fontStyle: 'italic',
    lineHeight: 22
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginRight: 8,
    backgroundColor: COLORS.border
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    marginBottom: 40
  },
  actionBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: 'center'
  },
  actionBtnPrimary: {
    backgroundColor: COLORS.primary
  },
  actionBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text
  },
  actionBtnTextPrimary: {
    color: '#fff'
  }
});
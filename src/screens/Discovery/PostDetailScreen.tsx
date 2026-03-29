import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity
} from 'react-native';
import { COLORS, formatDate } from '../../constants';
import { Post } from '../../types';

export default function PostDetailScreen({ route }: any) {
  const { post } = route.params as { post: Post };

  return (
    <ScrollView style={styles.container}>
      {/* 用户信息 */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>🐾</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>宠物主人</Text>
          <Text style={styles.postTime}>{formatDate(post.createdAt)}</Text>
        </View>
      </View>

      {/* 内容 */}
      <Text style={styles.content}>{post.content}</Text>

      {/* 图片 */}
      {post.images && post.images.length > 0 && (
        <View style={styles.imagesContainer}>
          {post.images.map((img, index) => (
            <Image
              key={index}
              source={{ uri: img }}
              style={styles.postImage}
            />
          ))}
        </View>
      )}

      {/* 统计 */}
      <View style={styles.stats}>
        <Text style={styles.statsText}>
          👍 {post.likes} 赞 · 💬 {post.comments} 评论
        </Text>
      </View>

      {/* 评论区占位 */}
      <View style={styles.commentsSection}>
        <Text style={styles.commentsTitle}>评论</Text>
        <Text style={styles.commentsEmpty}>暂无评论，快来抢沙发吧~</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  avatarText: {
    fontSize: 24
  },
  userInfo: {
    flex: 1
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text
  },
  postTime: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4
  },
  content: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
    marginBottom: 16
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16
  },
  postImage: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: COLORS.border
  },
  stats: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border
  },
  statsText: {
    fontSize: 14,
    color: COLORS.textSecondary
  },
  commentsSection: {
    marginTop: 20
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12
  },
  commentsEmpty: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingVertical: 40
  }
});
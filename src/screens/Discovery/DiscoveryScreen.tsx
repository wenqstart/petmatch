import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  RefreshControl
} from 'react-native';
import { usePostStore, usePetStore } from '../../store';
import { COLORS, formatDate } from '../../constants';
import { Post } from '../../types';

export default function DiscoveryScreen({ navigation }: any) {
  const { posts, loadPosts, likePost, loading } = usePostStore();
  const { pets } = usePetStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  };

  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.postCard}>
      {/* 用户信息 */}
      <View style={styles.postHeader}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>🐾</Text>
          </View>
          <View>
            <Text style={styles.userName}>宠物主人</Text>
            <Text style={styles.postTime}>{formatDate(item.createdAt)}</Text>
          </View>
        </View>
        {item.topic && (
          <View style={styles.topicTag}>
            <Text style={styles.topicTagText}>#{item.topic}</Text>
          </View>
        )}
      </View>

      {/* 内容 */}
      <Text style={styles.postContent}>{item.content}</Text>

      {/* 图片 */}
      {item.images && item.images.length > 0 && (
        <View style={styles.imagesContainer}>
          {item.images.map((img, index) => (
            <Image
              key={index}
              source={{ uri: img }}
              style={styles.postImage}
            />
          ))}
        </View>
      )}

      {/* 互动按钮 */}
      <View style={styles.interactionBar}>
        <TouchableOpacity
          style={styles.interactionBtn}
          onPress={() => likePost(item.id)}
        >
          <Text style={styles.interactionIcon}>
            {item.isLiked ? '❤️' : '🤍'}
          </Text>
          <Text style={styles.interactionCount}>{item.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.interactionBtn}
          onPress={() => navigation.navigate('PostDetail', { post: item })}
        >
          <Text style={styles.interactionIcon}>💬</Text>
          <Text style={styles.interactionCount}>{item.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.interactionBtn}>
          <Text style={styles.interactionIcon}>🔗</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* 发布按钮 */}
      <TouchableOpacity
        style={styles.publishBtn}
        onPress={() => navigation.navigate('AddPost')}
      >
        <Text style={styles.publishBtnText}>+ 发布萌宠日常</Text>
      </TouchableOpacity>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>还没有动态</Text>
            <Text style={styles.emptySubtext}>快来发布第一条萌宠动态吧</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  publishBtn: {
    margin: 16,
    padding: 14,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    alignItems: 'center'
  },
  publishBtnText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '500'
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20
  },
  postCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10
  },
  avatarText: {
    fontSize: 20
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text
  },
  postTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2
  },
  topicTag: {
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },
  topicTagText: {
    color: COLORS.primary,
    fontSize: 12
  },
  postContent: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: 12
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12
  },
  postImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: COLORS.border
  },
  interactionBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12
  },
  interactionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24
  },
  interactionIcon: {
    fontSize: 20,
    marginRight: 6
  },
  interactionCount: {
    fontSize: 14,
    color: COLORS.textSecondary
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text
  },
  emptySubtext: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.textSecondary
  }
});
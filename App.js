import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Share,
  FlatList,
} from 'react-native';

export default function App() {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(false);
  const [videos, setVideos] = useState(['শর্ট ভিডিও #1']);

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikes(likes - 1);
    } else {
      setLiked(true);
      setLikes(likes + 1);
    }
  };

  const handleFollow = () => {
    setFollowing(!following);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'ঝলক অফিশিয়াল - নতুন শর্ট ভিডিও প্ল্যাটফর্ম দেখুন!',
      });
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleUpload = () => {
    const nextNumber = videos.length + 1;
    setVideos([...videos, `শর্ট ভিডিও #${nextNumber}`]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ঝলক অফিশিয়াল</Text>
      <Text style={styles.creatorText}>
        মোট ভিডিও: {videos.length} টি • @jholok_creator
      </Text>

      <FlatList
        data={videos}
        keyExtractor={(item, index) => index.toString()}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.videoCard}>
            <Text style={styles.videoText}>{item}</Text>
          </View>
        )}
      />

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.likeBtn} onPress={handleLike}>
          <Text style={styles.btnText}>
            {liked ? '❤️ Liked' : '🤍 Like'} ({likes})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.followBtn, following && styles.followingBtn]}
          onPress={handleFollow}
        >
          <Text style={styles.btnText}>
            {following ? '✓ Following' : '+ Follow'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
          <Text style={styles.btnText}>↗ Share</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload}>
          <Text style={styles.btnText}>+ Upload</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  creatorText: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 16,
  },
  list: {
    flex: 1,
    marginBottom: 16,
  },
  videoCard: {
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  videoText: {
    color: '#f9fafb',
    fontSize: 16,
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 10,
  },
  likeBtn: {
    flex: 1,
    backgroundColor: '#ef4444',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  followBtn: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  followingBtn: {
    backgroundColor: '#10b981',
  },
  shareBtn: {
    flex: 1,
    backgroundColor: '#6366f1',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  uploadBtn: {
    flex: 1,
    backgroundColor: '#f59e0b',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
    

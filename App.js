import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, FlatList, Share } from 'react-native';

export default function App() {
  const [likes, setLikes] = useState(120);
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [videos, setVideos] = useState([
    { id: '1', title: 'Jholok Official First Clip' },
    { id: '2', title: 'Trending Short Video' },
  ]);
  const [newTitle, setNewTitle] = useState('');

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Check out Jholok Official short video app!',
      });
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleUpload = () => {
    if (newTitle.trim() === '') return;
    setVideos([{ id: Date.now().toString(), title: newTitle }, ...videos]);
    setNewTitle('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Jholok Official</Text>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.btn} onPress={handleLike}>
          <Text style={styles.btnText}>{isLiked ? 'Liked' : 'Like'} ({likes})</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={() => setIsFollowing(!isFollowing)}>
          <Text style={styles.btnText}>{isFollowing ? 'Following' : 'Follow'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={handleShare}>
          <Text style={styles.btnText}>Share</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.uploadBox}>
        <TextInput
          style={styles.input}
          placeholder="New video title..."
          value={newTitle}
          onChangeText={setNewTitle}
        />
        <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload}>
          <Text style={styles.btnText}>+ Upload</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={videos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.videoCard}>
            <Text style={styles.videoTitle}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  btn: { backgroundColor: '#111', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  uploadBox: { flexDirection: 'row', marginBottom: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 10, marginRight: 8 },
  uploadBtn: { backgroundColor: '#e11d48', justifyContent: 'center', paddingHorizontal: 14, borderRadius: 8 },
  videoCard: { padding: 14, borderWidth: 1, borderColor: '#eee', borderRadius: 8, marginBottom: 10 },
  videoTitle: { fontSize: 16 },
});

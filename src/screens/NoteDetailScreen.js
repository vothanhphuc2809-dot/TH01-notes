
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';

export default function NoteDetailScreen({
  route,
  navigation
}) {
  const note = route.params?.note;

  if (!note) {
    return (
      <View style={styles.container}>
        <Text>Không tìm thấy ghi chú.</Text>
      </View>
    );
  }

  const deleteNote = () => {
    Alert.alert(
      'Xóa ghi chú',
      'Bạn có chắc chắn muốn xóa ghi chú này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => navigation.deleteNote(note.id)
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>CHI TIẾT GHI CHÚ</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>📝</Text>
        </View>

        <Text style={styles.label}>TIÊU ĐỀ</Text>
        <Text style={styles.title}>{note.title}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>NỘI DUNG</Text>
        <Text style={styles.description}>{note.content}</Text>
      </ScrollView>

      <View style={styles.actions}>
        <Pressable
          style={styles.editButton}
          onPress={() =>
            navigation.editNote(note)
          }
        >
          <Text style={styles.editText}>✏️ Chỉnh sửa</Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={deleteNote}
        >
          <Text style={styles.deleteText}>🗑 Xóa</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5FF',
    padding: 20
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30
  },
  backButton: {
    width: 42,
    height: 42,
    backgroundColor: 'white',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },
  backText: {
    fontSize: 35,
    color: '#8060D9',
    marginTop: -5
  },
  headerTitle: {
    marginLeft: 15,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#8060D9',
    letterSpacing: 1
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 22,
    padding: 22
  },
  iconBox: {
    width: 60,
    height: 60,
    backgroundColor: '#E9E2FF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25
  },
  icon: { fontSize: 30 },
  label: {
    fontSize: 11,
    color: '#9279CE',
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 12
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#30234D',
    lineHeight: 34
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEAF5',
    marginVertical: 25
  },
  description: {
    fontSize: 16,
    lineHeight: 28,
    color: '#625B70'
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20
  },
  editButton: {
    flex: 1,
    backgroundColor: '#8060D9',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center'
  },
  editText: {
    color: 'white',
    fontWeight: 'bold'
  },
  deleteButton: {
    backgroundColor: '#FFE4E9',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center'
  },
  deleteText: {
    color: '#D14D65',
    fontWeight: 'bold'
  }
});

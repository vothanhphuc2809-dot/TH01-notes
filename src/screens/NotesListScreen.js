
import React, { useState } from 'react';
import {
  View, Text, FlatList, Pressable,
  StyleSheet, TextInput, StatusBar
} from 'react-native';
import NoteCard from '../components/NoteCard';

export default function NotesListScreen({
  notes, onAdd, onSelect, onDelete
}) {
  const [search, setSearch] = useState('');

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#F7F5FF" barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.subtitle}>MY PERSONAL SPACE</Text>
          <Text style={styles.heading}>Ghi chú của tôi ✨</Text>
          <Text style={styles.description}>
            Lưu giữ những ý tưởng tuyệt vời
          </Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>📝</Text>
        </View>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm ghi chú..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Tất cả ghi chú</Text>
        <Text style={styles.count}>{notes.length} ghi chú</Text>
      </View>

      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <NoteCard
            note={item}
            index={index}
            onPress={() => onSelect(item)}
            onDelete={() => onDelete(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📒</Text>
            <Text style={styles.emptyTitle}>
              {search ? 'Không tìm thấy ghi chú' : 'Chưa có ghi chú nào'}
            </Text>
            <Text style={styles.emptyText}>
              {search
                ? 'Thử tìm kiếm bằng từ khóa khác nhé!'
                : 'Hãy tạo ghi chú đầu tiên của bạn!'}
            </Text>
          </View>
        }
      />

      <Pressable
        style={styles.addButton}
        onPress={onAdd}
      >
        <Text style={styles.addIcon}>＋</Text>
        <Text style={styles.addText}>Tạo ghi chú mới</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5FF',
    paddingHorizontal: 20,
    paddingTop: 25
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25
  },
  subtitle: {
    fontSize: 10,
    letterSpacing: 2,
    color: '#9279CE',
    fontWeight: 'bold',
    marginBottom: 8
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#30234D'
  },
  description: {
    color: '#9990AA',
    marginTop: 6,
    fontSize: 13
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#E9DFFF',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarText: { fontSize: 25 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 52,
    marginBottom: 27
  },
  searchIcon: {
    fontSize: 27,
    color: '#9279CE',
    marginRight: 10
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#30234D'
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#30234D'
  },
  count: {
    color: '#9279CE',
    fontSize: 12
  },
  list: { paddingBottom: 100 },
  empty: {
    alignItems: 'center',
    marginTop: 70
  },
  emptyIcon: { fontSize: 55, marginBottom: 15 },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#30234D'
  },
  emptyText: {
    color: '#9990AA',
    marginTop: 8,
    textAlign: 'center'
  },
  addButton: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    height: 55,
    backgroundColor: '#8060D9',
    borderRadius: 17,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5
  },
  addIcon: {
    color: 'white',
    fontSize: 25,
    marginRight: 8
  },
  addText: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold'
  }
});

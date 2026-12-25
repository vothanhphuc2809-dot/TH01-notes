
import React from 'react';
import {
  View, Text, Pressable, StyleSheet
} from 'react-native';

const colors = [
  '#FFF0D9',
  '#E9E2FF',
  '#DDF4EA',
  '#FFE4E9'
];

export default function NoteCard({
  note, onPress, onDelete, index = 0
}) {
  const cardColor = colors[index % colors.length];

  return (
    <Pressable
      style={[styles.card, { backgroundColor: cardColor }]}
      onPress={onPress}
    >
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>📌</Text>
        </View>

        <Pressable
          style={styles.deleteButton}
          onPress={onDelete}
        >
          <Text style={styles.deleteText}>×</Text>
        </Pressable>
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {note.title}
      </Text>

      <Text style={styles.content} numberOfLines={3}>
        {note.content}
      </Text>

      <Text style={styles.footer}>
        NHẤN ĐỂ XEM CHI TIẾT →
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 20,
    marginBottom: 15
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.65)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  icon: { fontSize: 18 },
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  deleteText: {
    color: '#D14D65',
    fontSize: 23
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#30234D',
    marginBottom: 8
  },
  content: {
    fontSize: 13,
    lineHeight: 21,
    color: '#6D6578'
  },
  footer: {
    fontSize: 9,
    color: '#827493',
    fontWeight: 'bold',
    marginTop: 17,
    letterSpacing: 1
  }
});

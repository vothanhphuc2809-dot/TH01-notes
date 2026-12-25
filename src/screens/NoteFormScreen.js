
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';

export default function NoteFormScreen({ route, navigation }) {
  const note = route.params?.note;

  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

const saveNote = () => {
  // Kiểm tra tiêu đề
  if (title.trim() === '') {
    if (Platform.OS === 'web') {
      window.alert('Vui lòng nhập tiêu đề!');
    } else {
      Alert.alert('Thông báo', 'Vui lòng nhập tiêu đề!');
    }
    return;
  }

  // Kiểm tra nội dung
  if (content.trim() === '') {
    if (Platform.OS === 'web') {
      window.alert('Vui lòng nhập nội dung!');
    } else {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung!');
    }
    return;
  }

  const newNote = {
    id: note?.id || Date.now().toString(),
    title: title.trim(),
    content: content.trim()
  };

  navigation.saveNote(newNote);
};

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.heading}>
          {note ? '✏️ Sửa ghi chú' : '📝 Thêm ghi chú mới'}
        </Text>

        <Text style={styles.description}>
          Hãy nhập thông tin ghi chú của bạn.
        </Text>

        {/* TIÊU ĐỀ */}
        <Text style={styles.label}>Tiêu đề</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề ghi chú..."
          value={title}
          onChangeText={setTitle}
          maxLength={100}
        />

        {/* NỘI DUNG */}
        <Text style={styles.label}>Nội dung</Text>

        <TextInput
          style={[styles.input, styles.content]}
          placeholder="Nhập nội dung ghi chú..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
          maxLength={2000}
        />

        {/* NÚT LƯU */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPress={saveNote}
        >
          <Text style={styles.buttonText}>
            💾 {note ? 'Cập nhật ghi chú' : 'Lưu ghi chú'}
          </Text>
        </Pressable>

        {/* NÚT HỦY */}
        <Pressable
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>
            Hủy và quay lại
          </Text>
        </Pressable>

        <Text style={styles.footer}>
          Notes App - TH01 React Native
        </Text>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// GIAO DIỆN
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    padding: 20
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#312E81',
    marginBottom: 10
  },

  description: {
    fontSize: 14,
    color: '#888',
    marginBottom: 30
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333'
  },

  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB'
  },

  content: {
    height: 200
  },

  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    elevation: 3
  },

  buttonPressed: {
    opacity: 0.8
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  },

  cancelButton: {
    padding: 15,
    marginTop: 10
  },

  cancelText: {
    color: '#666',
    textAlign: 'center',
    fontSize: 15
  },

  footer: {
    textAlign: 'center',
    color: '#AAA',
    marginTop: 25,
    marginBottom: 20,
    fontSize: 12
  }

});

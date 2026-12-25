
import React, { useState } from 'react';
import { Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [notes, setNotes] = useState([]);

  // Thêm hoặc cập nhật ghi chú
  const saveNote = (note) => {
    setNotes(current => {
      const exists = current.some(item => item.id === note.id);

      if (exists) {
        return current.map(item =>
          item.id === note.id ? note : item
        );
      }

      return [note, ...current];
    });
  };

  // Xóa ghi chú
  const deleteNote = (id) => {
    setNotes(current =>
      current.filter(item => item.id !== id)
    );
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#F7F5FF' },
          headerTintColor: '#8060D9',
          headerTitleStyle: { fontWeight: 'bold' },
          headerShadowVisible: false
        }}
      >

        {/* MÀN HÌNH DANH SÁCH */}
        <Stack.Screen
          name="NotesList"
          options={{ title: 'Ghi chú của tôi 📝' }}
        >
          {({ navigation }) => (
            <NotesListScreen
              notes={notes}
              onAdd={() => navigation.navigate('NoteForm')}
              onSelect={(note) =>
                navigation.navigate('NoteDetail', { note })
              }
              onDelete={(id) => {
                Alert.alert(
                  'Xóa ghi chú',
                  'Bạn có chắc muốn xóa ghi chú này?',
                  [
                    { text: 'Hủy', style: 'cancel' },
                    {
                      text: 'Xóa',
                      style: 'destructive',
                      onPress: () => deleteNote(id)
                    }
                  ]
                );
              }}
            />
          )}
        </Stack.Screen>

        {/* MÀN HÌNH CHI TIẾT */}
        <Stack.Screen
          name="NoteDetail"
          options={{ title: 'Chi tiết ghi chú' }}
        >
          {({ route, navigation }) => {
            const note = notes.find(
              item => item.id === route.params?.note?.id
            );

            return (
              <NoteDetailScreen
                route={{
                  ...route,
                  params: { ...route.params, note }
                }}
                navigation={{
                  ...navigation,

                  // Chuyển sang màn hình sửa
                  editNote: (selectedNote) =>
                    navigation.navigate('NoteForm', {
                      note: selectedNote
                    }),

                  // Xóa và quay lại danh sách
                  deleteNote: (id) => {
                    deleteNote(id);
                    navigation.popToTop();
                  }
                }}
              />
            );
          }}
        </Stack.Screen>

        {/* MÀN HÌNH THÊM / SỬA */}
        <Stack.Screen
          name="NoteForm"
          options={{ title: 'Thêm / Sửa ghi chú' }}
        >
          {({ route, navigation }) => (
            <NoteFormScreen
              route={route}
              navigation={{
                ...navigation,
                saveNote: (note) => {
                  saveNote(note);
                  navigation.popToTop();
                }
              }}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}

/**
 * TASK 4: Todo Application with local persistence   (Easy · 40 min)
 * Full brief: open the task in the app, or src/interview/questions/todoApp.ts
 *
 * Grade it with:  npm run test:starter -- todoApp
 */
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {Button, Searchbar, Text, TextInput } from 'react-native-paper';
import { createId } from '../../utils/format';

// import AsyncStorage from '@react-native-async-storage/async-storage';
// import type { Todo, TodoFilter } from '../../types';

// Use this exact key so the tests can find your saved data.
export const TODO_STORAGE_KEY = '@practice/todos';

// TODO 1: Input (placeholder "What needs to be done?") + "Add" button. Reject empty titles
//         with the message "Task title cannot be empty".
// TODO 2: List todos; tapping the checkbox (accessibilityLabel "Toggle <title>") toggles completed.
// TODO 3: Edit ("Edit <title>" -> input testID "todo-edit-input" -> "Save") and delete ("Delete <title>").
// TODO 4: Filter buttons: "All" / "Pending" / "Completed".
// TODO 5: Persist to AsyncStorage (TODO_STORAGE_KEY) and restore on launch.

export default function TodoStarter() {
  const [todos, setTodos]= useState<any>([]);
  const [newTitle,setIsHydrated]=useState("");
  const [filter,setFilter]=useState('')
  const addTodo=()=>{
    const title=newTitle.trim();
    setTodos((previous:any) => [{ id: createId(), title, completed: false, createdAt: Date.now() }, ...previous]);
  }

  return (
    <View style={styles.container}>
      <Text variant="titleMedium">Todo app: start coding here</Text>
      
      <View style={styles.container}>
        <TextInput
         mode='outlined'
         placeholder='type here'
         value={""}
         onChangeText={()=>{

         }}

        >
          <Button 
             mode="contained" 
             onPress={addTodo}
            >
              Add
          </Button>

        </TextInput>
      </View>
       

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});

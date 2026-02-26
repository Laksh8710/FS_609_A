import { createSlice } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    // 1. Logic to Add Task
    addTask: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, completed: false });
    },
    // 2. Logic to Change Status (Check/Uncheck)
    toggleStatus: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) { todo.completed = !todo.completed; }
    },
    // 3. Logic to Delete Task
    deleteTask: (state, action) => {
      return state.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTask, toggleStatus, deleteTask } = todoSlice.actions;
export default todoSlice.reducer;
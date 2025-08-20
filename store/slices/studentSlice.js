import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  currentStudent: null,
};

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: (state, action) => {
      const newStudent = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      state.list.push(newStudent);
    },
    updateStudent: (state, action) => {
      const index = state.list.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...action.payload };
      }
    },
    deleteStudent: (state, action) => {
      state.list = state.list.filter(s => s.id !== action.payload);
    },
    setCurrentStudent: (state, action) => {
      state.currentStudent = action.payload;
    },
  },
});

export const { addStudent, updateStudent, deleteStudent, setCurrentStudent } = studentSlice.actions;
export default studentSlice.reducer;
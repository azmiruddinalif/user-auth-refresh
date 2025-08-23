import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userCreated: JSON.parse(localStorage.getItem("userCreated")) || false,
  users: JSON.parse(localStorage.getItem("users")) || [],
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.users.push(action.payload);
      state.userCreated = true;
      localStorage.setItem("users", JSON.stringify(state.users));
      localStorage.setItem("userCreated", JSON.stringify(state.userCreated));
    },
    editUser: (state, action) => {
      state.users = state.users.map((u) =>
        u.id === action.payload.id ? action.payload : u
      );
      localStorage.setItem("users", JSON.stringify(state.users));
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
      localStorage.setItem("users", JSON.stringify(state.users));
      if (state.users.length === 0) {
        state.userCreated = false;
        localStorage.setItem("userCreated", JSON.stringify(false));
      }
    },
  },
});

export const { addUser, editUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;

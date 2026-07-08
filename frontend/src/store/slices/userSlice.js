import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '@/api/axios';

const initialState = {
  currentUser: null,
  currentRole: null,
  status: 'idle',
  response: null,
  error: null,
};

export const loginUser = createAsyncThunk(
  'user/loginUser',
  async ({ fields, address }) => {
    const result = await axios.post(`/${address}Login`, fields);
    return result.data;
  }
);

export const registerUser = createAsyncThunk(
  'user/registerUser',
  async ({ fields, address }) => {
    const result = await axios.post(`/${address}Reg`, fields);
    return result.data;
  }
);

export const updateUser = createAsyncThunk(
  'user/updateUser',
  async ({ fields, id, address }) => {
    const result = await axios.put(`/${address}/${id}`, fields);
    return result.data;
  }
);

export const deleteUser = createAsyncThunk(
  'user/deleteUser',
  async ({ id, address }) => {
    const result = await axios.delete(`/${address}/${id}`);
    return result.data;
  }
);

export const getUserDetail = createAsyncThunk(
  'user/getUserDetail',
  async ({ id, address }) => {
    const result = await axios.get(`/${address}/${id}`);
    return result.data;
  }
);

export const getUsers = createAsyncThunk(
  'user/getUsers',
  async ({ id, address }) => {
    const result = await axios.get(`/${address}s/${id}`);
    return result.data;
  }
);

export const deleteUsers = createAsyncThunk(
  'user/deleteUsers',
  async ({ id, address }) => {
    const result = await axios.delete(`/${address}s/${id}`);
    return result.data;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.currentUser = null;
      state.currentRole = null;
      state.status = 'idle';
      state.response = null;
      state.error = null;
      localStorage.removeItem('user');
      localStorage.removeItem('role');
    },
    setUser: (state, action) => {
      state.currentUser = action.payload.user;
      state.currentRole = action.payload.role;
    },
    clearResponse: (state) => {
        state.response = null;
        state.error = null;
        state.status = 'idle';
      },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'success';
        state.currentUser = action.payload;
        state.response = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(updateUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.status = 'success';
        state.currentUser = action.payload;
        state.response = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(deleteUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(getUserDetail.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getUserDetail.fulfilled, (state, action) => {
        state.status = 'success';
        state.currentUser = action.payload;
      })
      .addCase(getUserDetail.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(getUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(deleteUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteUsers.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
      })
      .addCase(deleteUsers.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      });
  },
});

export const { logout, setUser, clearResponse } = userSlice.actions;
export default userSlice.reducer;
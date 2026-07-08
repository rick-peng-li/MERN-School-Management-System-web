import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '@/api/axios';

const initialState = {
  notices: [],
  status: 'idle',
  response: null,
  error: null,
};

export const createNotice = createAsyncThunk(
  'notice/createNotice',
  async (fields) => {
    const result = await axios.post('/NoticeCreate', fields);
    return result.data;
  }
);

export const getNotices = createAsyncThunk(
  'notice/getNotices',
  async (id) => {
    const result = await axios.get(`/NoticeList/${id}`);
    return result.data;
  }
);

export const updateNotice = createAsyncThunk(
  'notice/updateNotice',
  async ({ id, fields }) => {
    const result = await axios.put(`/Notice/${id}`, fields);
    return result.data;
  }
);

export const deleteNotice = createAsyncThunk(
  'notice/deleteNotice',
  async (id) => {
    const result = await axios.delete(`/Notice/${id}`);
    return result.data;
  }
);

const noticeSlice = createSlice({
  name: 'notice',
  initialState,
  reducers: {
    clearResponse: (state) => {
      state.response = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createNotice.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createNotice.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
        state.notices.push(action.payload);
      })
      .addCase(createNotice.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(getNotices.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getNotices.fulfilled, (state, action) => {
        state.status = 'success';
        state.notices = action.payload;
      })
      .addCase(getNotices.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(updateNotice.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateNotice.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
        state.notices = state.notices.map(n => n._id === action.payload._id ? action.payload : n);
      })
      .addCase(updateNotice.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(deleteNotice.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteNotice.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
        state.notices = state.notices.filter(n => n._id !== action.payload._id);
      })
      .addCase(deleteNotice.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      });
  },
});

export const { clearResponse } = noticeSlice.actions;
export default noticeSlice.reducer;
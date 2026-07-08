import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '@/api/axios';

const initialState = {
  complains: [],
  status: 'idle',
  response: null,
  error: null,
};

export const createComplain = createAsyncThunk(
  'complain/createComplain',
  async (fields) => {
    const result = await axios.post('/ComplainCreate', fields);
    return result.data;
  }
);

export const getComplains = createAsyncThunk(
  'complain/getComplains',
  async (id) => {
    const result = await axios.get(`/ComplainList/${id}`);
    return result.data;
  }
);

const complainSlice = createSlice({
  name: 'complain',
  initialState,
  reducers: {
    clearResponse: (state) => {
      state.response = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createComplain.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createComplain.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
        state.complains.push(action.payload);
      })
      .addCase(createComplain.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(getComplains.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getComplains.fulfilled, (state, action) => {
        state.status = 'success';
        state.complains = action.payload;
      })
      .addCase(getComplains.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      });
  },
});

export const { clearResponse } = complainSlice.actions;
export default complainSlice.reducer;
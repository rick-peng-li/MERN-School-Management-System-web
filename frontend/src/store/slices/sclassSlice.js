import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '@/api/axios';

const initialState = {
  sclasses: [],
  status: 'idle',
  response: null,
  error: null,
};

export const createSclass = createAsyncThunk(
  'sclass/createSclass',
  async (fields) => {
    const result = await axios.post('/SclassCreate', fields);
    return result.data;
  }
);

export const getSclasses = createAsyncThunk(
  'sclass/getSclasses',
  async (id) => {
    const result = await axios.get(`/SclassList/${id}`);
    return result.data;
  }
);

export const deleteSclass = createAsyncThunk(
  'sclass/deleteSclass',
  async (id) => {
    const result = await axios.delete(`/Sclass/${id}`);
    return result.data;
  }
);

export const deleteSclasses = createAsyncThunk(
  'sclass/deleteSclasses',
  async (id) => {
    const result = await axios.delete(`/Sclasses/${id}`);
    return result.data;
  }
);

const sclassSlice = createSlice({
  name: 'sclass',
  initialState,
  reducers: {
    clearResponse: (state) => {
        state.response = null;
        state.error = null;
        state.status = 'idle';
      },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createSclass.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createSclass.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
        state.sclasses.push(action.payload);
      })
      .addCase(createSclass.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(getSclasses.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getSclasses.fulfilled, (state, action) => {
        state.status = 'success';
        state.sclasses = action.payload;
      })
      .addCase(getSclasses.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(deleteSclass.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteSclass.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
        state.sclasses = state.sclasses.filter(s => s._id !== action.payload._id);
      })
      .addCase(deleteSclass.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(deleteSclasses.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteSclasses.fulfilled, (state, action) => {
        state.status = 'success';
        state.response = action.payload;
        state.sclasses = [];
      })
      .addCase(deleteSclasses.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      });
  },
});

export const { clearResponse } = sclassSlice.actions;
export default sclassSlice.reducer;
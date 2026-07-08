import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import sclassReducer from './slices/sclassSlice';
import noticeReducer from './slices/noticeSlice';
import complainReducer from './slices/complainSlice';

export default configureStore({
  reducer: {
    user: userReducer,
    sclass: sclassReducer,
    notice: noticeReducer,
    complain: complainReducer,
  },
});
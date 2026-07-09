import { configureStore } from '@reduxjs/toolkit';
import songsReducer from './songsSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
  reducer: {
    songs: songsReducer,
    theme: themeReducer,
  },
});
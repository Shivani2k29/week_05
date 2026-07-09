import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import mockSongs from '../data/mockSongs';

// Simulates an API call using a delay (acts like a real network request)
export const fetchSongs = createAsyncThunk('songs/fetchSongs', async () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // change to reject() to test error state
      resolve(mockSongs);
      // reject('Error');
    }, 1500);
  });
});

const songsSlice = createSlice({
  name: 'songs',
  initialState: {
    songsData: [],
    genreListData: ['Pop', 'Hip-Hop', 'Rock'],
    loading: false,
    error: null,
    currentSong: null,
    isPlaying: false,
  },
  reducers: {
    playSong: (state, action) => {
      state.currentSong = action.payload;
      state.isPlaying = true;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.songsData = action.payload;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.loading = false;
        state.error = 'Failed to load songs. Please try again.';
      });
  },
});

export const { playSong, togglePlay } = songsSlice.actions;
export default songsSlice.reducer;
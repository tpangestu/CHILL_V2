import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getMovie, createMovie, updateMovie, deleteMovie } from '../services/api';

// Async thunk untuk fetch semua movies
export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getMovie();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch movies');
    }
  }
);

// Async thunk untuk menambah movie baru
export const addMovie = createAsyncThunk(
  'movies/addMovie',
  async (movieData, { rejectWithValue }) => {
    try {
      const response = await createMovie(movieData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to add movie');
    }
  }
);

// Async thunk untuk update movie
export const editMovie = createAsyncThunk(
  'movies/editMovie',
  async ({ id, movieData }, { rejectWithValue }) => {
    try {
      const response = await updateMovie(id, movieData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to update movie');
    }
  }
);

// Async thunk untuk delete movie
export const removeMovie = createAsyncThunk(
  'movies/removeMovie',
  async (id, { rejectWithValue }) => {
    try {
      await deleteMovie(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to delete movie');
    }
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch movies
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add movie
      .addCase(addMovie.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addMovie.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Edit movie
      .addCase(editMovie.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editMovie.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(movie => movie.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(editMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Remove movie
      .addCase(removeMovie.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeMovie.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(movie => movie.id !== action.payload);
      })
      .addCase(removeMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = moviesSlice.actions;
export default moviesSlice.reducer;

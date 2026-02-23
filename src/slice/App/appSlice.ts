import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { RootState } from '@src/app';

export const updatePrevPath = createAsyncThunk('app/updatePrevPath', async (body: string, { rejectWithValue }) => {
  try {
    return body;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

interface AppState {
  store: any;
  isHasData: boolean;
  isLoading: boolean;
  isLoadingCategory: boolean;
  isHasDataCategory: boolean;
  categories: any[];
  prevPath: string;
}

const initialState: AppState = {
  store: {},
  categories: [],
  isHasData: false,
  isLoading: true,
  isLoadingCategory: true,
  isHasDataCategory: false,
  prevPath: '/',
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setUserCategoriesLoading(state, { payload }) {
      state.isLoadingCategory = payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(updatePrevPath.fulfilled, (state, { payload }) => {
      state.prevPath = payload as string;
    });
  },
});

const { actions, reducer: appReducer } = appSlice;

export const { setUserCategoriesLoading } = actions;

export default appReducer;

export const selectAppState = (state: RootState): AppState => state.app as AppState;

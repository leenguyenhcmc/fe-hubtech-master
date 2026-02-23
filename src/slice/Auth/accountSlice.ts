import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { EntityApi, FindOptions, UpdateUserEmailBody, UpdateUserPhoneNumberBody } from '@src/api';
import { RootState } from '@src/app';

import { findOneEntityWithAuth, findOneEntity } from '../App';
// eslint-disable-next-line import/no-cycle
import { logout, refreshAccessToken } from './authSlice';

export const findAccount = createAsyncThunk('account/findAccount', async (option: FindOptions, { rejectWithValue }) => {
  try {
    const response = await EntityApi.find(option);

    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const findEntityWithAuth = createAsyncThunk<any, void, { rejectValue: { message: string } }>(
  'account/findEntityWithAuth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await EntityApi.findWithAuth();
      return response;
    } catch (error: any) {
      if (!error.response) {
        throw error;
      }

      return rejectWithValue(error.response.data);
    }
  }
);

export const findOneUser = createAsyncThunk<any, { id: string }, { rejectValue: { message: string } }>(
  'account/findOneUser',
  async ({ id }, { rejectWithValue }) => {
    try {
      const response = await EntityApi.findOneUser(id);
      return response;
    } catch (error: any) {
      if (!error.response) {
        throw error;
      }

      return rejectWithValue(error.response.data);
    }
  }
);

export const updateUserPhoneNumber = createAsyncThunk<
  any,
  UpdateUserPhoneNumberBody,
  { rejectValue: { message: string } }
>('account/updateEntityInfo', async (body, { rejectWithValue }) => {
  try {
    const response = await EntityApi.updateUserPhoneNumber(body);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const updateUserEmail = createAsyncThunk<any, UpdateUserEmailBody, { rejectValue: { message: string } }>(
  'account/updateEntityInfo',
  async (body, { rejectWithValue }) => {
    try {
      const response = await EntityApi.updateUserEmail(body);
      return response;
    } catch (error: any) {
      if (!error.response) {
        throw error;
      }

      return rejectWithValue(error.response.data);
    }
  }
);

export const createCustomDomain = createAsyncThunk<any, any, { rejectValue: { message: string } }>(
  'account/createCustomDomain',
  async (body: any, { rejectWithValue }) => {
    try {
      const response = await EntityApi.createCustomDomain(body);

      return response;
    } catch (error: any) {
      if (!error.response) {
        throw error;
      }

      return rejectWithValue(error.response.data);
    }
  }
);

interface AccountState {
  list: Array<any>;
  isListLoading: boolean;
  isLoading: boolean;
  user: any;
  item: any;
}

const initialState: AccountState = {
  list: [],
  isListLoading: true,
  isLoading: false,
  user: undefined,
  item: undefined,
};

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    resetAccount(state: any) {
      Object.entries(initialState).forEach((item: any) => {
        const [key, value] = item;
        state[key as string] = value;
      });
    },
  },
  extraReducers: builder => {
    builder.addCase(findEntityWithAuth.pending, (state, { payload }) => {
      state.isListLoading = true;
    });
    builder.addCase(logout.fulfilled, state => {
      state.isListLoading = initialState.isListLoading;
      state.list = initialState.list;
      state.user = initialState.user;
      state.item = initialState.item;
    });
    builder.addCase(findEntityWithAuth.fulfilled, (state, { payload }) => {
      const { data } = payload;
      state.list = data;
      state.isListLoading = false;
    });
    builder.addCase(findOneEntity.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(findOneEntity.rejected, state => {
      state.isLoading = false;
    });
    builder.addCase(findOneEntity.fulfilled, (state, { payload }) => {
      const { data } = payload;
      state.isLoading = false;
      if (state.user?.id === data?.id) {
        state.user = { ...state.user, ...data };
      } else {
        state.user = data;
      }
    });
    builder.addCase(findOneUser.fulfilled, (state, { payload }) => {
      const { data } = payload;
      if (state.user?.id === data.id) {
        state.user = { ...state.user, ...data };
      } else {
        state.user = data;
      }
    });
    builder.addCase(findOneEntityWithAuth.fulfilled, (state, { payload }) => {
      const { data } = payload;
      if (state.user?.id === data.id) {
        state.user = { ...state.user, ...data };
      } else {
        state.user = data;
      }
    });
    builder.addCase(createCustomDomain.fulfilled, (state, { payload }) => {
      if (state.user?.id === payload?.id) {
        state.user = { ...state.user, ...payload };
      } else {
        state.user = payload;
      }
    });
    builder.addCase(refreshAccessToken.rejected, (state, { payload }) => {
      resetAccount();
    });
  },
});

const { actions, reducer: accountReducer } = accountSlice;

export default accountReducer;

export const { resetAccount } = actions;

export const selectAccount = (state: RootState): AccountState => state.account as AccountState;

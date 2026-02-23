/* eslint-disable import/order */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  AuthApi,
  Credentials,
  EntityApi,
  EntityInfo,
  LoginWithFacebookBody,
  LoginWithGoogleBody,
  OtpResetPasswordApi,
  ResetPasswordBody,
  SendResetPasswordTokenBody,
  UpdatePasswordBody,
  VerifyOtpToGetTokenBodyDto,
} from '@src/api';
import { updateTokenBearer as updateTokenBearerEntityService } from '@src/api/services/entity';
import { updateTokenBearer as updateTokenBearerIdentityService } from '@src/api/services/identity';
import { RootState } from '@src/app';
import { REFRESH_TOKEN, USER_ID, SELECTED_ENTITY } from '@src/styled';
import JWTDecode from 'jwt-decode';

import { findOneEntity, findOneEntityWithAuth } from '../App/entitySlice';

export type AccessToken = {
  accessToken: string;
  refreshToken: string;
};

export const updateEntityInfo = createAsyncThunk<
  any,
  { id: string; body: EntityInfo },
  { rejectValue: { message: string } }
>('account/updateEntityInfo', async ({ id, body }, { rejectWithValue }) => {
  try {
    const response = await EntityApi.updateEntityInfo(id, body);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const login = createAsyncThunk<AccessToken, Credentials, { rejectValue: { message: string } }>(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      let response;
      if (credentials.phoneNumber) {
        delete credentials.email;
        response = await AuthApi.login(credentials);
      } else if (credentials.email) {
        delete credentials.phoneNumber;
        response = await AuthApi.loginWithEmail(credentials);
      } else {
        throw Error('Invalid params!');
      }
      return response.data as AccessToken;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const loginWithFacebook = createAsyncThunk<any, LoginWithFacebookBody, { rejectValue: { message: string } }>(
  'auth/login',
  async (body, { rejectWithValue }) => {
    try {
      const response = await AuthApi.loginWithFacebook(body);
      return response.data as AccessToken;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const loginWithGoogle = createAsyncThunk<any, LoginWithGoogleBody, { rejectValue: { message: string } }>(
  'auth/login',
  async (body, { rejectWithValue }) => {
    try {
      const response = await AuthApi.loginWithGoogle(body);
      return response.data as AccessToken;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const refreshAccessToken = createAsyncThunk<AccessToken, void, { rejectValue: { message: string } }>(
  'auth/refreshAccessToken',
  async (_, { rejectWithValue }) => {
    try {
      const refreshToken = localStorage?.getItem(REFRESH_TOKEN) || '';

      const response: any = await AuthApi.refreshAccessToken(refreshToken);
      return response.data as AccessToken;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const logout = createAsyncThunk<any, void, { rejectValue: { message: string } }>(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      const response = await AuthApi.logout();
      return response;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const createUser = createAsyncThunk('auth/createUser', async (body: any, { rejectWithValue }) => {
  try {
    const response = await EntityApi.createUser(body);

    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const createEntity = createAsyncThunk('auth/createEntity', async (body: any, { rejectWithValue }) => {
  try {
    const response = await EntityApi.create(body);

    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const changePassword = createAsyncThunk<any, UpdatePasswordBody, { rejectValue: { message: string } }>(
  'auth/changePassword',
  async (body, { rejectWithValue }) => {
    try {
      const response = await EntityApi.updatePassword(body);
      return response;
    } catch (error: any) {
      if (!error.response) {
        throw error;
      }

      return rejectWithValue(error.response.data);
    }
  }
);

export const resetPassword = createAsyncThunk<any, ResetPasswordBody, { rejectValue: { message: string } }>(
  'auth/resetPassword',
  async (body, { rejectWithValue }) => {
    try {
      const response = await AuthApi.resetPassword(body);
      return response;
    } catch (error: any) {
      if (!error.response) {
        throw error;
      }

      return rejectWithValue(error.response.data);
    }
  }
);

export const sendResetPasswordOTP = createAsyncThunk<
  any,
  SendResetPasswordTokenBody,
  { rejectValue: { message: string } }
>('auth/sendResetPasswordOTP', async (body, { rejectWithValue }) => {
  try {
    const response = await EntityApi.sendResetPasswordOTP(body);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const verifyOTPToGetResetPasswordToken = createAsyncThunk<
  any,
  VerifyOtpToGetTokenBodyDto,
  { rejectValue: { message: string } }
>('auth/verifyOTPToGetResetPasswordToken', async (body, { rejectWithValue }) => {
  try {
    const response = await OtpResetPasswordApi.verifyOTPToGetToken(body);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

interface User {
  sub: string;
  fullName: string;
  displayName: string;
  avatar: string;
  email: string;
}

interface AuthState {
  isInitAuth: boolean;
  isCheckAuthLoading: boolean;
  isAuthenticated: boolean;
  isLogout: boolean;
  accessToken: string;
  item: any;
}

const initialState: AuthState = {
  isInitAuth: false,
  isCheckAuthLoading: true,
  isAuthenticated: false,
  isLogout: false,
  accessToken: '',
  item: {},
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(login.fulfilled, (state, { payload }) => {
        const { accessToken, refreshToken } = payload;
        const { sub: id, fullName, displayName, avatar, email }: User = JWTDecode(accessToken);

        state.isAuthenticated = true;
        state.isLogout = false;
        state.accessToken = accessToken;
        state.item = {
          id,
          fullName,
          displayName,
          avatar,
          email,
        };

        localStorage.setItem(USER_ID, id);
        localStorage.setItem(REFRESH_TOKEN, refreshToken);

        updateTokenBearerEntityService(`Bearer ${accessToken}`);
        updateTokenBearerIdentityService(`Bearer ${accessToken}`);
      })

      .addCase(refreshAccessToken.pending, state => {
        state.isCheckAuthLoading = true;
      })
      .addCase(refreshAccessToken.rejected, state => {
        state.isCheckAuthLoading = false;
        state.isInitAuth = true;
        state.isAuthenticated = false;
        state.isLogout = true;
        state.accessToken = '';
        state.item = {};

        localStorage.removeItem(USER_ID);
        localStorage.removeItem(REFRESH_TOKEN);
        localStorage.removeItem(SELECTED_ENTITY);

        updateTokenBearerEntityService('');
        updateTokenBearerIdentityService('');
      })
      .addCase(refreshAccessToken.fulfilled, (state, { payload }) => {
        const { accessToken } = payload;
        const { sub: id, fullName, displayName, avatar, email }: User = JWTDecode(accessToken);

        state.isAuthenticated = true;
        state.isCheckAuthLoading = false;
        state.isLogout = false;
        state.accessToken = accessToken;
        state.item = {
          id,
          fullName,
          displayName,
          avatar,
          email,
        };

        localStorage.setItem(USER_ID, id);

        updateTokenBearerEntityService(`Bearer ${accessToken}`);
        updateTokenBearerIdentityService(`Bearer ${accessToken}`);
        state.isInitAuth = true;
      })
      .addCase(logout.fulfilled, state => {
        state.isAuthenticated = false;
        state.isLogout = true;
        state.accessToken = '';
        state.item = {};
        state.isCheckAuthLoading = false;

        localStorage.removeItem(USER_ID);
        localStorage.removeItem(REFRESH_TOKEN);
        localStorage.removeItem(SELECTED_ENTITY);

        updateTokenBearerEntityService('');
        updateTokenBearerIdentityService('');
      })
      .addCase(findOneEntity.fulfilled, (state, { payload }) => {
        const { data } = payload;
        if (data.id === state.item.id) {
          state.item = { ...state.item, ...data };
        }
      })
      .addCase(findOneEntityWithAuth.fulfilled, (state, { payload }) => {
        const { data } = payload;
        if (data.id === state.item.id) {
          state.item = { ...state.item, ...data };
        }
      })
      .addCase(updateEntityInfo.fulfilled, (state, { payload }) => {
        const { data } = payload;
        if (data.id === state.item.id) {
          state.item = { ...state.item, ...data };
        }
      });
  },
});

const { reducer: authReducer } = authSlice;

export default authReducer;

export const selectAuth = (state: RootState): AuthState => state.auth as AuthState;

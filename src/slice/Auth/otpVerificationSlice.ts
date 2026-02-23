import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import {
  OtpVerificationApi,
  SendEmailBodyDto,
  SendPhoneBodyDto,
  VerifyEmailBodyDto,
  VerifyPhoneBodyDto,
} from '@src/api';

export const sendPhoneOTP = createAsyncThunk<any, SendPhoneBodyDto, { rejectValue: { message: string } }>(
  'otpVerification/sendPhoneOTP',
  async (data, { rejectWithValue }) => {
    try {
      const response = await OtpVerificationApi.sendPhoneOTP(data);
      return response;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const verifyPhoneOTP = createAsyncThunk<any, VerifyPhoneBodyDto, { rejectValue: { message: string } }>(
  'otpVerification/verifyPhoneOTP',
  async (data, { rejectWithValue }) => {
    try {
      const response = await OtpVerificationApi.verifyPhoneOTP(data);
      return response.data;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const sendEmailOTP = createAsyncThunk<any, SendEmailBodyDto, { rejectValue: { message: string } }>(
  'otpVerification/sendEmailOTP',
  async (data, { rejectWithValue }) => {
    try {
      const response = await OtpVerificationApi.sendEmailOTP(data);
      return response;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const verifyEmailOTP = createAsyncThunk<any, VerifyEmailBodyDto, { rejectValue: { message: string } }>(
  'otpVerification/verifyEmailOTP',
  async (data, { rejectWithValue }) => {
    try {
      const response = await OtpVerificationApi.verifyEmailOTP(data);
      return response.data;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

interface OtpVerificationState {}

const initialState: OtpVerificationState = {};

const otpVerificationSlice = createSlice({
  name: 'otpVerification',
  initialState,
  reducers: {},
});

const { reducer: otpVerificationReducer } = otpVerificationSlice;

export default otpVerificationReducer;

/* eslint-disable no-useless-catch */
import { entityService } from './services';

const pathname = '/otp-verifications';

export const OtpVerificationApi = {
  sendPhoneOTP: async (body: SendPhoneBodyDto) => {
    try {
      const response = await entityService.post(`${pathname}/phone`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  verifyPhoneOTP: async (body: VerifyPhoneBodyDto) => {
    try {
      const response = await entityService.post(`${pathname}/verify-phone`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  sendEmailOTP: async (body: SendEmailBodyDto) => {
    try {
      const response = await entityService.post(`${pathname}/email`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  verifyEmailOTP: async (body: VerifyEmailBodyDto) => {
    try {
      const response = await entityService.post(`${pathname}/verify-email`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export interface SendPhoneBodyDto {
  phoneNumber: string;
}

export interface VerifyPhoneBodyDto {
  phoneNumber: string;
  otp: string;
}

export interface SendEmailBodyDto {
  email: string;
}

export interface VerifyEmailBodyDto {
  email: string;
  otp: string;
}

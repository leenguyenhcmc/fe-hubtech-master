/* eslint-disable no-useless-catch */
import { entityService } from './services';

const pathname = '/otp-reset-password';

export const OtpResetPasswordApi = {
  verifyOTPToGetToken: async (body: VerifyOtpToGetTokenBodyDto) => {
    try {
      const response = await entityService.post(`${pathname}/verify`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export interface VerifyOtpToGetTokenBodyDto {
  phoneNumber: string;
  email: string;
  otp: string;
}

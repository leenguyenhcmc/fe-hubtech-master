/* eslint-disable no-useless-catch */
import { identityService } from './services';

const pathname = '/users';

export const AuthApi = {
  login: async (credentials: Credentials) => {
    try {
      return await identityService.post(`${pathname}/login-with-password`, credentials);
    } catch (error) {
      throw error;
    }
  },

  loginWithEmail: async (credentials: Credentials) => {
    try {
      return await identityService.post(`${pathname}/login-with-email`, credentials);
    } catch (error) {
      throw error;
    }
  },

  loginWithFacebook: async (body: LoginWithFacebookBody) => {
    try {
      return await identityService.post(`${pathname}/login-with-facebook`, body);
    } catch (error) {
      throw error;
    }
  },
  loginWithGoogle: async (body: LoginWithGoogleBody) => {
    try {
      return await identityService.post(`${pathname}/login-with-google`, body);
    } catch (error) {
      throw error;
    }
  },

  refreshAccessToken: async (refreshToken: string) => {
    try {
      return await identityService.post(`${pathname}/refresh-token`, { refreshToken });
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    try {
      return await identityService.post(`${pathname}/logout`);
    } catch (error) {
      throw error;
    }
  },

  resetPassword: async (data: ResetPasswordBody) => {
    try {
      return await identityService.post(`${pathname}/reset-password`, data);
    } catch (error) {
      throw error;
    }
  },

  // changePassword: async (oldPassword: string, newPassword: string) => {
  //   try {
  //     return await identityService.post(`${pathname}/change-password`, { oldPassword, newPassword });
  //   } catch (error) {
  //     throw error;
  //   }
  // },
};

export interface Credentials {
  email?: string;
  phoneNumber?: string;
  password: string;
}

export interface LoginWithFacebookBody {
  token: string;
}

export interface LoginWithGoogleBody {
  token?: string;
  credential?: string;
}

export interface ResetPasswordBody {
  token: string;
  newPassword: string;
}

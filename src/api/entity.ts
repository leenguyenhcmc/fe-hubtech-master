/* eslint-disable no-useless-catch */
import axios from 'axios';

import { serialize, ACTIVE_STATUS } from '@src/utils';

import { FindOneOptions, FindOptions } from './common';
import { entityService } from './services';
// #endregion Local Imports

const pathname = '/entities';

export const EntityApi = {
  createUser: async (body: any) => {
    try {
      const response = await entityService.post(`${pathname}/user`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  createUserGoogle: async (body: CreateUserGoogleBody) => {
    try {
      const response = await entityService.post(`${pathname}/user/google`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  createUserFacebook: async (body: CreateUserFacebookBody) => {
    try {
      const response = await entityService.post(`${pathname}/user/facebook`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  createCustomDomain: async (body: any) => {
    try {
      const response = await entityService.post(`${pathname}/custom-domain`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  create: async (body: any) => {
    try {
      const response = await entityService.post(`${pathname}/entity`, body);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  find: async (options: FindOptions, activated = true) => {
    let url = pathname;
    let query = serialize({ ...options });
    if (activated) {
      query = serialize({ ...options, where: { ...options.where, status: ACTIVE_STATUS.ACTIVATE } });
    }
    url += query;

    try {
      return await entityService.get(url);
    } catch (error) {
      throw error;
    }
  },

  findOneUser: async (id: string) => {
    const url = `${pathname}/find-user/${id}`;

    try {
      const response = await entityService.get(url);

      return response;
    } catch (error) {
      throw error;
    }
  },

  findCoupon: async (options: { ownerID: string }) => {
    let url = `${pathname}/coupons`;
    const query = serialize({ ...options });
    url += query;

    try {
      return await entityService.get(url);
    } catch (error) {
      throw error;
    }
  },

  findToCheckPhoneNumberExist: async (options: { phoneNumber: string }, activated = true) => {
    let url = `${pathname}/check-phone-number-exist`;
    let query = serialize({ ...options });
    if (activated) {
      query = serialize({ ...options, where: { status: ACTIVE_STATUS.ACTIVATE } });
    }
    url += query;

    try {
      return await entityService.get(url);
    } catch (error) {
      throw error;
    }
  },

  findToCheckVerifiedEmailExist: async (options: { email: string }) => {
    let url = `${pathname}/check-email-exist`;
    const query = serialize({ ...options });
    url += query;

    try {
      return await entityService.get(url);
    } catch (error) {
      throw error;
    }
  },

  findOne: async (id: string, options: FindOneOptions) => {
    let url = `${pathname}/${id}`;
    const query = serialize({ ...options, where: { ...options.where, status: ACTIVE_STATUS.ACTIVATE } });
    url += query;

    try {
      return await entityService.get(url);
    } catch (error) {
      throw error;
    }
  },

  findOneWithAuth: async (id: string, options: FindOneOptions) => {
    let url = `${pathname}/auth/${id}`;
    const query = serialize({ ...options, where: { ...options.where, status: ACTIVE_STATUS.ACTIVATE } });
    url += query;

    try {
      return await entityService.get(url);
    } catch (error) {
      throw error;
    }
  },

  getLocationInfo: async (lat: number, lng: number) => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyD0iY_6Ig-p9nMkYaeCmUb1tAq5UGUjnTI&language=vi`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getLocationID: async (provinceCode: string, districtCode: string) => {
    try {
      const response = await entityService.get(
        `/locations?where={"provinceCode":"${provinceCode}","districtCode":"${districtCode}"}`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  findFollowDomain: async (domain: string, options: FindOneOptions) => {
    let url = `${pathname}/follow-domain`;
    const query = serialize({ domain, ...options, where: { ...options.where, status: ACTIVE_STATUS.ACTIVATE } });
    url += query;

    try {
      return await entityService.get(url);
    } catch (error) {
      throw error;
    }
  },

  findWithAuth: async () => {
    const url = `${pathname}/auth`;
    // const query = serialize({ ...options, where: { ...options.where, status: ACTIVE_STATUS.ACTIVATE } });
    // url += query;

    try {
      return await entityService.post(url);
    } catch (error) {
      throw error;
    }
  },

  findForConnect: async (body: FindEntitiesForConnectBody) => {
    const url = `${pathname}/entities-for-connect`;

    try {
      return await entityService.post(url, body);
    } catch (error) {
      throw error;
    }
  },

  updateUserPhoneNumber: async (body: UpdateUserPhoneNumberBody) => {
    try {
      return await entityService.patch(`${pathname}/user-phone`, body);
    } catch (error) {
      throw error;
    }
  },

  updateUserEmail: async (body: UpdateUserEmailBody) => {
    try {
      return await entityService.patch(`${pathname}/user-email`, body);
    } catch (error) {
      throw error;
    }
  },

  updatePassword: async (body: UpdatePasswordBody) => {
    try {
      return await entityService.patch(`${pathname}/password`, body);
    } catch (error) {
      throw error;
    }
  },

  sendResetPasswordOTP: async (body: SendResetPasswordTokenBody) => {
    try {
      return await entityService.post(`${pathname}/password-token`, body);
    } catch (error) {
      throw error;
    }
  },

  updateEntityInfo: async (id: string, body: EntityInfo) => {
    try {
      return await entityService.patch(`${pathname}/${id}`, body);
    } catch (error) {
      throw error;
    }
  },

  sync: async () => {
    try {
      return await entityService.get(`${pathname}/sync-cart`);
    } catch (error) {
      throw error;
    }
  },
};

export interface EntityInfo {
  locationID?: string;
  userID?: string;
  code?: string;
  fullName?: string;
  displayName?: string;
  description?: string;
  email?: string;
  phoneNumber?: string;
  website?: string;
  address?: string;
  latitude?: string;
  longitude?: string;
  avatar?: string;
}

export interface CreateUserGoogleBody {
  accessToken?: string;
  credential?: string;
}

export interface CreateUserFacebookBody {
  accessToken: string;
}

export interface UpdateUserPhoneNumberBody {
  // info to verify new phone
  newPhoneNumber: string;
  otpTrackingID: string;

  // info to verify account
  phoneNumber?: string;
  email?: string;
  accountOtpTrackingID: string;
}

export interface UpdateUserEmailBody {
  // info to verify new phone
  newEmail: string;
  otpTrackingID: string;

  // info to verify account
  phoneNumber?: string;
  email?: string;
  accountOtpTrackingID: string;
}

export interface FindEntitiesForConnectBody {
  targetEntityID: string;
  entityIDs: string[];
}

export interface UpdatePasswordBody {
  oldPassword: string;
  newPassword: string;

  // info to verify account
  phoneNumber?: string;
  email?: string;
  accountOtpTrackingID: string;
}

export interface SendResetPasswordTokenBody {
  phoneNumber?: string;
  email?: string;
}

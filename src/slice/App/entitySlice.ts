import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import {
  EntityApi,
  FindOneOptions,
  FindOptions,
  CreateUserFacebookBody,
  CreateUserGoogleBody,
  FindEntitiesForConnectBody,
} from '@src/api';

export const findEntity = createAsyncThunk<
  any,
  { options: FindOptions; activated?: boolean },
  { rejectValue: { message: string } }
>('entity/findEntity', async ({ options, activated = true }, { rejectWithValue }) => {
  try {
    const response = await EntityApi.find(options, activated);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const createUserFromFacebook = createAsyncThunk<
  any,
  CreateUserFacebookBody,
  { rejectValue: { message: string } }
>('entity/createUserFromFacebook', async (body, { rejectWithValue }) => {
  try {
    const response = await EntityApi.createUserFacebook(body);
    return response.data;
  } catch (err: any) {
    if (!err.response) {
      throw err;
    }
    return rejectWithValue({ message: err.response.data });
  }
});

export const createUserFromGoogle = createAsyncThunk<any, CreateUserGoogleBody, { rejectValue: { message: string } }>(
  'entity/createUserFromGoogle',
  async (body, { rejectWithValue }) => {
    try {
      const response = await EntityApi.createUserGoogle(body);
      return response.data;
    } catch (err: any) {
      if (!err.response) {
        throw err;
      }
      return rejectWithValue({ message: err.response.data });
    }
  }
);

export const findToCheckPhoneNumberExist = createAsyncThunk<
  any,
  { options: { phoneNumber: string }; activated?: boolean },
  { rejectValue: { message: string } }
>('account/findToCheckPhoneNumberExist', async ({ options, activated = false }, { rejectWithValue }) => {
  try {
    const response = await EntityApi.findToCheckPhoneNumberExist(options, activated);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }
    return rejectWithValue(error.response.data);
  }
});

export const findToCheckEmailExist = createAsyncThunk<
  any,
  { options: { email: string } },
  { rejectValue: { message: string } }
>('account/findToCheckEmailExist', async ({ options }, { rejectWithValue }) => {
  try {
    const response = await EntityApi.findToCheckVerifiedEmailExist(options);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }
    return rejectWithValue(error.response.data);
  }
});

export const findOneEntity = createAsyncThunk<
  any,
  { id: string; options: FindOneOptions },
  { rejectValue: { message: string } }
>('entity/findOneEntity', async ({ id, options }, { rejectWithValue }) => {
  try {
    const response = await EntityApi.findOne(id, options);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const findOneEntityForPreview = createAsyncThunk<
  any,
  { id: string; options: FindOneOptions },
  { rejectValue: { message: string } }
>('entity/findOneEntityForPreview', async ({ id, options }, { rejectWithValue }) => {
  try {
    const response = await EntityApi.findOne(id, options);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const findEntitiesForConnect = createAsyncThunk<
  any,
  FindEntitiesForConnectBody,
  { rejectValue: { message: string } }
>('entity/findEntitiesForConnect', async (params, { rejectWithValue }) => {
  try {
    const response = await EntityApi.findForConnect(params);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const findOneEntityWithAuth = createAsyncThunk<
  any,
  { id: string; options: FindOneOptions },
  { rejectValue: { message: string } }
>('entity/findOneEntityWithAuth', async ({ id, options }, { rejectWithValue }) => {
  try {
    const response = await EntityApi.findOneWithAuth(id, options);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const findEntitySavedCoupons = createAsyncThunk<
  any,
  { id: string; options: FindOneOptions },
  { rejectValue: { message: string } }
>('entity/findEntitySavedCoupons', async ({ id, options }, { rejectWithValue }) => {
  try {
    const response = await EntityApi.findOne(id, options);
    return response;
  } catch (error: any) {
    if (!error.response) {
      throw error;
    }

    return rejectWithValue(error.response.data);
  }
});

export const syncCart = createAsyncThunk<any, void, { rejectValue: { message: string } }>(
  'entity/syncCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await EntityApi.sync();
      return response;
    } catch (error: any) {
      if (!error.response) {
        throw error;
      }

      return rejectWithValue(error.response.data);
    }
  }
);

export const findEntityCoupon = createAsyncThunk<any, { ownerID: string }, { rejectValue: { message: string } }>(
  'entity/findEntityCoupon',
  async (options, { rejectWithValue }) => {
    try {
      const response = await EntityApi.findCoupon(options);
      return response;
    } catch (error: any) {
      if (!error.response) {
        throw error;
      }
      return rejectWithValue(error.response.data);
    }
  }
);

interface EntityState {
  data: any[];
  isShowModalConnect: boolean;
}

const initialState: EntityState = {
  data: [],
  isShowModalConnect: false,
};

const entitySlice = createSlice({
  name: 'entity',
  initialState,
  reducers: {
    setShowModalConnect(state) {
      state.isShowModalConnect = true;
    },
    setHideModalConnect(state) {
      state.isShowModalConnect = false;
    },
  },
});

const { actions, reducer: entityReducer } = entitySlice;

export const { setShowModalConnect, setHideModalConnect } = actions;

export default entityReducer;

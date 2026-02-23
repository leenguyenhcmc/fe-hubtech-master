import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { RootState } from '@src/app';

interface ContactState {
  visible: boolean;
  data: any;
}

const initialState: ContactState = {
  visible: false,
  data: {},
};

const contactSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openContactModal(
      state,
      action: PayloadAction<{
        data: any;
      }>
    ) {
      state.visible = true;
      state.data = action.payload.data;
    },
    cancelContactModal(state) {
      state.visible = false;
      state.data = {};
    },
  },
  extraReducers: {},
});

const { actions, reducer: contactReducer } = contactSlice;

export const { openContactModal, cancelContactModal } = actions;

export default contactReducer;

export const selectContact = (state: RootState): ContactState => state.contact as ContactState;

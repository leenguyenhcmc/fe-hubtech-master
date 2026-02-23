import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { RootState } from '@src/app';

interface TrialState {
  visible: boolean;
  data: any;
}

const initialState: TrialState = {
  visible: false,
  data: {},
};

const trialSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openTrialModal(
      state,
      action: PayloadAction<{
        data: any;
      }>
    ) {
      state.visible = true;
      state.data = action.payload.data;
    },
    cancelTrialModal(state) {
      state.visible = false;
      state.data = {};
    },
  },
  extraReducers: {},
});

const { actions, reducer: trialReducer } = trialSlice;

export const { openTrialModal, cancelTrialModal } = actions;

export default trialReducer;

export const selectTrial = (state: RootState): TrialState => state.trial as TrialState;

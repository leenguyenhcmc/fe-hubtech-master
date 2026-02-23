/**
 * Combine all reducers in this file and export the combined reducers.
 */

import { combineReducers } from 'redux';

import appDeviceReducer from '../slice/App/appDeviceSlice';
import appReducer from '../slice/App/appSlice';
import accountReducer from '../slice/Auth/accountSlice';
import authReducer from '../slice/Auth/authSlice';
import contactReducer from '../slice/Commons/contactSlice';
import trialReducer from '../slice/Commons/trialSlice';
import videoReducer from '../slice/Commons/videoSlice';

/**
 * Merges the main reducer with the router state and dynamically injected reducers
 */
const rootReducer = combineReducers({
  contact: contactReducer,
  video: videoReducer,
  appDevice: appDeviceReducer,
  auth: authReducer,
  app: appReducer,
  account: accountReducer,
  trial: trialReducer,
});

export default rootReducer;

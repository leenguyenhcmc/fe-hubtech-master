/* eslint-disable @typescript-eslint/ban-types */
import { useRouter } from 'next/router';
import * as React from 'react';

import { useAppSelector, useAppDispatch } from '@src/app';
import { selectAuth, refreshAccessToken, selectAppDevice } from '@src/slice';
import { DEVICES, handleRedirectPopupSignIn, handleRedirectSignIn, saveCurrentPathAsPreviousPath } from '@src/utils';

const requireAuth =
  <P extends object>(WrappedComponent: React.ComponentType<P>) =>
  ({ ...props }: P): JSX.Element => {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const auth = useAppSelector(selectAuth);
    const appDevice = useAppSelector(selectAppDevice);

    const handleSilentRefreshToken = React.useCallback(async () => {
      try {
        await dispatch(refreshAccessToken()).unwrap();
      } catch (error) {
        // if (router.pathname === '/co-buy/auth/[coBuyID]') {
        //   router.push(`/co-buy/${router.query.coBuyID}`);
        // } else {
        saveCurrentPathAsPreviousPath(router.asPath);
        if (appDevice.device == DEVICES.DESKTOP) {
          handleRedirectSignIn(router, '/sign-in');
        } else {
          handleRedirectPopupSignIn(router, '/sign-in');
        }
        // }
      }
    }, [dispatch, router]);

    React.useEffect(() => {
      if (auth.isLogout) {
        // if (router.pathname === '/co-buy/auth/[coBuyID]') {
        //   router.push(`/co-buy/${router.query.coBuyID}`);
        // } else {
        saveCurrentPathAsPreviousPath(router.asPath);
        if (appDevice.device == DEVICES.DESKTOP) {
          handleRedirectSignIn(router, '/sign-in');
        } else {
          handleRedirectPopupSignIn(router, '/sign-in');
        }
        // }
      } else if (!auth.isAuthenticated && !auth.isLogout) {
        handleSilentRefreshToken();
      }

      // Refresh silently every 10 minutes
      const intervalRefreshToken = setInterval(handleSilentRefreshToken, 1000 * 60 * 10);

      return () => {
        clearInterval(intervalRefreshToken);
      };
    }, [handleSilentRefreshToken, router, auth.isAuthenticated, auth.isLogout]);

    return <>{auth.isAuthenticated ? <WrappedComponent {...(props as P)} /> : null}</>;
  };

export default requireAuth;

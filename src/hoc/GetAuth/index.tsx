/* eslint-disable @typescript-eslint/ban-types */
import * as React from 'react';

import { useAppDispatch } from '@src/app';
import { refreshAccessToken } from '@src/slice';

const getAuth =
  <P extends object>(WrappedComponent: React.ComponentType<P>) =>
  ({ ...props }: P): JSX.Element => {
    const dispatch = useAppDispatch();

    const handleSilentRefreshToken = React.useCallback(async () => {
      try {
        await dispatch(refreshAccessToken()).unwrap();
      } catch (error: any) {
        console.log('Error while refreshing access token', error);
      }
    }, [dispatch]);

    React.useEffect(() => {
      handleSilentRefreshToken();

      // Refresh silently every 10 minutes
      const intervalRefreshToken = setInterval(handleSilentRefreshToken, 1000 * 60 * 10);

      return () => {
        clearInterval(intervalRefreshToken);
      };
    }, [handleSilentRefreshToken]);

    return <WrappedComponent {...(props as P)} />;
  };

export default getAuth;

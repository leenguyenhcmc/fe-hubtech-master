// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import TryPage from '@src/containers/TryPage';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils/functions';

type Props = {
  data: any;
  auth: any;
};

const TryNextPage = ({ data, auth }: Props): JSX.Element => {
  const router = useRouter();
  const [initRefreshToken, setInitRefreshToken] = React.useState(!auth?.USER_ID);

  React.useEffect(() => {
    if (auth?.USER_ID) {
      localStorage.setItem(USER_ID, auth?.USER_ID);
      localStorage.setItem(REFRESH_TOKEN, auth?.REFRESH_TOKEN);
      removeAuthRouter(router);

      setTimeout(() => {
        setInitRefreshToken(true);
      }, 1000);
    }
  }, [auth]);

  return <GetSeo data={data}>{initRefreshToken && <TryPage />}</GetSeo>;
};

export const getServerSideProps = async (context: any) => {
  return {
    props: {
      ...getSEOData(context, 'Dùng thử'),
    },
  };
};

export default TryNextPage;

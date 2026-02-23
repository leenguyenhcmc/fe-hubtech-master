// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import NewFeaturePage from '@src/containers/App/NewFeaturePage';
import { env } from '@src/env';
import getAuth from '@src/hoc/GetAuth';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils/functions';

type Props = {
  data: any;
  auth: any;
};

const NewFeatureNextPage = ({ data, auth }: Props): JSX.Element => {
  const router = useRouter();

  React.useEffect(() => {
    if (auth?.USER_ID) {
      localStorage.setItem(USER_ID, auth?.USER_ID);
      localStorage.setItem(REFRESH_TOKEN, auth?.REFRESH_TOKEN);
      removeAuthRouter(router);
    }
  }, [auth]);

  return (
    <GetSeo data={data}>
      <NewFeaturePage />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  return {
    props: {
      ...getSEOData(context, 'Tính năng mới', undefined, {
        canonicalUrl: `${env.hubtech.hubtechWebApp}/tinh-nang-moi`,
      }),
    },
  };
};

export default getAuth(NewFeatureNextPage);

// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import CompanyPage from '@src/containers/CompanyPage';
import { env } from '@src/env';
import getAuth from '@src/hoc/GetAuth';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils/functions';

type Props = {
  data: any;
  auth: any;
};

const CompanyNextPage = ({ data, auth }: Props): JSX.Element => {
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
      <CompanyPage />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  return {
    props: {
      ...getSEOData(context, 'Giới thiệu công ty', undefined, {
        canonicalUrl: `${env.hubtech.hubtechWebApp}/gioi-thieu`,
      }),
    },
  };
};

export default getAuth(CompanyNextPage);

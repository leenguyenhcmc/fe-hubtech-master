import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import * as React from 'react';

import LazyLoadingPage from '@src/components/Commons/LazyLoadingPage';
import { env } from '@src/env';
import getAuth from '@src/hoc/GetAuth';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils';

const GuidePage = dynamic(() => import('@src/containers/Guide/GuidePage'), {
  loading: () => <LazyLoadingPage height="100vh" />,
});

type Props = {
  data: any;
  auth: any;
};

const GuildNextPage = ({ data, auth }: Props) => {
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
      <GuidePage />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  return {
    props: {
      ...(await getSEOData(context, 'Hướng dẫn', '', {
        canonicalUrl: `${env.hubtech.hubtechWebApp}/huong-dan`,
      })),
    },
  };
};

export default getAuth(GuildNextPage);

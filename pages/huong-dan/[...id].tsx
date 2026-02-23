import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import * as React from 'react';

import LazyLoadingPage from '@src/components/Commons/LazyLoadingPage';
import { guideSEOData, postSEOData } from '@src/containers/Guide/data/guideData';
import { env } from '@src/env';
import getAuth from '@src/hoc/GetAuth';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils';

const GuideDetailPage = dynamic(() => import('@src/containers/Guide/GuideDetailPage'), {
  loading: () => <LazyLoadingPage height="100vh" />,
});

const GuidePartPage = dynamic(() => import('@src/containers/Guide/GuidePartPage'), {
  loading: () => <LazyLoadingPage height="100vh" />,
});

type Props = {
  data: any;
  auth: any;
};

const GuildDetailNextPage = ({ data, auth }: Props) => {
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
      {router?.query?.id && router?.query?.id.length <= 1 ? <GuidePartPage /> : <GuideDetailPage />}
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  let feature: any = {};
  if (context?.params?.id.length <= 1) {
    feature = guideSEOData.find((item: any) => item.id == context?.params?.id[0]);
  } else {
    feature = postSEOData.find((item: any) => item.id == context?.params?.id[1]);
  }

  if (feature) {
    return {
      props: {
        ...getSEOData(context, feature.title, feature.description, {
          canonicalUrl: `${env.hubtech.hubtechWebApp}/huong-dan`,
        }),
        feature,
      },
    };
  }
  return {
    props: {
      ...getSEOData(context, 'Hướng dẫn'),
    },
  };
};

export default getAuth(GuildDetailNextPage);

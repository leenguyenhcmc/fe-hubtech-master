// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import FeatureDetailPage from '@src/containers/FeatureDetailPage';
import featuresData from '@src/data/features';
import { env } from '@src/env';
import getAuth from '@src/hoc/GetAuth';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils/functions';

type Props = {
  data: any;
  feature: any;
  auth: any;
};

const FeatureDetailNextPage = ({ data, feature, auth }: Props): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  React.useEffect(() => {
    if (auth?.USER_ID) {
      localStorage.setItem(USER_ID, auth?.USER_ID);
      localStorage.setItem(REFRESH_TOKEN, auth?.REFRESH_TOKEN);
      removeAuthRouter(router);
    }
  }, [auth]);

  return (
    <GetSeo data={data}>
      <FeatureDetailPage data={feature[locale]} />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  const feature: any = featuresData.find((item: any) => item.vi.id == context?.params?.id);

  if (feature) {
    const seoFeature = feature.vi;
    return {
      props: {
        ...getSEOData(context, seoFeature.feature, seoFeature.description, {
          canonicalUrl: `${env.hubtech.hubtechWebApp}/${seoFeature.id}`,
          keywords: seoFeature.keywords,
        }),
        feature,
      },
    };
  }
  return {
    props: {
      ...getSEOData(context, 'Tính năng', undefined),
      feature: featuresData[0],
    },
    redirect: {
      permanent: false,
      destination: '/',
    },
  };
};

export default getAuth(FeatureDetailNextPage);

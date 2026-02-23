// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import CareerDetailPage from '@src/containers/CareerDetailPage';
import { careerData, viJobsData } from '@src/data/careers';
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

const CareerDetailNextPage = ({ data, feature, auth }: Props): JSX.Element => {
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
      <CareerDetailPage data={careerData[locale].jobSection.items.find((item: any) => item.id == feature?.id)} />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  const feature: any = viJobsData.find((item: any) => item.id == context?.params?.id);

  if (feature) {
    return {
      props: {
        ...getSEOData(context, feature.title, feature.description, {
          canonicalUrl: `${env.hubtech.hubtechWebApp}/${feature.id}`,
        }),
        feature,
      },
    };
  }
  return {
    props: {
      ...getSEOData(context, 'Tuyển dụng'),
      feature: viJobsData[0],
    },
  };
};

export default getAuth(CareerDetailNextPage);

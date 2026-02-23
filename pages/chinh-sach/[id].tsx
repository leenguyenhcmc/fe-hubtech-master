// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import PolicyDetailPage from '@src/containers/PolicyDetailPage';
import { policyData } from '@src/data/policy/policyData';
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

const PolicyDetailNextPage = ({ data, feature, auth }: Props): JSX.Element => {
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
      <PolicyDetailPage data={policyData[locale].find((item: any) => item.id == feature?.id)} />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  const feature: any = policyData.vi.find((item: any) => item.id == context?.params?.id);

  if (feature) {
    delete feature.icon;
    return {
      props: {
        ...getSEOData(context, feature.title, feature.description, {
          canonicalUrl: `${env.hubtech.hubtechWebApp}/chinh-sach/${feature.id}`,
        }),
        feature,
      },
    };
  }
  return {
    props: {
      ...getSEOData(context, feature?.title, feature?.description),
      feature: policyData[0],
    },
  };
};

export default getAuth(PolicyDetailNextPage);

// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import PricingPage from '@src/containers/PricingPage';
import { env } from '@src/env';
import getAuth from '@src/hoc/GetAuth';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils/functions';

type Props = {
  data: any;
  auth: any;
};

const PricingNextPage = ({ data, auth }: Props): JSX.Element => {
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
      <PricingPage />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  return {
    props: {
      ...getSEOData(
        context,
        'Bảng giá',
        'Cung cấp các gói giải pháp dành cho các đối tượng: Nông dân và nông trại, Hợp Tác Xã và doanh nghiệp chuỗi cung ứng, cửa hàng và chuỗi cửa hàng.',
        {
          canonicalUrl: `${env.hubtech.hubtechWebApp}/bang-gia`,
          keywords: 'Gói Starter: Miễn phí, Gói Pro: 399.000đ, Enterprise: Liên hệ',
        }
      ),
    },
  };
};

export default getAuth(PricingNextPage);

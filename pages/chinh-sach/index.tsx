// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import PolicyPage from '@src/containers/PolicyPage';
import { env } from '@src/env';
import getAuth from '@src/hoc/GetAuth';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils/functions';

type Props = {
  data: any;
  auth: any;
};

const PolicyNextPage = ({ data, auth }: Props): JSX.Element => {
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
      <PolicyPage />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  return {
    props: {
      ...getSEOData(
        context,
        'Chính sách',
        'Nông dân - Nhà cung cấp, Cửa hàng, Chuỗi cửa hàng, Cộng tác viên, Doanh nghiệp thực phẩm, Trung tâm cộng đồng khi tham gia vào HUBTECH sẽ tuân theo các chính sách, quy định và các quy chế riêng.',
        {
          canonicalUrl: `${env.hubtech.hubtechWebApp}/chinh-sach`,
        }
      ),
    },
  };
};

export default getAuth(PolicyNextPage);

// #region Global Imports

import { useRouter } from 'next/router';
import * as React from 'react';

import MediaDetailPage from '@src/containers/MediaDetailPage';
import { imageData } from '@src/data/image';
import getAuth from '@src/hoc/GetAuth';
import GetSeo from '@src/hoc/GetSeo';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';
import { getSEOData, removeAuthRouter } from '@src/utils/functions';

type Props = {
  data: any;
  feature: any;
  auth: any;
};

const MediaDetailNextPage = ({ data, feature, auth }: Props): JSX.Element => {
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
      <MediaDetailPage data={feature} />
    </GetSeo>
  );
};

export const getServerSideProps = async (context: any) => {
  const feature = [...imageData.vi.imageSection.items, ...imageData.vi.videoSection.items].find(
    (item: any) => item.id == context?.params?.id
  );

  if (feature) {
    return {
      props: {
        ...getSEOData(feature.title ?? '', ''),
        feature,
      },
    };
  }
  return {
    props: {
      ...getSEOData(context, 'Hình ảnh & Video'),
      feature: feature[0],
    },
  };
};

export default getAuth(MediaDetailNextPage);

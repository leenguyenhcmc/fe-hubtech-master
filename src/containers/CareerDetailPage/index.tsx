import { Column, Space } from 'farmhub-ui-core';
import React from 'react';

import Banner from '@src/components/Commons/Banner';

import Content from './components/Content';
import CustomerBreadcrumb from './components/CustomerBreadcrumb';
import SubInformation from './components/SubInformation';

const imgBanner = require('@src/assets/images/career/img_banner.png');

type CareerDetailPageProps = {
  data: any;
};

const CareerDetailPage = ({ data }: CareerDetailPageProps) => (
  <>
    <Space height={36} />
    <CustomerBreadcrumb data={data} />
    <Column alignItems="center" styles={{ gap: 64 }}>
      <Banner
        title={data.title}
        description={data.description}
        image={imgBanner}
        actions={<SubInformation data={data} />}
      />
      <Content data={data} />
    </Column>
    <Space height={36} />
  </>
);

export default CareerDetailPage;

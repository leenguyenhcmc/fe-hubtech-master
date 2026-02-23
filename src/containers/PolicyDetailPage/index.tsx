import { Column, Space } from 'farmhub-ui-core';
import * as React from 'react';

import Banner from '@src/components/Commons/Banner';
import SupportSection from '@src/components/Commons/SupportSection';

import BreadCrumb from './components/Breadcrumb';
import ContentSection from './components/ContentSection';

const imgBanner = require('@src/assets/images/policy/img_banner.png');

type PolicyDetailPageProps = {
  data: any;
};

const PolicyDetailPage = ({ data }: PolicyDetailPageProps): JSX.Element => (
  <>
    <Space height={36} />
    <BreadCrumb data={data} />
    <Column alignItems="center" styles={{ gap: 64 }}>
      <Banner title={data.title} description={data.description} image={imgBanner} />
      <ContentSection policy={data} />
      <SupportSection />
    </Column>
  </>
);
export default PolicyDetailPage;

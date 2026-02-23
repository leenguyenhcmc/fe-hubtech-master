import { Column } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import Banner from '@src/components/Commons/Banner';
import SupportSection from '@src/components/Commons/SupportSection';

import { policyData, policyPage } from '../../data/policy/policyData';
import ContentSection from './component/ContentSection';

const imgBanner = require('@src/assets/images/policy/img_banner.png');

const PolicyPage = (): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Column alignItems="center" styles={{ gap: 64 }}>
      <Banner
        title={policyPage[locale].bannerSection.title}
        description={policyPage[locale].bannerSection.description}
        image={imgBanner}
      />
      <ContentSection data={policyData[locale]} />
      <SupportSection />
    </Column>
  );
};
export default PolicyPage;

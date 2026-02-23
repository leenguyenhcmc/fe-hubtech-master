import { Column } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import Banner from '@src/components/Commons/Banner';
import SupportSection from '@src/components/Commons/SupportSection';
import { careerData } from '@src/data/careers';

import GallerySection from '../CompanyPage/components/GallerySection';
import Recruitment from '../CompanyPage/components/Recruitment';
import BannerActions from './components/BannerActions';

const imgBanner = require('@src/assets/images/career/img_banner.png');

const CareerPage = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Column alignItems="center" styles={{ gap: 64 }}>
      <Banner
        title={careerData[locale].banner.title}
        description={careerData[locale].banner.description}
        image={imgBanner}
        actions={<BannerActions />}
      />
      <Recruitment data={careerData[locale].jobSection} />
      <GallerySection />
      <SupportSection />
    </Column>
  );
};

export default CareerPage;

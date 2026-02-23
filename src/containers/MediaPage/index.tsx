import { Column } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import SupportSection from '@src/components/Commons/SupportSection';
import { imageData } from '@src/data/image';

import GallerySection from '../CompanyPage/components/GallerySection';
import MediaSection from './components/MediaSection';

const MediaPage = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Column alignItems="center" styles={{ gap: 64 }}>
      <GallerySection />
      <MediaSection data={imageData[locale].imageSection} />
      <MediaSection data={imageData[locale].videoSection} />
      <SupportSection />
    </Column>
  );
};

export default MediaPage;

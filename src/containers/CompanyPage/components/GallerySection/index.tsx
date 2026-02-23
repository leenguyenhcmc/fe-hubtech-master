import { Text, Column } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { buttonData } from '@src/data';
import { galleryData } from '@src/data/company';

import { CButton, Wrapper } from './styles';

const GallerySection = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Wrapper>
      <Column className="u-content" alignItems="center" justifyContent="center" styles={{ gap: 12, height: '100%' }}>
        <Column alignItems="center" justifyContent="center" styles={{ gap: 12 }}>
          <Text color="main" weight="extraBold">
            {galleryData[locale].label}
          </Text>
          <Column alignItems="center" styles={{ gap: 6 }}>
            <Text
              className="u-title"
              size="lg"
              weight="extraBold"
              color="primary"
              styles={{ display: 'block', textAlign: 'center' }}
            >
              {galleryData[locale].title}
            </Text>
            <Text weight="medium" color="secondary" styles={{ width: 320, display: 'block', textAlign: 'center' }}>
              {galleryData[locale].description}
            </Text>
          </Column>
        </Column>

        <CButton
          color="#39B54A"
          onClick={() => {
            router.push('/tuyen-dung');
          }}
        >
          <Text>{buttonData[locale].join}</Text>
        </CButton>
      </Column>
    </Wrapper>
  );
};

export default GallerySection;

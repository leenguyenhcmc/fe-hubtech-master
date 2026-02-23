import React from 'react';

import Carousel from '@src/components/Carousel';

import { Wrapper, Image, ImageWrapper } from './styles';

const DATA = [
  'https://public-asset-cdn.hubtech.asia/website/hubtech/gallery/gallery-06/hubtech_di_tri_an_4032_3024_08.jpg',
  'https://public-asset-cdn.hubtech.asia/website/hubtech/gallery/gallery-05/hubtech_di_mui_ne_4032_3024_01.jpg',
  'https://public-asset-cdn.hubtech.asia/website/hubtech/gallery/gallery-06/hubtech_di_tri_an_4032_3024_04.jpg',
];

function HighlightImages() {
  return (
    <Wrapper>
      <Carousel slidesPerRowTablet={2} slidesPerRowMobile={1}>
        {DATA.map((item, index) => (
          <ImageWrapper>
            <Image src={item} alt="hình ảnh" />
          </ImageWrapper>
        ))}
      </Carousel>
    </Wrapper>
  );
}

export default HighlightImages;

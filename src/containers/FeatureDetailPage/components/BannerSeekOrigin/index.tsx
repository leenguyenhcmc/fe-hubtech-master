import React from 'react';

import { Content, Wrapper, Image } from './styles';

const imgBanner = require('@src/assets/images/features/seek_origin/img_banner.png');

const BannerSeekOrigin = () => (
  <Wrapper>
    <Content>
      <Image src={imgBanner} alt="abc" />
    </Content>
  </Wrapper>
);
export default BannerSeekOrigin;

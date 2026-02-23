import React from 'react';

import { Content, Wrapper, Image, Node } from './styles';

const imgConnect = require('@src/assets/images/home/img_connect.png');

const AnimationConnectBanner = () => (
  <Wrapper>
    <Content>
      <Image src={imgConnect} alt="abc" />
      <Node size="44px" border="2px" left="-6px" top="60%" background="#25AA96" delay="0s">
        <img src="https://public-asset-cdn.hubtech.asia/logo/supplier/nam_an_market_300_300.png" alt="farmer" />
      </Node>
      <Node size="42px" border="2px" left="6%" top="30%" background="#51B546" delay="0.6s">
        <img src="https://public-asset-cdn.hubtech.asia/logo/agency/xanh_sam_300_300.png" alt="collaborator" />
      </Node>
      <Node size="58px" border="4px" left="80%" top="-18px" background="#EC921C" delay="1.2s">
        <img src="https://public-asset-cdn.hubtech.asia/logo/supplier/eco_dak_300_300.png" alt="store" />
      </Node>
      <Node size="52px" border="4px" left="58%" top="86%" background="#D6143C" delay="1.8s">
        <img src="https://public-asset-cdn.hubtech.asia/logo/supplier/kata_farm_300_300.png" alt="customer" />
      </Node>
    </Content>
  </Wrapper>
);
export default AnimationConnectBanner;

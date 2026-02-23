import { Row } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  background: #020302;
  background-image: url(https://public-asset-cdn.hubtech.asia/website/hubtech/background/background_prize_2440_2440.webp);
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center center;

  display: flex;
  justify-content: center;
`;

export const ImagePrize = styled.img`
  width: 80%;
  height: 360px;
  object-fit: contain;
`;

export const BoxImage = styled.img`
  width: 100%;
  height: 120px;
  overflow: cover;
`;

export const ActivityImageWrapper = styled.div`
  width: 100%;
  height: 480px;
  padding: 12px;

  border: 1px solid yellow;

  border-radius: 12px;
`;

export const ActivityImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;

  border-radius: 12px;
`;

export const ItemsWrapper = styled(Row)`
  justify-content: flex-start;

  @media ${device.lg} {
    justify-content: center;
  }
`;

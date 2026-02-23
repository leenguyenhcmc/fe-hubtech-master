import styled from 'styled-components';

import { device } from '@src/styled';

export const ImageWrapper = styled.div`
  padding: 0px 6px;
`;

export const Image = styled.img`
  width: 100%;
  aspect-ratio: 10 / 6;

  border-radius: 12px;

  object-fit: cover;
`;

export const Wrapper = styled.section`
  padding-top: 6rem;
  padding-bottom: 6rem;
  background: #ffffff;
  width: 100%;

  .slick-slider {
    padding-bottom: 80px;

    @media ${device.sm} {
      padding-bottom: 0px;
    }
  }
`;

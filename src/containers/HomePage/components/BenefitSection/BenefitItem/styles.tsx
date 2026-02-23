import styled from 'styled-components';

import { device, uGradientColor } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  background: #ffffff;

  border-radius: 12px;

  padding: 24px;

  .benefit-item--content {
    width: 100%;

    @media ${device.md} {
      width: 60%;
    }
  }
`;

export const IconWrapper = styled.div`
  width: 52px;
  height: 52px;
  ${uGradientColor}

  border-radius: 6px;

  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 24px;
    height: 24px;

    path,
    rect {
      fill: #ffffff;
    }
  }
`;

export const Image = styled.img<{ width: string }>`
  width: ${props => props.width};
  object-fit: contain;

  display: none;

  @media ${device.md} {
    display: flex;
  }
`;

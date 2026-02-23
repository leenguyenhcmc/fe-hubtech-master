import styled from 'styled-components';

import { device } from '@src/styled';

export const BenefitCardWrapper = styled.div`
  width: 100%;
  height: 100%;
  min-height: 120px;

  border-radius: 18px;

  padding: 18px;

  background: #fff;

  position: relative;

  overflow: hidden;

  cursor: pointer;

  .benefit-card-text {
    transition: all 0.4s;
  }

  .content {
    align-items: center;

    span {
      text-align: center;
    }
  }

  .icon {
    display: flex;
    height: 84px;
    justify-content: center;
  }

  @media ${device.md} {
    padding: 6px;

    .content {
      height: 100%;

      align-items: flex-start;

      span {
        text-align: left;
      }
    }

    .icon {
      display: block;
      width: 100%;
      height: 100%;
    }
  }
`;

export const IconWrapper = styled.div`
  max-width: 84px;
  aspect-ratio: 1 / 1;
  height: 100%;

  background: ${props => props.theme.colors.primary.main};

  border-radius: 12px;

  display: flex;
  justify-content: center;
  align-items: center;

  span {
    width: 100%;
    height: 100%;
  }

  svg {
    width: 70%;
    height: 70%;

    path {
      fill: #ffffff;
    }
  }

  @media ${device.md} {
    max-width: 100%;
  }
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 64px 0px;
  max-width: 1120px;
`;

import { Carousel } from 'antd';
import { Text } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const CCarousel = styled(Carousel)`
  .slick-dots {
    display: none !important;
  }
`;

export const PrevButton = styled.div`
  width: 36px;
  height: 36px;
  background: rgba(0, 0, 0, 0.1);

  border-radius: 8px;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 1;

  position: absolute;
  top: 50%;
  left: 0px;

  transform: translate(0, -50%);
  transition: background 0.4s;

  &:hover {
    background: rgba(0, 0, 0, 0.2);
  }

  svg {
    width: 14px;
    height: 14px;

    path {
      fill: #ffffff;
    }
  }

  @media ${device.md} {
    width: 52px;
    height: 52px;

    svg {
      width: 18px;
      height: 18px;
    }
  }
`;

export const NextButton = styled.div`
  width: 36px;
  height: 36px;
  background: rgba(0, 0, 0, 0.1);

  border-radius: 8px;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  position: absolute;
  top: 50%;
  right: 0px;

  transform: translate(0, -50%);
  transition: background 0.4s;

  z-index: 1;

  &:hover {
    background: rgba(0, 0, 0, 0.2);
  }

  svg {
    width: 14px;
    height: 14px;

    path {
      fill: #ffffff;
    }
  }

  @media ${device.md} {
    width: 52px;
    height: 52px;

    svg {
      width: 18px;
      height: 18px;
    }
  }
`;

export const Image = styled.img`
  width: 100%;
  object-fit: contain;

  @media ${device.md} {
    width: 100%;
  }
`;

export const ImageWrapper = styled.div`
  width: 100%;
  height: 240px;

  display: flex;

  justify-content: center;

  @media ${device.md} {
    height: 640px;
  }
`;

export const ButtonWrapper = styled.div`
  width: 100%;

  .ant-btn {
    border-radius: 999px;
  }
`;

export const DescriptionWrapper = styled(Text)`
  display: block;

  @media ${device.md} {
    display: none;
  }
`;

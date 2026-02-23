import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  padding: 32px 18px;

  display: flex;
  flex-direction: column;
  align-item: center;
  justify-content: center;

  gap: 18px;

  @media ${device.lg} {
    gap: 0px;
    padding: 64px 0px !important;
  }
`;

export const Circle = styled.div`
  width: 128px;
  height: 128px;
  background: ${props => props.theme.colors.primary.main};

  border-radius: 50%;

  display: flex;
  flex-direction: column;
  align-item: center;
  justify-content: center;

  padding: 12px;

  span {
    display: block;
    text-align: center;
  }
`;

export const CircleBorder = styled.div`
  width: 160px;
  height: 160px;
  background: #ffffff;

  border-radius: 50%;

  border: 4px solid ${props => props.theme.colors.primary.main};

  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;

  @media ${device.lg} {
    &::before {
      content: ' ';
      width: 260px;
      height: 1px;
      background: #e1e1e1;
      position: absolute;
      top: 50%;
      left: 0px;

      z-index: 1;
      transform: translate(calc(-100% - 36px), 0px);
    }

    &::after {
      content: ' ';
      width: 260px;
      height: 1px;
      background: #e1e1e1;
      position: absolute;
      top: 50%;
      right: 0px;

      z-index: 1;
      transform: translate(calc(100% + 36px), 0px);
    }
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 64px;

  object-fit: contain;
  filter: grayscale(1);

  cursor: pointer;

  &:hover {
    filter: grayscale(0);
  }
`;

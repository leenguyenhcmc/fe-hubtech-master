import { Tabs } from 'antd';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;

  display: flex;
  justify-content: center;
`;

export const CTabs = styled(Tabs)`
  .ant-tabs-nav-list {
    display: flex;
    gap: 24px;

    @media ${device.md} {
      gap: 52px;
    }
  }

  .ant-tabs-nav {
    &::before {
      display: none !important;
      border: 0px !important;
    }
  }

  .ant-tabs-tab {
    margin: 0px;

    span {
      font-weight: ${props => props.theme.font.weight.medium} !important;
    }

    opacity: 0.8;
  }
  .ant-tabs-tab-active {
    opacity: 1;
  }
`;

export const TabTitle = styled.div<{ color: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;

  position: relative;
  gap: 12px;

  img {
    width: 64px;
    height: 64px;
    object-fit: contain;

    position: relative;
    z-index: 2;

    border-radius: 50%;

    @media ${device.md} {
      width: 100px;
      height: 100px;
    }
  }

  &::after {
    content: ' ';
    width: 64px;
    aspect-ratio: 1 / 1;

    background: ${props => props.color};
    opacity: 0.5;
    border-radius: 50%;

    position: absolute;
    z-index: 1;

    @media ${device.md} {
      width: 100px;
    }
  }

  &::before {
    content: ' ';
    width: 64px;
    aspect-ratio: 1 / 1;

    border: 2px solid ${props => props.color};
    border-radius: 50%;

    position: absolute;
    z-index: 3;

    @media ${device.md} {
      width: 100px;
    }
  }

  span {
    font-size: 15px !important;
    font-weight: ${props => props.theme.font.weight.medium} !important;
  }
`;

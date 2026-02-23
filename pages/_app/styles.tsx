import styled from 'styled-components';

import { device } from '@src/styled';

const background = require('@src/assets/images/app/img_background.png');

export const ContentWrapper = styled.div<{ hiddenBackground: boolean }>`
  width: 100%;
  min-height: calc(100vh - 120px);

  display: flex;
  justify-content: center;
  background-image: none;

  overflow: hidden;

  @media ${device.lg} {
    background-color: #fff;
    background-image: ${props => (props.hiddenBackground ? 'none' : `url(${background})`)};
    background-repeat: no-repeat;
    background-position-y: 0px;
    background-position-x: 78%;
    background-size: 640px 640px;

    ::-webkit-scrollbar {
      width: 6px;
      background: transparent !important;
      display: block;
    }
  }
`;

export const Content = styled.div`
  width: 100%;
  //min-width: 1168px;
  min-height: calc(100vh - 120px);

  display: flex;
  flex-direction: column;
  align-items: center;

  position: relative;

  .ant-rate-star:not(:last-child) {
    margin-right: 0px !important;
  }
`;

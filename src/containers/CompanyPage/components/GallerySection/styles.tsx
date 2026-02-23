import { Button } from 'antd';
import styled from 'styled-components';

import { device } from '@src/styled';

const bgGalleryLG = require('@src/assets/images/company/bg_gallery_lg.png');
const bgGalleryMD = require('@src/assets/images/company/bg_gallery_md.png');
const bgGallerySM = require('@src/assets/images/company/bg_gallery_sm.png');

export const Wrapper = styled.div`
  width: 100%;
  height: 650px;

  background-color: #fff;
  background-image: url(${bgGallerySM});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;

  display: flex;
  flex-direction: column;
  align-items: center;

  @media ${device.md} {
    background-image: url(${bgGalleryMD});
  }

  @media ${device.lg} {
    background-image: url(${bgGalleryLG});
  }
`;

export const CButton = styled(Button)<{ color: string }>`
  height: 50px;

  background: ${props => props.color};
  border-color: ${props => props.color};

  padding: 12px 28px;
  filter: drop-shadow(0px 6px 6px ${props => props.color});

  // box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.1);

  span {
    font-weight: 700 !important;
    color: #ffffff;
  }

  box-sizing: border-box;
  transition: all 0.4s;

  &:hover {
    background: ${props => props.color};
    border-color: ${props => props.color};
    filter: opacity(0.8) drop-shadow(0px 6px 6px ${props => props.color});
  }
`;

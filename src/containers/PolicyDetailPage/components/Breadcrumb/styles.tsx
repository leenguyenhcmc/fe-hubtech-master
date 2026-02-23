import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  z-index: 1;
  padding-top: 0px !important;
  padding-bottom: 0px !important;

  @media ${device.lg} {
    padding-top: 0px;
    padding-bottom: 0px;
  }
`;

import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div<{ background: string }>`
  width: 100%;
  max-width: 100%;
  background: ${props => props.background};

  margin: 36px 0px;

  border-radius: 18px;
  padding: 0px;
  display: flex;
  justify-content: center;

  position: relative;

  @media ${device.sm} {
    border-radius: 36px;
    padding: 36px;
  }

  @media ${device.md} {
    max-width: calc(1120px + 180px) !important;
    border-radius: 36px;
    padding: 24px 64px;
  }
`;

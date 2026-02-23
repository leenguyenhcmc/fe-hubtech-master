import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div<{ background: string }>`
  width: 100%;
  max-width: 100%;
  background: ${props => props.background};

  border-radius: 18px;
  padding: 18px;

  @media ${device.sm} {
    border-radius: 36px;
    padding: 36px;
  }

  @media ${device.md} {
    max-width: calc(1120px + 160px);
    border-radius: 36px;
    padding: 80px;
  }
`;

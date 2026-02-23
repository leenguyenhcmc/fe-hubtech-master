import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div<{ type: string }>`
  width: 100%;

  padding: 8px 12px;
  border: 1px solid ${props => (props.type == 'DECREASE' ? '#DD2D4A' : '#39B54A')};

  border-radius: 8px;

  display: flex;
  justify-content: center !important;

  @media ${device.md} {
    width: fit-content;
  }
`;

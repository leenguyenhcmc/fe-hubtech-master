import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  max-width: 100%;
  background-image: linear-gradient(to bottom, #2a2e33 60%, #049017);

  border-radius: 18px;
  padding: 18px;

  position: relative;

  @media ${device.sm} {
    border-radius: 36px;
    padding: 36px;
  }

  @media ${device.md} {
    max-width: calc(1120px + 160px);
    border-radius: 36px;
    padding: 48px 80px;
  }

  @media ${device.lg} {
    background-image: linear-gradient(to right, #2a2e33 60%, #049017);
  }
`;

export const Label = styled.div`
  padding: 6px 12px;
  background: #2a2e33;

  border-radius: 999px;
  position: absolute;
  top: 0;
  left: 50%;

  transform: translate(-50%, -50%);

  @media ${device.lg} {
    top: 0;
    left: 80px;
    transform: translate(0, -50%);
  }
`;

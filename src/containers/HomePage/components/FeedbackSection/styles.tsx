import styled from 'styled-components';

import { device, uBackground } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;

  display: flex;
  justify-content: center;

  // ${uBackground}
`;

export const NewspapersItem = styled.img``;

export const SlideWrapper = styled.div`
  width: 100%;
  display: block;

  @media ${device.md} {
    display: none;
  }
`;

export const CollapseWrapper = styled.div`
  width: 100%;
  display: none;

  @media ${device.md} {
    display: block;
  }
`;

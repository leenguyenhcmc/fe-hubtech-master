import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div<{ background: string }>`
  width: 100%;
  height: auto;
  padding: 18px;
  background: ${props => props.background};
  border-radius: 24px;

  @media ${device.md} {
    height: 480px;
    padding: 36px;
  }
`;

export const Image = styled.img`
  width: 100%;
  object-fit: contain;
`;

export const Content = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;

  gap: 18px;
`;

export const IconWrapper = styled.div`
  width: 42px;
  height: 42px;
  background: ${props => props.theme.colors.primary.main};

  border-radius: 6px;

  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 18px;
    height: 18px;

    path,
    rect {
      fill: #ffffff;
    }
  }
`;

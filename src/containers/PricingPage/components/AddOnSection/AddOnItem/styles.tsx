import styled from 'styled-components';

import { uGradientColor } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  background: #ffffff;

  border-radius: 12px;
  padding: 18px 18px;

  display: flex;
  justify-content: flex-start;
  align-items: flex-start;

  cursor: pointer;
  transition: all 0.4s;

  &:hover {
    box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.1);
  }
`;

export const IconWrapper = styled.div`
  width: 52px;
  height: 52px;
  ${uGradientColor}

  flex-shrink: 0;
  border-radius: 12px;

  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;
  transition: all 0.2s;

  svg {
    width: 24px;
    height: 24px;

    react,
    path {
      fill: #ffffff;
    }
  }
`;

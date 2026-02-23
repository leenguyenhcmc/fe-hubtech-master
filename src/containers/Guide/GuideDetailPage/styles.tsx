import { Tabs } from 'antd';
import styled from 'styled-components';

import { device, overlay } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  height: fit-content;
  min-height: calc(100vh - 58px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
`;

export const TabsWrapper = styled.div`
  width: 100%;
  background: #ffffff;
  padding: 0px 24px 24px 24px;
  border-radius: 12px;

  position: relative;
  z-index: 1;

  border: 1px solid #d9d9d9;
`;

export const CTabs = styled(Tabs)``;

export const LeftWrapper = styled.div`
  width: 100%;
  border: 1px solid #d9d9d9;
`;

export const Content = styled.div`
  p,
  span {
    font-size: ${props => props.theme.font.size.xs};
    font-weight: 500 !important;
    line-height: 24px;
    font-family: ${p => p.theme.font.family} !important;
  }
`;

export const GuidePart = styled.div`
  height: fit-content;

  @media ${device.md} {
    height: calc(100vh - 64px);
    overflow: scroll;
    ${overlay}
  }
`;

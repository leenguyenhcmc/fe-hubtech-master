import { Tabs } from 'antd';
import styled from 'styled-components';

import { device } from '@src/styled';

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
  padding: 0px;
  border-radius: 18px;

  position: relative;
  z-index: 1;
`;

export const CTabs = styled(Tabs)`
  .ant-tabs-tab {
    margin: 0px;
    padding: 12px 28px !important;

    .ant-tabs-tab-btn {
      font-weight: ${props => props.theme.font.weight.medium} !important;
    }
  }
`;

export const Content = styled.div`
  width: 100%;

  @media ${device.md} {
    width: 768px;
  }
`;

import { Tabs } from 'antd';
import styled from 'styled-components';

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
  border-radius: 18px;

  position: relative;
  z-index: 1;
`;

export const CTabs = styled(Tabs)``;

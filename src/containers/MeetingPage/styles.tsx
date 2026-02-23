import { Form, Tabs } from 'antd';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  height: fit-content;
  min-height: calc(100vh - 58px);
  background: #ffffff;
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

export const CForm = styled(Form)`
  width: 100%;

  ant-input {
    height: 64px;
  }

  @media ${device.md} {
    width: 100%;
  }
`;

export const FormWrapper = styled.div`
  width: 100%;
  padding: 24px;
  border-radius: 12px;

  border: 1px solid #d9d9d9;
`;

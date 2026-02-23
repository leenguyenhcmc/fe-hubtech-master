import { Row } from 'antd';
import { Text } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  padding-top: 3.6rem;
  padding-bottom: 3.6rem;
`;

export const Title = styled(Text)`
  display: block;
  font-weight: 700 !important;
  text-align: center;
  margin-bottom: 1.8rem;

  @media ${device.sm} {
    text-align: left;
  }
`;

export const CRow = styled(Row)`
  margin: 0 !ỉmportant;
  align-items: stretch;
`;

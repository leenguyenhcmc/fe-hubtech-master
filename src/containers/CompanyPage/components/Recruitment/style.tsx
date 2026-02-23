import { Row, Input, Select } from 'antd';
import { Text } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;

  .items-wrap {
    width: 100%;
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    row-gap: 6rem;
    align-items: stretch;
  }

  padding-top: 36px !important;
  padding-bottom: 36px !important;

  @media ${device.md} {
    padding-top: 64px !important;
    padding-bottom: 64px !important;
  }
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
  margin: 0 !important;
  align-items: stretch;
`;

export const CSearch = styled(Input.Search)`
  .ant-input-affix-wrapper {
    height: 50px;
  }

  .ant-input-group-addon {
    button {
      height: 50px;
    }
  }
`;

export const CSelect = styled(Select)`
  .ant-select-selector {
    height: 50px !important;
  }

  .ant-select-selection-item {
    line-height: 50px !important;
  }
`;

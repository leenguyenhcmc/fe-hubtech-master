import { Row, Input, Select } from 'antd';
import { Text } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  padding-top: 0rem;
  padding-bottom: 3.6rem;

  max-width: 1120px;

  @media only screen and (min-width: 1230px) {
    padding-left: 0px !important;
    padding-right: 0px !important;
  }

  img {
    object-fit: cover;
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
  margin: 0 !ỉmportant;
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

export const Line = styled.div`
  width: 1px;
  height: 18px;
  background: #c4c4c4;
  margin: 4px 0px;
`;

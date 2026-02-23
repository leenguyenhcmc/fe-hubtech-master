import { Collapse } from 'farmhub-ui-core';
import styled from 'styled-components';

export const CCollapse = styled(Collapse)`
  display: flex;
  flex-direction: column;

  gap: 12px;

  border: none;
  background: #ffffff;

  .ant-collapse-item {
    border: 1px solid #d9d9d9;
    border-radius: 8px !important;
    overflow: hidden;

    .ant-collapse-header {
      color: ${props => props.theme.colors.primary.dark};
      font-size: 14px;
      font-weight: ${props => props.theme.font.weight.bold};
    }
  }

  .ant-collapse-content-box {
    p {
      font-weight: ${props => props.theme.font.weight.regular};
    }
  }
`;

import { Collapse, Table } from 'antd';
import { Button } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 18px 0px;

  gap: 36px;

  position: relative;

  @media ${device.lg} {
    padding: 64px 0px;

    gap: 84px;
  }
`;

export const CTable = styled(Table)`
  width: 100%;

  border-radius: 12px;
  border: 1px solid #f1f1f1;

  overflow: hidden;

  display: none;

  @media ${device.lg} {
    display: table;
  }

  .ant-table-cell {
    border: 0px;

    &::before {
      display: none;
    }
  }

  tr {
    th {
      background: #ffffff;
      padding: 24px;
    }

    td {
      padding: 24px;
    }
  }
`;

export const CCollapse = styled(Collapse)`
  width: 100%;
  background: #ffffff;

  display: block;

  .ant-collapse-item {
    background: #ffffff;
    border-radius: 0px !important;

    border: 0px;
  }

  .ant-collapse-content-box {
    padding: 12px 0px !important;
  }

  .ant-collapse-content {
    background: #ffffff;
  }

  .ant-collapse-header {
    color: ${props => props.theme.colors.primary.dark};
    background: ${props => props.theme.colors.navbar.main};
    padding: 18px !important;
    font-weight: ${props => props.theme.font.weight.bold};
  }
`;

export const CButton = styled(Button)<{ color: string }>`
  height: 42px;

  background: ${props => props.color};
  border-color: ${props => props.color};

  padding: 12px 28px;

  span {
    font-weight: 600 !important;
    color: ${props => props.theme.colors.primary.dark};
  }

  box-sizing: border-box;
  transition: all 0.4s;

  &:hover {
    background: ${props => props.color};
    border-color: ${props => props.color};
  }

  &:active,
  &:focus {
    border-color: ${props => props.color};
    background: ${props => props.color};
  }
`;

export const PopularWrapper = styled.div`
  width: calc(100% / 24 * 5);
  height: calc(100% + 24px);
  background: none;
  pointer-events: none;

  display: none;

  border-radius: 8px;
  overflow: hidden;

  border: 1px solid ${props => props.theme.colors.primary.main};

  position: absolute;

  top: 0;
  left: calc(100% / 3 * 1);

  transform: translate(0, -24px);
  z-index: 2;

  @media ${device.lg} {
    display: block;
    left: calc(100% / 24 * 14);
  }
`;

export const DividerSection = styled.div`
  width: 100%;
  border-top: 1px solid #d9d9d9;

  position: relative;

  &::after {
    content: 'Bảng so sánh các gói';
    width: fit-content;
    padding: 8px 18px;
    display: block;
    text-wrap: nowrap;

    background: #ffffff;

    border-radius: 999px;

    color: ${props => props.theme.colors.primary.main};
    font-weight: ${props => props.theme.font.weight.bold};

    border: 1px solid ${props => props.theme.colors.primary.main};

    position: absolute;
    top: 0;
    left: 50%;

    transform: translate(-50%, -50%);

    z-index: 1;
  }
`;

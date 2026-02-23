import { Drawer, Menu } from 'antd';
import { Row } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const CDrawer = styled(Drawer)`
  .ant-drawer-content-wrapper {
    width: 100vw !important;
    @media ${device.xs} {
      width: 378px !important;
    }
  }

  .ant-drawer-header {
    display: none;
  }
`;

export const Brand = styled.div`
  align-self: center;
  display: flex;
  align-items: center;

  cursor: pointer;
  img {
    height: 42px !important;
  }
`;

export const CMenu = styled(Menu)`
  border: 0px;

  .ant-menu-submenu-title {
    height: fit-content !important;
    padding: 4px 0px !important;
    border: 0px;

    font-weight: 700 !important;
    font-size: 15px !important;

    span {
      font-weight: 700 !important;
    }
  }

  .ant-menu-sub {
    background: none;

    .ant-menu-item {
      height: fit-content;
      padding: 6px 18px !important;

      border-top: 1px solid #f1f1f1;
    }
  }

  > .ant-menu-item.ant-menu-item-only-child {
    height: fit-content;
    padding: 4px 0px !important;
    border: 0px;

    font-size: 15px !important;

    span {
      font-weight: 700 !important;
    }
  }

  .ant-menu-item-selected {
    border: 0px;
    background: #ffffff !important;

    &::after {
      display: none;
    }
  }

  .ant-menu-submenu-arrow {
    right: 0;
  }
`;

export const SubMenuItem = styled(Row)<{ color: string }>`
  gap: 12px;

  svg {
    width: 22px;
    height: 22px;

    ${props =>
      props.color == '#39B54A' &&
      `
    path,
    rect,
    circle {
      fill: ${props.color};
    }`}
  }
`;

export const Content = styled.div`
  width: 100%;
  height: calc(100vh - 64px);

  overflow: auto;

  ::-webkit-scrollbar {
    display: none;
  }
`;

export const CloseButton = styled.div``;

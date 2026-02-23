import { Modal, Select, Input } from 'antd';
import styled from 'styled-components';

import { device } from '@src/styled';

export const CModal = styled(Modal)`
  width: 840px !important;
  height: calc(100vh - 72px) !important;

  .ant-modal-content {
    width: 100%;

    @media ${device.md} {
      width: 100%;
      height: 100%;
    }

    border-radius: 12px;
  }

  .ant-modal-header {
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;

    .ant-modal-title {
      color: ${props => props.theme.colors.primary.main};
      font-weight: 700;
    }
  }

  .ant-modal-body {
    height: 100%;
    padding: 0px;
    padding: none;
  }

  .ant-modal-footer {
    display: none;
  }
`;

export const Content = styled.div`
  width: 100%;
  height: calc(100% - 48px);

  overflow-y: scroll;
  overflow-x: hidden;

  .pg-viewer-wrapper {
    overflow-y: scroll;
    overflow-x: hidden;

    background: #f1f1f1;
  }

  .pdf-canvas {
    display: flex;
    justify-content: center;

    margin-top: 12px;
  }
`;

export const CSelect = styled(Select)`
  width: 240px !important;
  height: 42px;

  .ant-select-selector {
    height: 42px !important;

    .ant-select-selection-search-input {
      height: 42px !important;
    }

    .ant-select-selection-placeholder {
      line-height: 42px;
    }

    .ant-select-selection-item {
      line-height: 42px;
    }
  }
`;

export const CSearch = styled(Input)`
  width: 240px !important;
  height: 42px;

  .ant-input {
    height: 42px !important;
  }
`;

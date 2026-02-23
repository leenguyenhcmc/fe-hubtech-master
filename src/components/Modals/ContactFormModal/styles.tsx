import { Form } from 'antd';
import { Modal } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const CModal = styled(Modal)`
  width: calc(100vw - 24px) !important;

  @media ${device.sm} {
    width: 85vw !important;
  }

  @media ${device.lg} {
    width: 520px !important;
  }

  .ant-modal-close {
    width: 36px;
    height: 36px;
    background: #ffffff;

    border-radius: 50%;

    top: 12px;
    right: 12px;

    @media ${device.lg} {
      top: -36px;
      right: -36px;
    }

    .ant-modal-close-x {
      width: 38px;
      height: 38px;

      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .ant-modal-content {
    width: calc(100vw - 24px) !important;

    height: 100%;
    border-radius: 18px;

    @media ${device.sm} {
      width: 85vw !important;
    }

    @media ${device.lg} {
      width: 520px !important;
    }
    .ant-modal-header {
      display: none;
    }

    .ant-modal-body {
      height: 100%;
      padding: 18px;

      @media ${device.sm} {
        padding: 24px;
      }

      @media ${device.lg} {
        padding: 48px;
      }
    }
  }
`;

export const CForm = styled(Form)`
  width: 100%;

  ant-input {
    height: 64px;
  }

  @media ${device.md} {
    width: 100%;
  }
`;

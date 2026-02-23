import { Form } from 'antd';
import { Modal } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const CModal = styled(Modal)`
  width: calc(100vw - 24px) !important;

  @media ${device.sm} {
    width: calc(100vw - 36px) !important;
  }

  @media ${device.lg} {
    width: 1024px !important;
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
      width: calc(100vw - 36px) !important;
    }

    @media ${device.lg} {
      width: 1024px !important;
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

export const FormWrapper = styled.div`
  padding-left: 36px;

  border-left: 1px solid #f1f1f1;
  // box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.1);
`;

export const CForm = styled(Form)`
  width: 100%;

  .ant-form-item-control-input {
    min-height: 50px;

    .ant-form-item-control-input-content {
      height: 100%;

      .ant-input {
        height: 50px;
      }
    }
  }

  @media ${device.md} {
    width: 100%;
  }
`;

export const IconWrapper = styled.div<{ iconColor: string }>`
  width: 42px;
  height: 42px;
  background: ${props => props.iconColor};

  border-radius: 12px;

  display: flex;
  justify-content: center;
  align-items: center;

  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;

    path {
      fill: #ffffff;
    }
  }
`;

export const Image = styled.img`
  width: 100%;
`;

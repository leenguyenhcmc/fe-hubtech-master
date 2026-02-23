import { Form } from 'antd';
import styled from 'styled-components';

import { device } from '@src/styled';

const backgroundDotted = require('@src/assets/background/bg_with_dotted.png');

export const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  .ant-carousel {
    width: 100% !important;
  }

  background-image: url(${backgroundDotted});
  background-repeat: no-repeat;
  background-size: 480px 480px;
  background-position: center;
`;

export const FormWrapper = styled.div`
  padding: 18px 0px;
  background: #ffffff;

  border-radius: 24px;

  box-shadow: none;

  @media ${device.md} {
    box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.1);
    padding: 36px;
  }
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

  .ant-input-group-addon {
    padding-right: 32px;
  }

  .ant-form-item-explain.ant-form-item-explain-connected {
    span,
    div {
      font-size: ${props => props.theme.font.size.xxs};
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

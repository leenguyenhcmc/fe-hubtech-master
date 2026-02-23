import { Radio } from 'antd';
import styled from 'styled-components';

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

export const CRadio = styled(Radio.Group)`
  display: flex;
  background: #ffffff;

  .ant-radio-button-wrapper {
    width: 100px;
    height: 42px !important;
    background: none !important;
    padding: 0px 12px;

    font-size: 13px;

    display: flex;
    align-items: center;
    justify-content: center;

    position: relative;

    .ant-radio-button {
      &:focus {
        border: 0px !important;
        outline: none !important;
        box-shadow: none !important;
      }
    }
  }

  .ant-radio-button-wrapper-checked {
    height: 42px !important;
    border-color: #d9d9d9 !important;

    span {
      z-index: 2;
    }

    &::before {
      content: ' ';
      width: calc(100% - 6px);
      height: calc(100% - 6px);
      top: 50%;
      left: 3px;

      transform: translate(0px, -50%);

      position: absolute;
      border-radius: 999px;

      z-index: 1;
    }
  }

  .ant-radio-button-wrapper:first-child {
    border-radius: 999px 0px 0px 999px;
    border-right-color: #ffffff !important;
  }

  .ant-radio-button-wrapper:last-child {
    position: relative;
    border-radius: 0px 999px 999px 0px;
    border-left-color: #ffffff !important;
  }
`;

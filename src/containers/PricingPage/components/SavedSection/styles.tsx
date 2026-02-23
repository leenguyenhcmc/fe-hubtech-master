import { Slider } from 'antd';
import styled from 'styled-components';

import { device, uBackground } from '@src/styled';

export const Wrapper = styled.div`
  width: 100%;

  display: flex;
  justify-content: center;

  ${uBackground}
`;

export const ResultWrapper = styled.div`
  width: 100%;
  height: 100%;
  background: #ffffff;

  padding: 24px;
  border-radius: 12px;

  @media ${device.lg} {
    padding: 36px;
  }
`;

export const FormWrapper = styled.div`
  width: 100%;
  height: 100%;
  background: #ffffff;

  padding: 24px;
  border-radius: 12px;

  @media ${device.lg} {
    padding: 36px;
  }
`;

export const CSlider = styled(Slider)`
  .ant-slider-rail {
    height: 12px;
  }
  .ant-slider-step {
    height: 12px;
  }
  .ant-slider-track {
    height: 12px;
  }

  .ant-slider-dot {
    width: 16px;
    height: 16px;
  }

  .ant-slider-handle.ant-tooltip-open {
    width: 20px;
    height: 20px;
  }

  .ant-slider-mark {
    top: 24px;
  }
`;

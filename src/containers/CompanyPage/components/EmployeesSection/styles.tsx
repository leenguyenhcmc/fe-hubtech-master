import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.section`
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding-top: 36px !important;
  padding-bottom: 36px !important;

  @media ${device.md} {
    padding-top: 64px !important;
    padding-bottom: 64px !important;
  }

  .items-wrap {
    width: 100%;
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    row-gap: 6rem;
    align-items: stretch;
  }

  .ant-tabs-tab-btn {
    font-size: ${props => props.theme.font.size.sm} !important;
    font-weight: ${props => props.theme.font.weight.bold} !important;
  }
`;

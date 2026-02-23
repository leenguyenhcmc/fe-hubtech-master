// import { device } from '@farmhub/shared/src/styled/device';
import styled from 'styled-components';

export const Wrapper = styled.section`
  padding-top: 6rem;
  padding-bottom: 6rem;
  width: 100%;

  background: #ffffff;

  .items-wrap {
    width: 100%;
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    row-gap: 6rem;
    align-items: stretch;
  }

  .ant-carousel {
    width: 100% !important;
  }
`;

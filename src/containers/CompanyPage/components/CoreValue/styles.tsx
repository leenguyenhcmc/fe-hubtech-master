// import { device } from '@farmhub/shared/src/styled/device';
import styled from 'styled-components';

export const Wrapper = styled.section`
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;

  .items-wrap {
    width: 100%;
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    row-gap: 6rem;
    align-items: stretch;
  }
`;

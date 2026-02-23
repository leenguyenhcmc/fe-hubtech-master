import { Button } from 'farmhub-ui-core';
import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const CButton = styled(Button)`
  height: 50px;

  padding: 12px 24px;
  box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.1);

  span {
    font-weight: 700 !important;
  }
`;

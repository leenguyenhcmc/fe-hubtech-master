import { Button } from 'farmhub-ui-core';
import styled from 'styled-components';

export const CButton = styled(Button)`
  height: 50px;

  padding: 12px 24px;
  box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.1);

  span {
    font-weight: 700 !important;
  }
`;

export const ViewVideo = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  transition: all 0.4s;

  cursor: pointer;

  &:hover {
    gap: 12px;
  }
`;

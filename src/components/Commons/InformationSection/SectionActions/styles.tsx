import { Button } from 'farmhub-ui-core';
import styled from 'styled-components';

export const CButton = styled(Button)<{ color: string }>`
  height: 50px;

  background: ${props => props.color};
  border-color: ${props => props.color};

  padding: 12px 28px;
  filter: drop-shadow(0px 6px 6px ${props => props.color});

  // box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.1);

  span {
    font-weight: 700 !important;
  }

  box-sizing: border-box;
  transition: all 0.4s;

  &:hover {
    background: ${props => props.color};
    border-color: ${props => props.color};
    filter: opacity(0.8) drop-shadow(0px 6px 6px ${props => props.color});
  }

  &:active,
  &:focus {
    border-color: ${props => props.color};
    background: ${props => props.color};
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

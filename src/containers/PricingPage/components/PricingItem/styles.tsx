import { Button } from 'farmhub-ui-core';
import styled from 'styled-components';

import { device } from '@src/styled';

export const Wrapper = styled.div<{ color: string; isPopular: boolean }>`
  width: 100%;
  height: 100%;
  background: #ffffff;
  border-radius: 24px;

  border: 2px solid ${props => props.color};

  padding: 0px;

  display: flex;
  flex-direction: column;
  align-items: center;

  transition: all 0.4s;
  cursor: pointer;
  overflow: hidden;

  transform: none;

  &:hover {
    box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.1);
  }

  ul {
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    li {
      list-style: none;
      padding: 8px 0px;
      font-size: 13px !important;
      font-weight: 500;
      color: ${props => props.theme.colors.text.secondary};
    }
  }

  @media ${device.lg} {
    height: ${props => (props.isPopular ? 'calc(100% + 64px) !important' : '100%')};
    transform: ${props => (props.isPopular ? ' translate(0, -32px)' : ' translate(0, 0)')};
  }
`;

export const CButton = styled(Button)<{ color: string }>`
  height: 50px;

  background: ${props => props.color} !important;
  border-color: ${props => props.color} !important;

  padding: 12px 28px;

  span {
    font-weight: 600 !important;
    color: ${props => props.theme.colors.primary.dark};
  }

  box-sizing: border-box;
  transition: all 0.4s;

  &:hover {
    background: ${props => props.color} !important;
    border-color: ${props => props.color} !important;
  }

  &:active,
  &:focus {
    border-color: ${props => props.color} !important;
    background: ${props => props.color} !important;
  }
`;

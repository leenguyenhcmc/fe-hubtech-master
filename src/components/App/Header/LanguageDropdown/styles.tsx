import { Dropdown } from 'farmhub-ui-core';
import styled, { css } from 'styled-components';

import { device } from '@src/styled';

export const AvatarStyles = css`
  border: 2px solid #fff;
  box-shadow: 0 0 6px #f1f1f1;
  flex-shrink: 0;

  position: relative;

  &:hover {
    &::after {
      content: ' ';
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.25);

      border-radius: 50%;

      position: absolute;
      top: 0;
      left: 0;

      z-index: 1;
    }
  }
`;

export const LoginStyles = css`
  border-bottom: 1px solid transparent;
  &:hover {
    color: #ffffff !important;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

export const Wrapper = styled.div`
  flex-shrink: 0;

  .username {
    display: none;
  }

  .login-mobile {
    display: flex;
  }

  .login-website {
    display: none;
  }

  & .ant-dropdown-menu-item {
    padding: 18px;
  }

  @media ${device.md} {
    .username {
      display: inline;
    }

    .login-mobile {
      display: none;
    }

    .login-website {
      display: flex;
    }
  }
`;

export const IconWrapper = styled.div`
  width: 42px;
  height: 42px;
  background: #f5f5f5;

  border-radius: 50%;

  display: flex;
  justify-content: center;
  align-items: center;

  cursor: pointer;

  &:hover {
    background: #f1f1f1;
  }
`;

export const WrapperItem = styled.div`
  & .ant-dropdown-menu-item {
    padding: 12px 18px;
    font-size: 13px;
    color: ${props => props.theme.colors.text.secondary};
  }
`;

export const CDropdown = styled(Dropdown)`
  height: 42px;
`;

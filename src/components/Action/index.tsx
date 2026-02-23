import { Button, ButtonProps, ButtonType, Icon, IconProps, DropdownItem, DropdownItemProps } from 'farmhub-ui-core';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as React from 'react';

import { useAppDispatch, useAppSelector } from '@src/app';
import { refreshAccessToken, selectAppDevice, selectAuth } from '@src/slice';
import { DEVICES, handleRedirectPopupSignIn, handleRedirectSignIn, saveCurrentPathAsPreviousPath } from '@src/utils';

import { A } from './styles';

const Action = ({
  requireAuth = false,
  children,
  disabled = false,
  onClick,
  iconProps,
  buttonProps,
  dropdownItemProps,
  renderProp,
  ...props
}: ActionProps): JSX.Element => {
  const router = useRouter();
  const auth = useAppSelector(selectAuth);
  const dispatch = useAppDispatch();
  const appDevice = useAppSelector(selectAppDevice);

  const handleSilentRefreshToken = async (e: any) => {
    try {
      await dispatch(refreshAccessToken()).unwrap();
      onClick(e);
    } catch (error) {
      // if (router.pathname === '/co-buy/auth/[coBuyID]') {
      //   router.push(`/co-buy/${router.query.coBuyID}`);
      // } else {
      saveCurrentPathAsPreviousPath(router.asPath);
      if (appDevice.device == DEVICES.DESKTOP) {
        handleRedirectSignIn(router, '/sign-in');
      } else {
        handleRedirectPopupSignIn(router, '/sign-in');
      }

      // }
    }
  };

  const onClickWithAuth = (e: any) => {
    e.stopPropagation();
    if (auth.isLogout) {
      // if (router.pathname === '/co-buy/auth/[coBuyID]') {
      //   router.push(`/co-buy/${router.query.coBuyID}`);
      // } else {
      saveCurrentPathAsPreviousPath(router.asPath);
      if (appDevice.device == DEVICES.DESKTOP) {
        handleRedirectSignIn(router, '/sign-in');
      } else {
        handleRedirectPopupSignIn(router, '/sign-in');
      }
      // }
    } else {
      handleSilentRefreshToken(e);
    }
  };

  if (iconProps) {
    return (
      <Icon onClick={e => (disabled ? '' : requireAuth ? onClickWithAuth(e) : onClick(e))} {...iconProps}>
        {children}
      </Icon>
    );
  }

  if (buttonProps) {
    let button = (
      <Button disabled={disabled} onClick={e => (requireAuth ? onClickWithAuth(e) : onClick(e))} {...buttonProps}>
        {children}
      </Button>
    );
    if (buttonProps.type === ButtonType.Link) {
      button = (
        <Link href={buttonProps.href || (onClick && onClick())} passHref>
          <A width={buttonProps.width} height={buttonProps.height} href={buttonProps.href || (onClick && onClick())}>
            {button}
          </A>
        </Link>
      );
    }
    return <>{button}</>;
  }
  if (dropdownItemProps) {
    return (
      <DropdownItem onClick={e => (requireAuth ? onClickWithAuth(e) : onClick(e))} {...dropdownItemProps} {...props}>
        {children}
      </DropdownItem>
    );
  }
  if (renderProp) {
    return <>{renderProp({ onClick: requireAuth ? onClickWithAuth : onClick })}</>;
  }

  return <></>;
};

export default Action;

type ClickFunc = (e?: any) => any;

export interface ActionProps {
  requireAuth?: boolean;
  buttonProps?: Pick<ButtonProps, Exclude<keyof ButtonProps, 'onClick' | 'children'>>;
  iconProps?: Pick<IconProps, Exclude<keyof IconProps, 'onClick' | 'children'>>;
  dropdownItemProps?: Pick<DropdownItemProps, Exclude<keyof DropdownItemProps, 'onClick' | 'children'>>;
  onClick: ClickFunc;
  renderProp?: ({ onClick }: { onClick: ClickFunc }) => React.ReactNode;
  children?: React.ReactNode;
  disabled?: boolean;
}

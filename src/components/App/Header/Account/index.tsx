/* eslint-disable jsx-a11y/anchor-is-valid */
import { Divider, Menu } from 'antd';
import {
  Avatar,
  Button,
  ButtonType,
  Column,
  Dropdown,
  DropdownPlacement,
  Padding,
  Row,
  Text,
  UserOutlined,
} from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { useAppDispatch, useAppSelector } from '@src/app';
import Action from '@src/components/Action';
import AccountSkeleton from '@src/components/Skeleton/AccountSkeleton';
import { buttonData } from '@src/data';
import { labelData } from '@src/data/app/label';
import { selectAuth, logout, resetAccount, selectAccount, openContactModal } from '@src/slice';
import { formatImageUrl, handleRedirectSignIn } from '@src/utils';

import Apps from '../Apps';
import LanguageDropdown from '../LanguageDropdown';
import { AvatarStyles, IconWrapper, Wrapper, WrapperItem } from './styles';

const Account = (): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const dispatch = useAppDispatch();
  const auth = useAppSelector(selectAuth);
  const account = useAppSelector(selectAccount);

  const getDropdownItemProps = (pathname: string) => {
    return {
      key: pathname,
    };
  };

  const signOut = async () => {
    try {
      await dispatch(logout()).unwrap();
      dispatch(resetAccount());
    } catch (error) {
      console.log('An error occurred while logging out', error);
    }
  };

  const dropdownItems = [
    <>
      <Padding padding="0px 18px 18px 12px">
        <Row styles={{ gap: 8 }}>
          <Avatar
            size={42}
            {...(auth.item?.avatar
              ? { src: formatImageUrl(auth.item?.avatar) }
              : { icon: { children: <UserOutlined /> } })}
            styles={AvatarStyles}
          />
          <Column styles={{ gap: 2 }}>
            <Text
              size="xs"
              weight="extraBold"
              color="primary"
              textTransform="capitalize"
              styles={{ fontSize: '13px !important' }}
            >
              {auth.item?.fullName || 'Trống'}
            </Text>
            <Text size="xxs" color="secondary" styles={{ fontStyle: auth.item?.email ? 'normal' : 'italic' }}>
              {auth.item?.email || labelData[locale].labelNoEmail}
            </Text>
          </Column>
        </Row>
      </Padding>
      <Menu.Divider style={{ margin: 0 }} />
    </>,
    <WrapperItem>
      <Action onClick={signOut} dropdownItemProps={getDropdownItemProps('/signout')}>
        {buttonData[locale].logout}
      </Action>
    </WrapperItem>,
  ];

  return auth.isCheckAuthLoading || account.isLoading ? (
    <AccountSkeleton />
  ) : auth?.item?.id ? (
    <Row styles={{ gap: 12 }}>
      {!account?.user?.domain && (
        <>
          <Button
            height="32px"
            ghost
            type={ButtonType.Primary}
            onClick={() => {
              dispatch(openContactModal({ data: '' }));
            }}
            styles={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Text size="xxs" color="main" weight="extraBold" lineHeight="18px" textTransform="uppercase">
              {buttonData[locale].start}
            </Text>
          </Button>
          <Divider type="vertical" style={{ margin: '0px 4px', height: '24px' }} />
        </>
      )}
      <Apps />
      <LanguageDropdown />
      <Dropdown
        arrow
        items={dropdownItems}
        placement={DropdownPlacement.BottomRight}
        containerId="header"
        menu={{ padding: '12px 0px', width: '280px' }}
      >
        <Wrapper>
          <Row styles={{ cursor: 'pointer', maxWidth: 136, width: 'fit-content', gap: 4 }}>
            <Avatar
              size={36}
              {...(auth.item?.avatar
                ? { src: formatImageUrl(auth.item?.avatar) }
                : { icon: { children: <UserOutlined /> } })}
              styles={AvatarStyles}
            />
          </Row>
        </Wrapper>
      </Dropdown>
    </Row>
  ) : (
    <Wrapper>
      <Row className="login-website" styles={{ gap: 12 }}>
        <Apps />
        <LanguageDropdown />
        <Button
          width="100px"
          height="42px"
          type={ButtonType.Primary}
          onClick={() => {
            handleRedirectSignIn(router, '/sign-in');
          }}
        >
          {buttonData[locale].login}
        </Button>
        <Button
          width="100px"
          height="42px"
          type={ButtonType.Primary}
          ghost
          onClick={() => {
            handleRedirectSignIn(router, '/sign-up');
          }}
        >
          {buttonData[locale].register}
        </Button>
      </Row>
      <IconWrapper
        className="login-mobile"
        onClick={() => {
          handleRedirectSignIn(router, '/sign-in');
        }}
      >
        <UserOutlined width="22px" height="22px" color="#8C8C8C" />
      </IconWrapper>
    </Wrapper>
  );
};

export default Account;

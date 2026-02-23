/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/anchor-is-valid */
import { Menu } from 'antd';
import { Avatar, Button, ButtonType, CloseOutlined, Column, Row, Text, UserOutlined } from 'farmhub-ui-core';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppDispatch, useAppSelector } from '@src/app';
import { DashboardFilledIcon, QRCodeFilledIcon } from '@src/components/Icons';
import { buttonData, menu } from '@src/data';
import { labelData } from '@src/data/app/label';
import { env } from '@src/env';
import { logout, openContactModal, resetAccount, selectAccount, selectAuth } from '@src/slice';
import { theme } from '@src/styled';
import { formatImageUrl, handleRedirectPopupSignIn } from '@src/utils';

import { AvatarStyles } from '../Account/styles';
import { Brand, CDrawer, CMenu, SubMenuItem, Content, CloseButton } from './styles';

const { SubMenu } = Menu;

type MenuDrawerProps = {
  visible: boolean;
  onCancel: () => void;
};

const MenuDrawer = ({ visible, onCancel }: MenuDrawerProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const dispatch = useAppDispatch();
  const account = useAppSelector(selectAccount);
  const auth = useAppSelector(selectAuth);

  const signOut = async () => {
    try {
      await dispatch(logout()).unwrap();
      dispatch(resetAccount());
    } catch (error) {
      console.log('An error occurred while logging out', error);
    }
  };

  const handleRenderMenu = () => [
    ...menu[locale].map((item: any) => {
      if (item.subMenu.length > 0) {
        return (
          <SubMenu
            key={item.route}
            title={
              <span>
                <span>{item.label}</span>
              </span>
            }
          >
            {item.subMenu.map((subMenu: any) => (
              <>
                <Menu.Item key={`${item.route}-${subMenu.route}`}>
                  <Link href={subMenu.route} locale={locale}>
                    <a onClick={onCancel}>
                      <SubMenuItem color={subMenu.color}>
                        {subMenu.icon}
                        <Text weight="bold" color="secondary">
                          {subMenu.label}
                        </Text>
                      </SubMenuItem>
                    </a>
                  </Link>
                </Menu.Item>
              </>
            ))}
          </SubMenu>
        );
      }

      return (
        <Menu.Item key={item.route}>
          <Link href={item.route} locale={locale}>
            <a onClick={onCancel}>{item.label}</a>
          </Link>
        </Menu.Item>
      );
    }),
    <SubMenu
      key="redirect"
      title={
        <span>
          <span>{labelData[locale].labelRedirect}</span>
        </span>
      }
    >
      {account?.user?.domain && (
        <>
          {/* <Menu.Item key="HUB CHECK">
            <SubMenuItem
              color={theme.colors.primary.main}
              onClick={() => {
                router.push(account?.user?.domain ?? '');
                onCancel();
              }}
            >
              <BeeFilledIcon />
              <Text weight="bold" color="secondary">
                HUB BEE
              </Text>
            </SubMenuItem>
          </Menu.Item> */}
          <Menu.Item key="HUB BEE - ADMIN">
            <SubMenuItem
              color={theme.colors.primary.main}
              onClick={() => {
                router.push(`${account?.user?.domain ?? 'https://stag.hubadmin.asia/'}/admin`);
                onCancel();
              }}
            >
              <DashboardFilledIcon />
              <Text weight="bold" color="secondary">
                HUB BEE - ADMIN
              </Text>
            </SubMenuItem>
          </Menu.Item>
        </>
      )}
      <Menu.Item key="HUB CHECK">
        <SubMenuItem
          color={theme.colors.primary.main}
          onClick={() => {
            router.push(env.hubtech.hubcheckWebApp ?? '');
            onCancel();
          }}
        >
          <QRCodeFilledIcon />
          <Text weight="bold" color="secondary">
            HUB CHECK
          </Text>
        </SubMenuItem>
      </Menu.Item>
      {/* <Menu.Item key="HUB SUPPLY">
        <SubMenuItem
          color={theme.colors.primary.main}
          onClick={() => {
            router.push(env.hubtech.hubsupplyWebApp ?? '');
            onCancel();
          }}
        >
          <SupplyFilledIcon />
          <Text weight="bold" color="secondary">
            HUB SUPPLY
          </Text>
        </SubMenuItem>
      </Menu.Item> */}
    </SubMenu>,
    <Column styles={{ gap: 18, marginTop: 18 }}>
      {!auth?.item?.id ? (
        <>
          <Button
            width="100%"
            height="42px"
            type={ButtonType.Primary}
            onClick={() => {
              handleRedirectPopupSignIn(router, '/sign-in');
            }}
          >
            {buttonData[locale].login}
          </Button>
          <Button
            width="100%"
            height="42px"
            type={ButtonType.Primary}
            ghost
            onClick={() => {
              handleRedirectPopupSignIn(router, '/sign-up');
            }}
          >
            {buttonData[locale].register}
          </Button>
        </>
      ) : (
        <>
          <Button
            width="100%"
            height="42px"
            type={ButtonType.Primary}
            onClick={() => {
              dispatch(openContactModal({ data: '' }));
            }}
          >
            {buttonData[locale].start}
          </Button>
          <Button width="100%" height="42px" type={ButtonType.Primary} ghost onClick={signOut}>
            {buttonData[locale].logout}
          </Button>
        </>
      )}
    </Column>,
  ];

  return (
    <CDrawer placement="right" visible={visible} onClose={onCancel}>
      <Column styles={{ height: '100%', gap: 18 }}>
        <Row justifyContent="space-between">
          <a href="/">
            <Brand>
              <img src={require('@src/assets/images/logo/logo_hub.png')} alt="logo" />
            </Brand>
          </a>
          <Row width="fit-content" styles={{ gap: 12 }}>
            {auth?.item?.id && (
              <Avatar
                size={42}
                {...(auth.item?.avatar
                  ? { src: formatImageUrl(auth.item?.avatar) }
                  : { icon: { children: <UserOutlined /> } })}
                styles={AvatarStyles}
              />
            )}
            <CloseButton onClick={onCancel}>
              <CloseOutlined style={{ fontSize: 18 }} />
            </CloseButton>
          </Row>
        </Row>
        <Content>
          <CMenu style={{ width: '100%' }} mode="inline">
            {handleRenderMenu()}
          </CMenu>
        </Content>
      </Column>
    </CDrawer>
  );
};

export default MenuDrawer;

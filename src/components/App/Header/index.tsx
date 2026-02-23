/* eslint-disable jsx-a11y/anchor-is-valid */
import { Col, Divider, Row } from 'antd';
import { Row as CRow, Text } from 'farmhub-ui-core';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';

import { ArrowDownOutlineIcon, MenuOutlineIcon, PhoneFilledIcon } from '@src/components/Icons';
import { menu, support } from '@src/data';

import Account from './Account';
import ChildMenuItem from './ChildMenuItem';
import ContactItem from './ContactItem';
import LanguageDropdown from './LanguageDropdown';
import MenuDrawer from './MenuDrawer';
import {
  AccountWrapper,
  Brand,
  ChildMenu,
  ChildMenuWrapper,
  Content,
  GroupMenuWrapper,
  Li,
  CMenu,
  MenuButton,
  Wrapper,
  MobileWrapper,
} from './styles';
import ViewAll from './ViewAll';

const Header = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const [visible, setVisible] = React.useState(false);
  const [activeMenu, setActiveMenu] = React.useState<any>();

  const handleMouseEnter = (e: any, val: any) => {
    const bottomRec: HTMLElement | null = document.getElementById('bottom-rec');
    const menuWrapper: HTMLElement | null = document.getElementById('menu-wrapper');
    const childMenuWrapper: HTMLElement | null = document.getElementById('child-menu-wrapper');
    const childMenu: HTMLElement | null = document.getElementById('child-menu');

    if (e.target && childMenuWrapper && bottomRec && childMenu && menuWrapper) {
      setActiveMenu(val);
      bottomRec.style.transform = `translate(${e.target.offsetLeft}px, 0px)`;
      bottomRec.style.width = `${e.target.offsetWidth}px`;

      childMenuWrapper.style.transform = `translate(0px, 0px)`;
      childMenuWrapper.style.opacity = '1';
      childMenu.style.transitionDelay = '0.4s';
      childMenu.style.opacity = '1';
    }
  };

  const handleMouseLeave = (e: any) => {
    const menuWrapper: HTMLElement | null = document.getElementById('menu-wrapper');
    const childMenuWrapper: HTMLElement | null = document.getElementById('child-menu-wrapper');
    const childMenu: HTMLElement | null = document.getElementById('child-menu');

    if (childMenuWrapper && childMenu && menuWrapper) {
      childMenuWrapper.style.transform = `translate(0px, -100%)`;
      childMenuWrapper.style.opacity = '0';
      childMenu.style.transitionDelay = '0.1s';
      childMenu.style.opacity = '0';
    }
  };

  const handleMouseEnterChildMenu = (e: any) => {
    const menuWrapper: HTMLElement | null = document.getElementById('menu-wrapper');
    const childMenuWrapper: HTMLElement | null = document.getElementById('child-menu-wrapper');
    const childMenu: HTMLElement | null = document.getElementById('child-menu');
    if (childMenuWrapper && childMenu && menuWrapper) {
      childMenuWrapper.style.transform = `translate(0px, 0px)`;
      childMenuWrapper.style.opacity = '1';
      childMenu.style.transitionDelay = '0.4s';
      childMenu.style.opacity = '1';
    }
  };

  const handleMouseLeaveChildMenu = (e: any) => {
    const menuWrapper: HTMLElement | null = document.getElementById('menu-wrapper');
    const childMenuWrapper: HTMLElement | null = document.getElementById('child-menu-wrapper');
    const childMenu: HTMLElement | null = document.getElementById('child-menu');
    if (childMenuWrapper && childMenu && menuWrapper) {
      childMenuWrapper.style.transform = `translate(0px, -100%)`;
      childMenuWrapper.style.opacity = '0';
      childMenu.style.transitionDelay = '0.1s';
      childMenu.style.opacity = '0';
    }
  };

  const handleOpenMenu = () => {
    setVisible(true);
  };

  const handleCancelMenu = () => {
    setVisible(false);
  };

  return (
    <>
      <Wrapper id="header">
        <ChildMenuWrapper
          id="child-menu-wrapper"
          hasSubMenu={activeMenu?.subMenu?.length > 0}
          onMouseEnter={handleMouseEnterChildMenu}
          onMouseLeave={handleMouseLeaveChildMenu}
        >
          <ChildMenu id="child-menu" hasSubMenu={activeMenu?.subMenu?.length > 0}>
            {activeMenu?.subMenu?.length > 0 && (
              <>
                <CRow alignItems="flex-start" style={{ padding: '24px 0px' }}>
                  <GroupMenuWrapper>
                    <Row>
                      {activeMenu?.subMenu.map((item: any) => (
                        <Col span={8}>
                          <Link href={item.route} locale={locale}>
                            <a>
                              <ChildMenuItem
                                icon={item.icon}
                                title={item.label}
                                description={item.description}
                                color={item.color}
                                hoverBackground={item.background}
                                isProject={!!item?.isProject}
                              />
                            </a>
                          </Link>
                        </Col>
                      ))}
                    </Row>
                    {activeMenu.route == '/san-pham' && <ViewAll />}
                  </GroupMenuWrapper>
                </CRow>
                <Divider style={{ margin: 0 }} />
                <CRow styles={{ padding: '6px 0px' }}>
                  <ContactItem
                    title={support[locale].label}
                    description={support[locale].description}
                    icon={<PhoneFilledIcon width="28px" height="28px" />}
                    color="#5BB449"
                    hoverBackground="#EFF7ED"
                  />
                </CRow>
              </>
            )}
          </ChildMenu>
        </ChildMenuWrapper>
        <Content id="menu-wrapper">
          <CRow width="fit-content" styles={{ gap: 24 }}>
            <Link href="/" locale={locale}>
              <a>
                <Brand>
                  <img src={require('@src/assets/images/logo/logo_hub.png')} alt="logo" />
                </Brand>
              </a>
            </Link>

            <CMenu>
              <ul>
                {menu[locale].map((item: any) => (
                  <Li onMouseEnter={(e: any) => handleMouseEnter(e, item)} onMouseLeave={handleMouseLeave}>
                    {item.subMenu.length > 0 ? (
                      <button type="button">
                        <CRow styles={{ gap: 10 }}>
                          <Text weight="bold" color="dark">
                            {item.label}
                          </Text>
                          {item.subMenu.length > 0 && <ArrowDownOutlineIcon width="10px" height="10px" />}
                        </CRow>
                      </button>
                    ) : (
                      <button type="button" onClick={() => router.push(item.route)}>
                        <CRow styles={{ gap: 10 }}>
                          <Text weight="bold" color="dark">
                            {item.label}
                          </Text>
                          {item.subMenu.length > 0 && <ArrowDownOutlineIcon width="10px" height="10px" />}
                        </CRow>
                      </button>
                    )}
                  </Li>
                ))}
                <div id="bottom-rec" />
              </ul>
            </CMenu>
          </CRow>

          <AccountWrapper>
            <Account />
          </AccountWrapper>
          <MobileWrapper>
            <LanguageDropdown />
            <MenuButton onClick={handleOpenMenu}>
              <MenuOutlineIcon width="24px" height="24px" color="#000000" />
            </MenuButton>
          </MobileWrapper>
        </Content>
        <MenuDrawer visible={visible} onCancel={handleCancelMenu} />
      </Wrapper>
    </>
  );
};

export default Header;

import { MailFilled, PhoneFilled } from '@ant-design/icons';
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text, Row as CRow } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { menu } from '@src/data';
import { contact, footerData } from '@src/data/app/footer';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import { Content, Information, Li, Menu, Wrapper } from './styles';

const Footer = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const appDevice = useAppSelector(selectAppDevice);

  return (
    <Wrapper>
      <Menu>
        <Content className={classNames('u-section')}>
          <Row gutter={[18, 18]}>
            <Col xs={24} md={12} lg={6}>
              <Column width="100%" styles={{ paddingRight: 12 }}>
                <Text size="sm" weight="extraBold" color="main" styles={{ color: '#39C853' }}>
                  HUBTECH.ASIA
                </Text>
                <Space height={12} />
                <Text weight="medium" color="white" lineHeight="26px" styles={{ color: '#f3ffe7' }}>
                  {footerData[locale].description}
                </Text>
                <CRow styles={{ gap: 12, marginTop: 18 }}>
                  {contact.map((item: any) => (
                    <li>
                      <a href={item.link}>{item.icon}</a>
                    </li>
                  ))}
                </CRow>
                <Column styles={{ gap: 8, marginTop: 12, paddingTop: 18, borderTop: '1px solid #FFFFFF' }}>
                  <CRow alignItems="center" styles={{ gap: 8 }}>
                    <MailFilled style={{ fontSize: 16, color: '#f3ffe7' }} />
                    <Text color="secondary" weight="medium" styles={{ color: '#f3ffe7' }}>
                      contact@hubtech.asia
                    </Text>
                  </CRow>

                  <CRow alignItems="center" styles={{ gap: 8 }}>
                    <PhoneFilled style={{ fontSize: 16, color: '#f3ffe7' }} />
                    <Text weight="medium" styles={{ color: '#f3ffe7' }}>
                      034 437 4834
                    </Text>
                  </CRow>
                </Column>
              </Column>
            </Col>
            <Col xs={0} md={12} lg={4}>
              <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-end' : 'flex-start'}>
                <Column width="fit-content">
                  <Text weight="bold" color="main" styles={{ color: '#39C853' }}>
                    {footerData[locale].productData.label}
                  </Text>
                  <Space height={6} />
                  <ul>
                    {menu[locale]
                      .find((item: any) => item.route == '/features')
                      ?.subMenu.map((subMenu: any) => (
                        <Li onClick={() => router.push(subMenu.route, undefined, { locale })}>{subMenu.label}</Li>
                      ))}
                  </ul>
                </Column>
              </Column>
            </Col>
            <Col xs={0} md={12} lg={5}>
              <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-end' : 'flex-start'}>
                <Column width="fit-content">
                  <Text weight="bold" color="main" styles={{ color: '#39C853' }}>
                    {footerData[locale].libraryData.label}
                  </Text>
                  <Space height={6} />
                  <ul>
                    {menu[locale]
                      .find((item: any) => item.route == '/company')
                      ?.subMenu.map((subMenu: any) => (
                        <Li onClick={() => router.push(subMenu.route, undefined, { locale })}>{subMenu.label}</Li>
                      ))}
                  </ul>
                </Column>
              </Column>
            </Col>
            <Col xs={0} md={12} lg={5}>
              <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-end' : 'flex-start'}>
                <Column width="fit-content">
                  <Text weight="bold" color="main" styles={{ color: '#39C853' }}>
                    {footerData[locale].supportData.label}
                  </Text>
                  <Space height={6} />
                  <ul>
                    {footerData[locale].supportData.items.map((item: any) => (
                      <Li onClick={() => router.push(item.route, undefined, { locale })}>{item.label}</Li>
                    ))}
                  </ul>
                </Column>
              </Column>
            </Col>
            <Col xs={0} md={12} lg={4}>
              <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-end' : 'flex-start'}>
                <Column width="fit-content">
                  <Text weight="bold" color="main" styles={{ color: '#39C853' }}>
                    {footerData[locale].activityData.label}
                  </Text>
                  <Space height={6} />
                  <ul>
                    {footerData[locale].activityData.items.map((item: any) => (
                      <Li onClick={() => router.push(item.route, undefined, { locale })}>{item.label}</Li>
                    ))}
                  </ul>
                </Column>
              </Column>
            </Col>
            <Col xs={12} md={0} lg={0}>
              <Column width="100%" styles={{ gap: 18 }}>
                <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-end' : 'flex-start'}>
                  <Column width="fit-content">
                    <Text weight="bold" color="main" styles={{ color: '#39C853' }}>
                      {footerData[locale].productData.label}
                    </Text>
                    <Space height={6} />
                    <ul>
                      {menu[locale]
                        .find((item: any) => item.route == '/features')
                        ?.subMenu.map((subMenu: any) => (
                          <Li onClick={() => router.push(subMenu.route, undefined, { locale })}>{subMenu.label}</Li>
                        ))}
                    </ul>
                  </Column>
                </Column>
                <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-end' : 'flex-start'}>
                  <Column width="fit-content">
                    <Text weight="bold" color="main" styles={{ color: '#39C853' }}>
                      {footerData[locale].supportData.label}
                    </Text>
                    <Space height={6} />
                    <ul>
                      {footerData[locale].supportData.items.map((item: any) => (
                        <Li onClick={() => router.push(item.route, undefined, { locale })}>{item.label}</Li>
                      ))}
                    </ul>
                  </Column>
                </Column>
              </Column>
            </Col>
            <Col xs={12} md={0} lg={0}>
              <Column width="100%" styles={{ gap: 18 }}>
                <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-end' : 'flex-start'}>
                  <Column width="fit-content">
                    <Text weight="bold" color="main" styles={{ color: '#39C853' }}>
                      {footerData[locale].libraryData.label}
                    </Text>
                    <Space height={6} />
                    <ul>
                      {menu[locale]
                        .find((item: any) => item.route == '/company')
                        ?.subMenu.map((subMenu: any) => (
                          <Li onClick={() => router.push(subMenu.route, undefined, { locale })}>{subMenu.label}</Li>
                        ))}
                    </ul>
                  </Column>
                </Column>
                <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-end' : 'flex-start'}>
                  <Column width="fit-content">
                    <Text weight="bold" color="main" styles={{ color: '#39C853' }}>
                      {footerData[locale].activityData.label}
                    </Text>
                    <Space height={6} />
                    <ul>
                      {footerData[locale].activityData.items.map((item: any) => (
                        <Li onClick={() => router.push(item.route, undefined, { locale })}>{item.label}</Li>
                      ))}
                    </ul>
                  </Column>
                </Column>
              </Column>
            </Col>
          </Row>
        </Content>
      </Menu>
      <Information>
        <Content className={classNames('u-content')}>
          <Column alignItems="center" styles={{ gap: 8 }}>
            <Text weight="medium" size="xxs" styles={{ display: 'block', textAlign: 'center', color: '#f3ffe7' }}>
              {footerData[locale].license}
            </Text>
            <Text weight="medium" size="xxs" styles={{ display: 'block', textAlign: 'center', color: '#f3ffe7' }}>
              {footerData[locale].address}
            </Text>
          </Column>
        </Content>
      </Information>
    </Wrapper>
  );
};

export default Footer;

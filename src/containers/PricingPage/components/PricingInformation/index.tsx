import { CaretRightOutlined } from '@ant-design/icons';
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Text, Row as CRow, Space } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppSelector } from '@src/app';
import { CheckOutlineIcon, CloseOutlineIcon, NextOutlineIcon } from '@src/components/Icons';
import NewFeatureTag from '@src/components/Tag/NewFeatureTag';
import { parameterData, pricingPackData } from '@src/containers/PricingPage/data';
import { selectAppDevice } from '@src/slice';
import { theme } from '@src/styled';
import { DEVICES } from '@src/utils';

import { CButton, CCollapse, DividerSection, PopularWrapper, Wrapper } from './styles';

const { Panel } = CCollapse;

type PricingInformationProps = {
  packageType: string;
};

const PricingInformation = ({ packageType }: PricingInformationProps) => {
  const router = useRouter();
  const appDevice = useAppSelector(selectAppDevice);

  const handleRedirect = (data: any) => {
    if (data.route == 'https://hoptacxaso.asia/') {
      window.open('https://hoptacxaso.asia/', appDevice.device == DEVICES.DESKTOP ? '_blank' : '_self');
    } else {
      router.push(data.route);
    }
  };

  return (
    <Wrapper className={classNames('u-content')}>
      {appDevice.device == DEVICES.DESKTOP && <Space height={0} />}
      <DividerSection />
      <div style={{ width: '100%', position: 'relative' }}>
        <div style={{ width: '100%', position: 'sticky', top: '64px', background: '#ffffff', zIndex: 1 }}>
          <Row style={{ padding: '12px 0px' }}>
            <Col xs={0} md={9}>
              <Column width="200px" justifyContent="center" styles={{ height: '100%', gap: 6 }}>
                <Text size="sm" weight="bold" color="dark">
                  Chi tiết các gói
                </Text>
                <Text size="xxs">Vui lòng chọn gói phù hợp với nhu cầu của bạn</Text>
              </Column>
            </Col>
            {pricingPackData.map((item: any) => (
              <Col xs={8} md={5}>
                <Column
                  width="100%"
                  alignItems="center"
                  styles={{ gap: 12, padding: appDevice.device == DEVICES.DESKTOP ? '12px 24px' : '12px' }}
                >
                  <CRow justifyContent="center" styles={{ gap: 6 }}>
                    <Text size="md" weight="extraBold" color="dark">
                      {item.title}
                    </Text>
                  </CRow>
                  {appDevice.device == DEVICES.DESKTOP ? (
                    <CRow justifyContent="center" alignItems="flex-end" styles={{ gap: 6 }}>
                      <Text size="xs" weight="bold" lineHeight="22px">
                        {item[packageType]}
                      </Text>
                      <Text size="xxs" weight="medium">
                        / {item.condition}
                      </Text>
                    </CRow>
                  ) : (
                    <Column width="100%" alignItems="center">
                      <Text size="xs" weight="bold" lineHeight="22px">
                        {item[packageType]}
                      </Text>
                      <Text size="xxs" weight="medium">
                        {item.condition}
                      </Text>
                    </Column>
                  )}

                  <CButton width="100%" color={item.color} onClick={() => handleRedirect(item)}>
                    <CRow justifyContent="center" styles={{ gap: 6 }}>
                      <Text size={appDevice.device == DEVICES.DESKTOP ? 'xs' : 'xxs'}>{item.textButton}</Text>
                      <NextOutlineIcon width="18px" color={theme.colors.primary.dark} />
                    </CRow>
                  </CButton>
                </Column>
              </Col>
            ))}
          </Row>
        </div>

        <CCollapse
          bordered={false}
          defaultActiveKey={[parameterData[0].key]}
          expandIcon={({ isActive }: any) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
        >
          {parameterData.map((item: any) => (
            <Panel
              header={
                <Text weight="medium">
                  {item.name} {item?.isBeta && <NewFeatureTag text="Beta" />}
                </Text>
              }
              key={item.key}
            >
              {item.features.map((feature: any) => (
                <Row style={{ padding: '12px 0px' }}>
                  <Col xs={24} md={9}>
                    <CRow
                      styles={{
                        paddingLeft: appDevice.device == DEVICES.DESKTOP ? '42px' : '18px',
                        marginBottom: appDevice.device == DEVICES.DESKTOP ? '0px' : '18px',
                      }}
                    >
                      <Text weight="medium">
                        {feature.name} {feature?.isBeta && <NewFeatureTag text="Beta" />}
                      </Text>
                    </CRow>
                  </Col>
                  {feature.values.map((value: any) => (
                    <Col xs={8} md={5}>
                      <Column width="100%" alignItems="center">
                        {value == 'Có' ? (
                          <CheckOutlineIcon width="18px" height="18px" color={theme.colors.primary.main} />
                        ) : value == 'Không' ? (
                          <CloseOutlineIcon width="16px" height="16px" color={theme.colors.error.main} />
                        ) : (
                          <Text weight="medium" color="primary">
                            {value}
                          </Text>
                        )}
                      </Column>
                    </Col>
                  ))}
                </Row>
              ))}
            </Panel>
          ))}
        </CCollapse>
        <PopularWrapper>
          <CRow
            width="100%"
            justifyContent="center"
            styles={{ background: theme.colors.primary.main, padding: '4px 12px' }}
          >
            <Text size="xxs" color="white" weight="bold">
              Phổ biến
            </Text>
          </CRow>
        </PopularWrapper>
      </div>
    </Wrapper>
  );
};

export default PricingInformation;

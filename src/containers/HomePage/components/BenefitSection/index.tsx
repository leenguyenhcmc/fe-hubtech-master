/* eslint-disable react/jsx-no-undef */
import { CaretDownFilled, CaretUpFilled } from '@ant-design/icons';
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text, Row as CRow } from 'farmhub-ui-core';
import React from 'react';

import { AutoFilledIcon, DashboardFilledIcon, DisplayFilledIcon } from '@src/components/Icons';
import { Animation } from '@src/hoc';

import BenefitItem from './BenefitItem';
import { Wrapper } from './styles';
import TagItem from './TagItem';

type BenefitSectionProps = {
  data: any;
};

const BenefitSection = ({ data }: BenefitSectionProps) => (
  <Wrapper>
    <div className={classNames('u-section')} style={{ position: 'relative', zIndex: 2 }}>
      <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
        <Column width="100%" alignItems="center" styles={{ maxWidth: '720px', gap: 12 }}>
          <Text weight="extraBold" className={classNames('u-title')} styles={{ textAlign: 'center' }}>
            {data.title}
          </Text>
          <CRow justifyContent="center" style={{ gap: 12, flexWrap: 'wrap' }}>
            {data.statistic.map((item: any) => (
              <TagItem
                type={item.type}
                title={
                  <Text weight="medium" styles={{ color: item.type == 'DECREASE' ? '#DD2D4A' : '#39B54A' }}>
                    {item.type == 'DECREASE' ? (
                      <CaretDownFilled style={{ fontSize: 18 }} />
                    ) : (
                      <CaretUpFilled style={{ fontSize: 18 }} />
                    )}{' '}
                    <Text weight="extraBold" styles={{ color: item.type == 'DECREASE' ? '#DD2D4A' : '#39B54A' }}>
                      {item.value}
                    </Text>{' '}
                    {item.label}
                  </Text>
                }
              />
            ))}
          </CRow>
        </Column>
      </Column>
      <Space height={36} />
      <Row gutter={[18, 18]}>
        <Col xs={24} md={8}>
          <Animation animation="fade-right" delay={0}>
            <BenefitItem
              data={{
                icon: <DashboardFilledIcon />,
                title: data.items[0].label,
                description: (
                  <Text weight="medium" color="secondary" lineHeight="25px">
                    {data.items[0].description}
                  </Text>
                ),
                image: data.items[0].url,
              }}
              layout="VERTICAL"
            />
          </Animation>
        </Col>
        <Col xs={24} md={16}>
          <Row gutter={[18, 18]}>
            <Col span={24}>
              <Animation animation="fade-left" delay={100}>
                <BenefitItem
                  data={{
                    icon: <AutoFilledIcon />,
                    title: data.items[1].label,
                    description: (
                      <Text weight="medium" color="secondary" lineHeight="25px">
                        {data.items[1].description}
                      </Text>
                    ),
                    image: data.items[1].url,
                  }}
                  layout="HORIZONTAL"
                />
              </Animation>
            </Col>
            <Col span={24}>
              <Animation animation="fade-left" delay={100}>
                <BenefitItem
                  data={{
                    icon: <DisplayFilledIcon />,
                    title: data.items[2].label,
                    description: (
                      <Text weight="medium" color="secondary" lineHeight="25px">
                        {data.items[2].description}
                      </Text>
                    ),
                    image: data.items[2].url,
                  }}
                  layout="HORIZONTAL"
                />
              </Animation>
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  </Wrapper>
);

export default BenefitSection;

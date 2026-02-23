import { Row, Col } from 'antd';
import classNames from 'classnames';
import { Column, Text } from 'farmhub-ui-core';
import React from 'react';

import { Animation } from '@src/hoc';

import SectionActions from './SectionActions';
import SectionServices from './SectionServices';
import SectionStatistic from './SectionStatistic';
import { Wrapper, WrapperImage, WrapperImg } from './styles';

export interface BannerDataType {
  title: string;
  description: string;
  image: string;
  video?: string;
  color: string;
  actions?: any;
  background?: string;
  services?: string[];
  statistic?: any[];
  visibleAction?: boolean;
  visibleStatistic?: boolean;
  visibleServices?: boolean;
  position?: 'left' | 'center' | 'right';
  isPadding?: boolean;
  mode?: 'dark' | 'light';
}

const InformationSection = ({
  title,
  description,
  image,
  video,
  color,
  actions,
  background,
  position = 'left',
  services = [],
  statistic = [],
  visibleAction = true,
  visibleStatistic = false,
  visibleServices = false,
  isPadding = true,
  mode = 'light',
}: BannerDataType) => {
  const renderHeader = {
    left: (
      <Row
        gutter={[
          { xs: 24, sm: 36, lg: 64 },
          { xs: 24, sm: 36, lg: 64 },
        ]}
      >
        <Col xs={24} lg={11}>
          <Column styles={{ height: '100%', gap: 24 }} justifyContent="center">
            <Column styles={{ gap: 12 }}>
              <Text color={mode == 'light' ? 'primary' : 'white'} weight="extraBold" size="lg" lineHeight="32px">
                {title}
              </Text>
              <Text
                weight="medium"
                color={mode == 'light' ? 'secondary' : 'white'}
                lineHeight="26px"
                styles={{ fontSize: '15px !important' }}
              >
                {description}
              </Text>
            </Column>

            {visibleServices && <SectionServices data={services} />}
            {visibleStatistic && (
              <SectionStatistic color={mode == 'light' ? color : '#FFFFFF'} data={statistic ?? []} />
            )}
            {visibleAction && <SectionActions color={color} video={video} />}
            {actions}
          </Column>
        </Col>
        <Col xs={24} lg={13}>
          <Animation>
            <WrapperImage background={background ?? 'red'}>
              <img src={image} alt="information" />
            </WrapperImage>
          </Animation>
        </Col>
      </Row>
    ),
    center: (
      <Row gutter={[0, 36]} justify="center">
        <Col xs={24} lg={14}>
          <Column styles={{ gap: 6 }} alignItems="center">
            <Text
              weight="extraBold"
              color={mode == 'light' ? 'dark' : 'white'}
              className="u-title"
              style={{ textAlign: 'center' }}
            >
              {title}
            </Text>
            <Text
              className="u-description"
              lineHeight="28px"
              color={mode == 'light' ? 'secondary' : 'white'}
              style={{ display: 'block', textAlign: 'center', fontSize: '15px !important' }}
            >
              {description}
            </Text>
          </Column>
        </Col>
        <Col span={24}>
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <WrapperImg>
                <img src={image} alt="information" />
              </WrapperImg>
            </Col>
          </Row>
        </Col>
        {visibleAction && (
          <Col span={24}>
            <Column styles={{ gap: 6 }} alignItems="center">
              <SectionActions type="vertical" color={color} video={video} />
            </Column>
          </Col>
        )}
      </Row>
    ),
    right: (
      <Row
        className="antd-row-reverse"
        gutter={[
          { xs: 24, sm: 36, lg: 64 },
          { xs: 24, sm: 36, lg: 64 },
        ]}
      >
        <Col xs={24} lg={13}>
          <Animation>
            <WrapperImage background={background ?? 'red'}>
              <img src={image} alt="information" />
            </WrapperImage>
          </Animation>
        </Col>
        <Col xs={24} lg={11}>
          <Column styles={{ height: '100%', gap: 18 }} justifyContent="center">
            <Column styles={{ gap: 12 }}>
              <Text weight="extraBold" color={mode == 'light' ? 'primary' : 'white'} size="lg" lineHeight="32px">
                {title}
              </Text>
              <Text
                weight="medium"
                color={mode == 'light' ? 'secondary' : 'white'}
                lineHeight="26px"
                styles={{ fontSize: '15px !important' }}
              >
                {description}
              </Text>
            </Column>
            {visibleServices && <SectionServices data={services} />}
            {visibleStatistic && <SectionStatistic color={color} />}
            {visibleAction && <SectionActions color={color} video={video} />}
            {actions}
          </Column>
        </Col>
      </Row>
    ),
  };

  return (
    <Wrapper isPadding={isPadding} position={position} id="information-section" className={classNames('u-section')}>
      {renderHeader[position]}
    </Wrapper>
  );
};

export default InformationSection;

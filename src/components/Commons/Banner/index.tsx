import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Text, Row as CRow } from 'farmhub-ui-core';
import React from 'react';

import { AwardFilledIcon } from '@src/components/Icons/package/AwardFilledIcon';
import { ChatFilledIcon } from '@src/components/Icons/package/ChatFilledIcon';
import { CollaboratorFilledIcon } from '@src/components/Icons/package/CollaboratorFilledIcon';
import { CoopFilledIcon } from '@src/components/Icons/package/CoopFilledIcon';
import { QRCodeFilledIcon } from '@src/components/Icons/package/QRCodeFilledIcon';
import { SettingFilledIcon } from '@src/components/Icons/package/SettingFilledIcon';
import { VegetableFilledIcon } from '@src/components/Icons/package/VegetableFilledIcon';
import { WardFilledIcon } from '@src/components/Icons/package/WardFilledIcon';
import { WebsiteFilledIcon } from '@src/components/Icons/package/WebsiteFilledIcon';
import { Animation } from '@src/hoc';
import { theme } from '@src/styled';

import AnimationConnectBanner from './AnimationConnectBanner';
import { IconWrapper, Title, Wrapper, WrapperImg } from './styles';

export interface BannerDataType {
  title: string;
  icon?: any;
  feature?: string;
  description: string;
  image?: string | React.ReactNode;
  video?: string;
  color?: string;
  background?: string;
  actions?: React.ReactNode;
  statistic?: React.ReactNode;
  services?: React.ReactNode;
}

const Banner = ({
  icon,
  color,
  feature,
  title,
  description,
  background,
  image,
  actions,
  statistic,
  services,
}: BannerDataType) => {
  const renderIcon = (val: string) => {
    switch (val) {
      case 'QRCodeFilledIcon':
        return <QRCodeFilledIcon />;
      case 'VegetableFilledIcon':
        return <VegetableFilledIcon />;
      case 'WebsiteFilledIcon':
        return <WebsiteFilledIcon />;
      case 'SettingFilledIcon':
        return <SettingFilledIcon />;
      case 'CollaboratorFilledIcon':
        return <CollaboratorFilledIcon />;
      case 'CoopFilledIcon':
        return <CoopFilledIcon />;
      case 'ChatFilledIcon':
        return <ChatFilledIcon />;
      case 'AwardFilledIcon':
        return <AwardFilledIcon />;
      case 'WardFilledIcon':
        return <WardFilledIcon />;

      default:
        return <QRCodeFilledIcon />;
    }
  };

  return (
    <Wrapper background={background ?? '#FFFFFF'}>
      <div className={classNames('u-section')}>
        <Row gutter={[36, 36]}>
          <Col xs={24} lg={11}>
            <Column styles={{ height: '100%', gap: 18 }} justifyContent="center">
              {icon && (
                <IconWrapper color={color ?? theme.colors.primary.main}>
                  <CRow alignItems="center" styles={{ gap: 8 }}>
                    {renderIcon(icon)}
                    <Text color="white" weight="bold">
                      {feature}
                    </Text>
                  </CRow>
                </IconWrapper>
              )}

              <Column styles={{ gap: 6 }}>
                <Title className="u-title">{title}</Title>
                <Text weight="medium" color="primary" lineHeight="26px" styles={{ fontSize: '15px !important' }}>
                  {description}
                </Text>
              </Column>

              {statistic}
              {services}
              {actions}
            </Column>
          </Col>
          <Col xs={24} lg={13}>
            <Column styles={{ height: '100%' }} justifyContent="center">
              {image ? (
                typeof image == 'string' ? (
                  <Animation animation="fade-left">
                    <WrapperImg>
                      <img src={image} alt="banner" />
                    </WrapperImg>
                  </Animation>
                ) : (
                  image
                )
              ) : (
                <AnimationConnectBanner />
              )}
            </Column>
          </Col>
        </Row>
      </div>
    </Wrapper>
  );
};

export default Banner;

/* eslint-disable react/jsx-no-undef */
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Row as CRow } from 'farmhub-ui-core';
import React from 'react';

import { useAppSelector } from '@src/app';
import { Animation } from '@src/hoc';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import FlowItem from './FlowItem';
import { Wrapper } from './styles';

type FlowSectionProps = {
  data: any;
  color: string;
};

const FlowSection = ({ color, data }: FlowSectionProps) => {
  const appDevice = useAppSelector(selectAppDevice);

  const renderArrow = (index: number) => {
    switch (index % 5) {
      case 0:
        return 'left';
      case 1:
        return 'down';
      case 2:
        return 'down';
      case 3:
        return 'right';

      default:
        return 'left';
    }
  };

  const renderAnimation = (index: number) => {
    switch (index % 5) {
      case 0:
        return 'fade-right';
      case 1:
        return 'fade-down';
      case 2:
        return 'fade-down';
      case 3:
        return 'fade-left';

      default:
        return 'fade-right';
    }
  };

  const renderTimeDelay = (index: number) => {
    switch (index % 5) {
      case 0:
        return index * 200;
      case 1:
        return index * 200;
      case 2:
        return (index + 1) * 200;
      case 3:
        return (index - 1) * 200;

      default:
        return index * 200;
    }
  };

  return (
    <Wrapper>
      <div className={classNames('u-section')} style={{ position: 'relative', zIndex: 2 }}>
        <Row
          gutter={[
            { xs: 18, sm: 18 },
            { xs: 36, sm: 18 },
          ]}
          justify={appDevice.device == DEVICES.DESKTOP ? 'center' : 'start'}
        >
          {data.map((item: any, index: any) => (
            <Col xs={12} lg={4}>
              <CRow justifyContent="center" alignItems="center">
                <Animation
                  animation={appDevice.device == DEVICES.DESKTOP ? 'fade-right' : renderAnimation(index)}
                  delay={appDevice.device == DEVICES.DESKTOP ? 200 * index : renderTimeDelay(index)}
                >
                  <FlowItem
                    arrow={appDevice.device == DEVICES.DESKTOP ? 'left' : renderArrow(index)}
                    data={item}
                    color={color}
                    isLastChild={index == data.length - 1}
                  />
                </Animation>
              </CRow>
            </Col>
          ))}
        </Row>
      </div>
    </Wrapper>
  );
};

export default FlowSection;

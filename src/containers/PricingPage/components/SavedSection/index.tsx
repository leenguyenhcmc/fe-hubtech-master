/* eslint-disable react/jsx-no-undef */

import { Row, Col } from 'antd';
import { SliderMarks } from 'antd/lib/slider';
import classNames from 'classnames';
import { Column, Text, Row as CRow, Button } from 'farmhub-ui-core';
import React from 'react';

import { useAppSelector } from '@src/app';
import { NextOutlineIcon } from '@src/components/Icons';
import { packageData } from '@src/containers/HomePage/data/packageData';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import { CSlider, FormWrapper, ResultWrapper, Wrapper } from './styles';
import ToolItem from './ToolItem';

const marks: SliderMarks = {
  0: '0',
  26: '26',
  37: '37',
  100: '100',
};

const SavedSection = () => {
  const appDevice = useAppSelector(selectAppDevice);

  return (
    <Wrapper>
      <div className={classNames('u-section')} style={{ position: 'relative', zIndex: 2 }}>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={12}>
            <Column width="100%" styles={{ gap: 36 }}>
              <Column width="100%" alignItems={appDevice.device == DEVICES.DESKTOP ? 'flex-start' : 'center'}>
                <Text weight="extraBold" className={classNames('u-title')}>
                  Cắt giảm chi phí với HUB
                </Text>
                <Text styles={{ textAlign: 'center' }}>
                  HUB giúp bạn tối ưu chi phí vận hành và quản trị hiệu quả từ hạt giống đến bàn ăn
                </Text>
              </Column>

              <FormWrapper>
                <Column width="100%" styles={{ gap: 24 }}>
                  <Column width="100%" styles={{ gap: 42 }}>
                    <Text size="sm">Số lượng nhân viên?</Text>
                    <CSlider marks={marks} defaultValue={30} tooltipVisible style={{ width: 'calc(100% - 18px)' }} />
                  </Column>
                  <Column width="100%" styles={{ gap: 18 }}>
                    <Text size="sm">Tính năng sử dụng?</Text>
                    <CRow styles={{ flexWrap: 'wrap', gap: 12 }}>
                      {packageData.items.map((item: any) => (
                        <ToolItem data={item} />
                      ))}
                    </CRow>
                  </Column>
                </Column>
              </FormWrapper>
            </Column>
          </Col>
          <Col xs={24} lg={12}>
            <ResultWrapper>
              <Column width="100%" justifyContent="space-between" styles={{ height: '100%', gap: 24 }}>
                <Column width="100%" styles={{ gap: 24 }}>
                  <Column width="100%" styles={{ gap: 6 }}>
                    <Text size="lg" weight="extraBold" color="main">
                      3 tính năng
                    </Text>
                    <Text>
                      It is estimated thatLark Enterprisecan replace and complement at least 4 of your existing business
                      tools.
                    </Text>
                  </Column>
                  <Column width="100%" styles={{ gap: 6 }}>
                    <Text size="lg" weight="extraBold" color="main">
                      Tiết kiệm 1.000.000đ / năm
                    </Text>
                    <Text>
                      It is estimated thatLark Enterprisecan replace and complement at least 4 of your existing business
                      tools.
                    </Text>
                  </Column>
                </Column>
                <Button width="100%" className="main-btn">
                  <CRow justifyContent="center" styles={{ gap: 6 }}>
                    <Text weight="bold" color="white">
                      Đăng ký ngay
                    </Text>
                    <NextOutlineIcon width="18px" color="#FFFFFF" />
                  </CRow>
                </Button>
              </Column>
            </ResultWrapper>
          </Col>
        </Row>
      </div>
    </Wrapper>
  );
};

export default SavedSection;

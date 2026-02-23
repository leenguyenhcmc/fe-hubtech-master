/* eslint-disable react/jsx-no-undef */
import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text, Row as CRow, Button } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { NextOutlineIcon } from '@src/components/Icons';
import { buttonData } from '@src/data';
import { theme } from '@src/styled';

import AddOnItem from './AddOnItem';
import { Wrapper } from './styles';

type AddOnSectionProps = {
  data: any;
};

const AddOnSection = ({ data }: AddOnSectionProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  const handleRedirectContact = () => {
    router.push('/tu-van');
  };

  return (
    <Wrapper>
      <div className={classNames('u-section')} style={{ position: 'relative', zIndex: 2 }}>
        <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
          <Text
            color="white"
            weight="bold"
            styles={{ padding: '6px 18px', background: theme.colors.primary.main, borderRadius: '999px' }}
          >
            TIỆN ÍCH BỔ SUNG
          </Text>
          <Text weight="extraBold" className={classNames('u-title')} styles={{ textAlign: 'center' }}>
            Tiện lợi và linh hoạt hơn với tính năng cộng thêm
          </Text>
          <Text styles={{ textAlign: 'center' }}>
            HUB giúp bạn tối ưu chi phí vận hành và quản trị hiệu quả từ hạt giống đến bàn ăn
          </Text>
        </Column>
        <Space height={36} />
        <Row gutter={[18, 18]}>
          {data.map((item: any) => (
            <Col xs={24} md={12} lg={8}>
              <AddOnItem data={item} />
            </Col>
          ))}
        </Row>
        <Space height={24} />
        <CRow justifyContent="center">
          <Button width="160px" height="42px" onClick={handleRedirectContact}>
            <CRow justifyContent="center" styles={{ gap: 6 }}>
              <Text weight="bold" color="white">
                {buttonData[locale].buy}
              </Text>
              <NextOutlineIcon width="18px" color="#FFFFFF" />
            </CRow>
          </Button>
        </CRow>
      </div>
    </Wrapper>
  );
};

export default AddOnSection;

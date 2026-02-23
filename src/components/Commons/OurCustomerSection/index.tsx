import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Space, Text } from 'farmhub-ui-core';
import React from 'react';

import Carousel from '@src/components/Carousel';

import CustomerFeedback from './CustomerFeedback';
import { CustomerFeedbackInterface } from './CustomerFeedback/interfaces';
import { Wrapper } from './styles';

type OurCustomerSectionProps = {
  data: CustomerFeedbackInterface[];
};

const OurCustomerSection = ({ data }: OurCustomerSectionProps) => (
  <Wrapper className={classNames('u-content')}>
    <Text color="main" weight="bold">
      KHÁCH HÀNG CỦA CHÚNG TÔI
    </Text>
    <Text
      size="lg"
      weight="extraBold"
      color="primary"
      styles={{ display: 'block', textAlign: 'center' }}
      className="u-title"
    >
      Vì sao nên chọn HUBTECH
    </Text>
    <Space height={36} />
    <Carousel slidesPerRowDesktop={3} slidesPerRowMobile={1} slidesPerRowTablet={2}>
      {data.map((item: CustomerFeedbackInterface) => (
        <CustomerFeedback data={item} />
      ))}
    </Carousel>
  </Wrapper>
);

export default OurCustomerSection;

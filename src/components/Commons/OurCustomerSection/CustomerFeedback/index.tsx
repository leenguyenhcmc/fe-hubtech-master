import { Column, Text, Row } from 'farmhub-ui-core';
import React from 'react';

import { CustomerFeedbackInterface } from './interfaces';
import { Avatar, Branch, Wrapper } from './styles';

type CustomerFeedbackProps = {
  data: CustomerFeedbackInterface;
};

const CustomerFeedback = ({ data }: CustomerFeedbackProps) => (
  <Wrapper>
    <Column styles={{ height: '100%', gap: 24 }} justifyContent="space-between">
      <Column styles={{ gap: 12 }}>
        <Column alignItems="center" styles={{ gap: 12 }}>
          <Branch>
            <img src={data.branch} alt="branch" />
          </Branch>
          <Text size="md" color="primary" styles={{ fontWeight: '700 !important' }}>
            {data.name}
          </Text>
        </Column>

        <Text lineHeight="26px" styles={{ textAlign: 'center' }} color="secondary">
          {data.content}
        </Text>
      </Column>

      <Row styles={{ gap: 12 }}>
        <Avatar src={data.avatar} alt="branch" />
        <Column styles={{ gap: 2 }}>
          <Text color="primary" styles={{ fontWeight: '700 !important' }}>
            {data.author}
          </Text>
          <Text size="xxs">{data.position}</Text>
        </Column>
      </Row>
    </Column>
  </Wrapper>
);

export default CustomerFeedback;

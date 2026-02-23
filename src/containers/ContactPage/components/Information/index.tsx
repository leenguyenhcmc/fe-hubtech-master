import { FacebookOutlined, YoutubeOutlined } from '@ant-design/icons';
import { Row as AntdRow, Col } from 'antd';
import { Text, Column, Space, Row, MailOutlined, PhoneOutlined } from 'farmhub-ui-core';
import React from 'react';

import { theme } from '@src/styled';

import { Wrapper } from './styles';

type InformationProps = {
  data: any;
};

function Information({ data }: InformationProps): JSX.Element {
  return (
    <Wrapper>
      <Column>
        <Text weight="extraBold" size="sm">
          {data.label}
        </Text>
        <Space height={4} />
        <Text weight="medium" color="secondary">
          {data.description}
        </Text>

        <Column
          styles={{ gap: 12, borderTop: `1px dashed ${theme.colors.primary.main}`, marginTop: 18, paddingTop: 18 }}
          alignItems="flex-start"
        >
          <Row width="fit-content" styles={{ paddingTop: 6 }}>
            <Text weight="medium">
              {data.address.label}:{' '}
              <Text weight="medium" color="main" lineHeight="26px">
                {data.address.value}
              </Text>
            </Text>
          </Row>
        </Column>

        <Space height={12} />
        <AntdRow gutter={[12, 12]}>
          <Col xs={24} lg={12}>
            <Row>
              <MailOutlined style={{ fontSize: 16 }} />
              <Space width={12} />
              <Text color="secondary" weight="medium">
                contact@hubtech.asia
              </Text>
            </Row>
          </Col>
          <Col xs={24} lg={12}>
            <Row>
              <PhoneOutlined style={{ fontSize: 16 }} />
              <Space width={12} />
              <Text color="secondary" weight="medium">
                034 437 4834
              </Text>
            </Row>
          </Col>
          <Col xs={24} lg={12}>
            <Row>
              <FacebookOutlined style={{ fontSize: 16 }} />
              <Space width={12} />
              <Text color="secondary" weight="medium">
                <a href="https://www.facebook.com/hubtech.asia" style={{ color: theme.colors.primary.main }}>
                  HUBTECH Fanpage
                </a>
              </Text>
            </Row>
          </Col>
          <Col xs={24} lg={12}>
            <Row>
              <YoutubeOutlined style={{ fontSize: 16 }} />
              <Space width={12} />
              <Text color="secondary" weight="medium">
                <a
                  href="https://www.youtube.com/channel/UCTm-36YLzjmMLxoJsajZUiw"
                  style={{ color: theme.colors.primary.main }}
                >
                  HUBTECH Media
                </a>
              </Text>
            </Row>
          </Col>
        </AntdRow>
      </Column>
    </Wrapper>
  );
}

export default Information;

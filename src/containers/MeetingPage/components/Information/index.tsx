import { FacebookOutlined, YoutubeOutlined } from '@ant-design/icons';
import { Row as AntdRow, Col } from 'antd';
import { Text, Column, Space, Row, MailOutlined, PhoneOutlined } from 'farmhub-ui-core';
import React from 'react';

import { theme } from '@src/styled';

import { Wrapper } from './styles';

function Information(): JSX.Element {
  return (
    <Wrapper>
      <Column>
        <Text weight="extraBold" size="sm">
          Thông tin liên hệ
        </Text>
        <Space height={4} />
        <Text color="secondary">
          Bạn đang gặp khó khăn cần được hỗ trợ hay cần đóng góp ý kiến cho bộ phận khách hàng? Hãy liên hệ với chúng
          tôi qua bộ phận chăm sóc khách hàng. Chúng tôi sẽ giải quyết vấn đề của bạn nhanh nhất có thể !
        </Text>
        <Row
          styles={{ gap: 12, borderTop: `1px dashed ${theme.colors.primary.main}`, marginTop: 18, paddingTop: 18 }}
          alignItems="flex-start"
        >
          <Row width="fit-content" styles={{ paddingTop: 6 }}>
            {/* <LocationFilledIcon color={theme.colors.primary.main} /> */}
          </Row>

          <Text color="main" lineHeight="26px">
            34 Hồng Hà, Phường 2, Quận Tân Bình, Thành phố Hồ Chí Minh.
          </Text>
        </Row>

        <Space height={12} />
        <AntdRow gutter={[12, 12]}>
          <Col span={12}>
            <Row>
              <MailOutlined style={{ fontSize: 16 }} />
              <Space width={12} />
              <Text color="secondary">hoptacxaso@gmail.com</Text>
            </Row>
          </Col>
          <Col span={12}>
            <Row>
              <PhoneOutlined style={{ fontSize: 16 }} />
              <Space width={12} />
              <Text color="secondary">0353 825 987</Text>
            </Row>
          </Col>
          <Col span={12}>
            <Row>
              <FacebookOutlined style={{ fontSize: 16 }} />
              <Space width={12} />
              <Text color="secondary">
                <a href="https://www.facebook.com/hubtechmedia" style={{ color: theme.colors.primary.main }}>
                  HUBTECH Fanpage
                </a>
              </Text>
            </Row>
          </Col>
          <Col span={12}>
            <Row>
              <YoutubeOutlined style={{ fontSize: 16 }} />
              <Space width={12} />
              <Text color="secondary">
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
        <Row
          styles={{ gap: 12, borderTop: `1px dashed ${theme.colors.primary.main}`, marginTop: 18, paddingTop: 18 }}
          alignItems="flex-start"
        >
          <Column width="50%">
            <Text>Hotline hỗ trợ CSKH</Text>
            <Text>0353 825 987</Text>
          </Column>
          <Column width="50%">
            <Text>Email hỗ trợ</Text>
            <Text>hoptacxaso@gmail.com</Text>
          </Column>
        </Row>
      </Column>
    </Wrapper>
  );
}
export default Information;

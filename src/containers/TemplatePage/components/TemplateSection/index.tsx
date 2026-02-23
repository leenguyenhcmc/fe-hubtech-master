import { Button } from 'antd';
import { Column, Row, Text } from 'farmhub-ui-core';
import React from 'react';

import { Wrapper } from './styles';

const TemplateSection = () => (
  <Wrapper className="u-content">
    <Column>
      <Row justifyContent="space-between">
        <Column width="50%">
          <Text size="lg" weight="extraBold">
            Giải pháp mô hình kinh doanh
          </Text>
          <Text lineHeight="28px" color="secondary" styles={{ fontSize: '15px !important' }}>
            Cung cấp các giải pháp công nghệ, giúp kết nối nhà cung cấp, nhà phân phối và người tiêu dùng.
          </Text>
        </Column>
        <Button loading={false} type="primary" htmlType="submit" style={{ height: 50 }}>
          Dùng thử
        </Button>
      </Row>
    </Column>
  </Wrapper>
);

export default TemplateSection;

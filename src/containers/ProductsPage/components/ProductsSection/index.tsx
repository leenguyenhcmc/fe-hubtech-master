import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { menu } from '@src/data';

import ProductItem from '../ProductItem';
import { Wrapper } from './styles';

const ProductsSection = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  const features = menu[locale].find((item: any) => item.route == '/features');

  return (
    <Wrapper className={classNames('u-content')}>
      <Space height={64} />
      <Row justify="center">
        <Col xs={24} lg={16}>
          <Column styles={{ gap: 12 }} alignItems="center">
            <Text
              className="u-heading"
              size="lg"
              weight="extraBold"
              color="primary"
              styles={{ display: 'block', textAlign: 'center' }}
            >
              Sản phẩm của HUB Technology
            </Text>
            <Text lineHeight="26px" color="secondary" style={{ display: 'block', textAlign: 'center' }}>
              Cung cấp các gói giải pháp dành cho các đối tượng: Nông dân, cửa hàng, chuỗi cửa hàng, cộng tác viên,
              doanh nghiệp thực phẩm, trung tâm vì cộng đồng, công ty khởi nghiệp.
            </Text>
          </Column>
        </Col>
      </Row>

      <Space height={64} />

      {(features?.menuGroup ?? []).map((menuGroup: any) => (
        <Column width="100%">
          <Space height={36} />
          <div style={{ width: '100%' }}>
            <Text size="md" weight="extraBold">
              {menuGroup.label}
            </Text>
            <Space height={18} />
            <Row gutter={[24, 24]}>
              {menuGroup.subMenu.map((item: any) => (
                <Col xs={24} md={12}>
                  <ProductItem
                    icon={item.icon}
                    title={item.label}
                    description={item.description}
                    color={item.color}
                    hoverBackground={item.background}
                  />
                </Col>
              ))}
            </Row>
          </div>
        </Column>
      ))}
    </Wrapper>
  );
};

export default ProductsSection;

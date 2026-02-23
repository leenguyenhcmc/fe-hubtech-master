import { Col, Row } from 'antd';
import { Space, Column, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { PolicyInterface, policyPage } from '../../../../data/policy/policyData';
import GridPolicy from '../GridPolicy';
import ListPolicy from '../ListPolicy';
import { Wrapper } from './styles';

export enum TypeCard {
  LIST,
  GRID,
}

interface Props {
  data: PolicyInterface[];
  type?: TypeCard;
}

function ContentSection({ data, type = TypeCard.GRID }: Props): JSX.Element {
  const router = useRouter();
  const { locale = 'vi' } = router;

  const renderItems = () => {
    if (type == TypeCard.GRID) {
      return (
        <div style={{ width: '100%' }}>
          <Row gutter={[24, 24]} style={{ margin: '0px' }}>
            {data.map(item => (
              <Col xs={24} sm={12} md={12} lg={8}>
                <GridPolicy key={item?.id} data={item} />
              </Col>
            ))}
          </Row>
        </div>
      );
    }

    if (type == TypeCard.LIST) {
      return (
        <div style={{ width: '100%' }}>
          <Row gutter={[48, 48]}>
            {data.map(item => (
              <Col xs={24} sm={12}>
                <ListPolicy key={item?.id} data={item} />
              </Col>
            ))}
          </Row>
        </div>
      );
    }

    return (
      <div style={{ width: '100%' }}>
        <Row gutter={[24, 24]}>
          {data.map(item => (
            <Col xs={24} sm={12} md={12} lg={8}>
              <GridPolicy key={item?.id} data={item} />
            </Col>
          ))}
        </Row>
      </div>
    );
  };

  return (
    <Wrapper className="u-content">
      <Column alignItems="center">
        <Text color="main" weight="bold">
          {policyPage[locale].contentSection.label}
        </Text>
        <Text
          size="lg"
          weight="extraBold"
          color="primary"
          styles={{ display: 'block', textAlign: 'center' }}
          className="u-title"
        >
          {policyPage[locale].contentSection.title}
        </Text>
        <Column>
          <Space height={36} />
          {renderItems()}
        </Column>
      </Column>
    </Wrapper>
  );
}
export default ContentSection;

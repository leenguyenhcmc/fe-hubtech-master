import { Col, Row } from 'antd';
import { Column } from 'farmhub-ui-core';
import * as React from 'react';

import GridPolicy from '../GridGuideItem';
import ListPolicy from '../ListGuideItem';

export enum TypeCard {
  LIST,
  GRID,
}

interface Props {
  data: any[];
  type?: TypeCard;
}

function ContentSection({ data, type = TypeCard.GRID }: Props): JSX.Element {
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

  return <Column alignItems="center">{renderItems()}</Column>;
}
export default ContentSection;

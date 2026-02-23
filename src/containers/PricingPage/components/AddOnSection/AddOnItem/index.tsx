import { Divider } from 'antd';
import { Column, Row, Tag, Text } from 'farmhub-ui-core';
import React from 'react';

import { IconWrapper, Wrapper } from './styles';

interface AddOnItemProps {
  data: any;
}

const AddOnItem = ({ data }: AddOnItemProps) => (
  <Wrapper>
    <Row style={{ position: 'relative', zIndex: 2, gap: 12 }} alignItems="flex-start">
      <IconWrapper className="icon-wrapper">{data?.icon}</IconWrapper>

      <Column width="100%" styles={{ gap: 2 }}>
        <Column width="100%" styles={{ height: 52, gap: 2 }}>
          <Row justifyContent="space-between">
            <Text weight="bold" color="primary">
              {data?.name}
            </Text>
          </Row>

          <Row>
            {data.prices.map((price: any, index: number) => (
              <>
                <Text
                  weight="bold"
                  color={price.price != 'Liên hệ' ? 'price' : 'main'}
                  styles={{ fontSize: '13px !important' }}
                >
                  {price.price}{' '}
                  {price.price != 'Liên hệ' && (
                    <Text color="secondary" styles={{ fontSize: '13px !important' }}>
                      / {price.time}
                    </Text>
                  )}
                </Text>
                {index != data.prices.length - 1 && <Divider type="vertical" style={{ margin: '0px 6px' }} />}
              </>
            ))}
          </Row>
        </Column>
      </Column>
    </Row>
  </Wrapper>
);

export default AddOnItem;

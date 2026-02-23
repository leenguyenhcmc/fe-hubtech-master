import { Col, Row } from 'antd';
import classNames from 'classnames';
import { Column, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import { useAppSelector } from '@src/app';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import PricingItem from '../PricingItem';
import { PricingInterface } from '../PricingItem/interfaces';
import { CRadio, Wrapper } from './styles';

const optionsWithDisabled = [
  { label: 'Mỗi tháng', value: 'priceMonth' },
  { label: 'Mỗi năm', value: 'priceYear' },
];

type PricingSectionProps = {
  packageType: string;
  pricingData: PricingInterface[];
  setPackageType: (val: string) => void;
};

const PricingSection = ({ packageType, pricingData, setPackageType }: PricingSectionProps) => {
  const appDevice = useAppSelector(selectAppDevice);

  return (
    <Wrapper className={classNames('u-content')}>
      <Space height={appDevice.device == DEVICES.DESKTOP ? 64 : 36} />
      <Row justify="center">
        <Col xs={24} lg={16}>
          <Column styles={{ gap: 12 }} alignItems="center">
            <Text
              className="u-title"
              size="lg"
              weight="extraBold"
              color="primary"
              styles={{ display: 'block', textAlign: 'center' }}
            >
              Bảng giá dịch vụ HUB Technology
            </Text>
            <Text color="secondary" style={{ display: 'block', textAlign: 'center' }}>
              Cung cấp các gói giải pháp dành cho các đối tượng: Nông dân và nông trại, Hợp Tác Xã và doanh nghiệp chuỗi
              cung ứng, cửa hàng và chuỗi cửa hàng.
            </Text>
            <CRadio
              options={optionsWithDisabled}
              value={packageType}
              optionType="button"
              buttonStyle="solid"
              onChange={(e: any) => setPackageType(e.target.value)}
            />
          </Column>
        </Col>
      </Row>

      <Space height={appDevice.device == DEVICES.DESKTOP ? 84 : 36} />
      <Column width="100%" alignItems="center" styles={{ gap: 24 }}>
        <div style={{ width: '100%' }}>
          <Row justify="center" gutter={[18, 18]}>
            {pricingData.map((item: PricingInterface) => (
              <Col xs={24} sm={12} md={8}>
                <PricingItem data={item} packageType={packageType} />
              </Col>
            ))}
          </Row>
        </div>
      </Column>
    </Wrapper>
  );
};

export default PricingSection;

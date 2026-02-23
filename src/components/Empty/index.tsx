import { Empty as AntEmpty } from 'antd';
import { Row, Space, Column, Text } from 'farmhub-ui-core';
import * as React from 'react';
import styled from 'styled-components';

import { useAppSelector } from '@src/app';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import { Image } from './styles';

export const dataEmpty = {
  DEFAULT: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/logo_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  ACCOUNT: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/account_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  ADDRESS: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/address_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  VOUCHER: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/voucher_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  CATEGORY: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/category_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  PRODUCT: (
    <Image
      width="140px"
      height="140px"
      src="https://public-asset-cdn.hubtech.asia/master/no-data/product_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  OBJECT: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/object_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  PROCESS: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/process_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  CERTIFICATION: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/certification_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  ORDER: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/order_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  COMMENT: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/comment_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  IMAGE: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/image_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  AREA: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/area_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  SHOP: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/shop_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  CART: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/shopping_cart_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  COBUY: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/co_buy_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
  NOTIFICATION: (
    <Image
      src="https://public-asset-cdn.hubtech.asia/master/no-data/notification_no_data_256_256_01.png"
      alt="image"
      loading="lazy"
    />
  ),
};

const Empty = ({
  title,
  description = 'Không tìm thấy dữ liệu',
  img = dataEmpty.DEFAULT,
  minHeight,
}: EmptyProps): JSX.Element => {
  const appDevice = useAppSelector(selectAppDevice);

  const renderElements = {
    [DEVICES.DESKTOP]: (
      <>
        {title ? (
          <Row styles={{ flexDirection: 'column', minHeight: minHeight || 280 }}>
            {!minHeight && <Space height={100} />}
            <CEmpty
              width="120px"
              height="120px"
              padding="10px"
              image={img}
              description={
                <Column alignItems="center">
                  <Text weight="regular" styles={{ fontSize: 16 }}>
                    {title}
                  </Text>
                  <Text styles={{ fontSize: 14 }} weight="normal">
                    {description}
                  </Text>
                </Column>
              }
            />
          </Row>
        ) : (
          <Row styles={{ flexDirection: 'column', minHeight: minHeight || 280 }}>
            {!minHeight && <Space height={100} />}
            <CEmpty width="90px" height="90px" fontSize="14px" padding="10px" image={img} description={description} />
          </Row>
        )}
      </>
    ),
    [DEVICES.MOBILE]: (
      <>
        {title ? (
          <Row styles={{ flexDirection: 'column', minHeight: minHeight || 280 }}>
            {!minHeight && <Space height={40} />}
            <CEmpty
              width="100px"
              height="100px"
              padding="10px"
              image={img}
              description={
                <Column alignItems="center">
                  <Text weight="regular" styles={{ fontSize: 15 }}>
                    {title}
                  </Text>
                  <Text styles={{ fontSize: 13 }} weight="normal">
                    {description}
                  </Text>
                </Column>
              }
            />
          </Row>
        ) : (
          <Row styles={{ flexDirection: 'column', minHeight: minHeight || 280 }}>
            {!minHeight && <Space height={40} />}
            <CEmpty width="70px" height="70px" fontSize="13px" padding="10px" image={img} description={description} />
          </Row>
        )}
      </>
    ),
    [DEVICES.TABLET]: (
      <>
        {title ? (
          <Row styles={{ flexDirection: 'column', minHeight: minHeight || 280 }}>
            {!minHeight && <Space height={40} />}
            <CEmpty
              width="100px"
              height="100px"
              padding="10px"
              image={img}
              description={
                <Column alignItems="center">
                  <Text weight="regular" styles={{ fontSize: 15 }}>
                    {title}
                  </Text>
                  <Text styles={{ fontSize: 13 }} weight="normal">
                    {description}
                  </Text>
                </Column>
              }
            />
          </Row>
        ) : (
          <Row styles={{ flexDirection: 'column', minHeight: minHeight || 280 }}>
            {!minHeight && <Space height={40} />}
            <CEmpty width="70px" height="70px" fontSize="13px" padding="10px" image={img} description={description} />
          </Row>
        )}
      </>
    ),
  };

  return renderElements[appDevice.device];
};

export const CEmpty = styled(AntEmpty)<{
  width?: string;
  height?: string;
  padding?: string;
  fontSize?: string;
  fontWeight?: string;
}>`
  .ant-empty-image {
    height: ${p => p.height || '100px'} !important;
    > img {
      width: ${p => p.width || '72px'} !important;
      height: ${p => p.height || '100px'} !important;
      object-fit: contain;
    }
  }

  .ant-empty-description {
    color: ${p => p.theme.colors.text.primary} !important;
    padding-top: ${p => p.padding || '0'};
    font-size: ${p => p.fontSize || '14px'};
    font-weight: ${p => p.fontWeight || '400'};
  }
`;

export const EmptyCertificates = ({
  minHeight = 200,
  description = 'Chưa cập nhật danh sách chứng nhận',
  img = dataEmpty.CERTIFICATION,
}: EmptyProps): JSX.Element => (
  <Row justifyContent="center" styles={{ 'min-height': minHeight }}>
    <AntEmpty style={{ color: '#8C8C8C', fontSize: '13px' }} image={img} description={description} />
  </Row>
);

export const EmptyObject = ({
  minHeight = 200,
  description = 'Chưa cập nhật mô tả đối tượng',
  img = dataEmpty.OBJECT,
}: EmptyProps): JSX.Element => (
  <Row justifyContent="center" styles={{ 'min-height': minHeight }}>
    <AntEmpty style={{ color: '#8C8C8C', fontSize: '13px' }} image={img} description={description} />
  </Row>
);

export const EmptyArea = ({
  minHeight = 200,
  description = 'Chưa cập nhật mô tả vùng sản xuất',
  img = dataEmpty.AREA,
}: EmptyProps): JSX.Element => (
  <Row justifyContent="center" styles={{ 'min-height': minHeight }}>
    <AntEmpty style={{ color: '#8C8C8C', fontSize: '13px' }} image={img} description={description} />
  </Row>
);

export default Empty;

export interface EmptyProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  img?: JSX.Element;
  minHeight?: number;
}

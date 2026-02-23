/* eslint-disable react/jsx-no-undef */
import { Col, Divider, Row } from 'antd';
import classNames from 'classnames';
import { Column, Row as CRow, Space, Text } from 'farmhub-ui-core';
import React from 'react';

import { SlideShow } from '@src/components';

import PrizeItem from './PrizeItem';
import { ActivityImage, ActivityImageWrapper, ImagePrize, ItemsWrapper, Wrapper } from './styles';

type PrizeSectionProps = {
  data: any;
};

const PrizeSection = ({ data }: PrizeSectionProps) => {
  const [currentPrize, setCurrentPrize] = React.useState(0);

  const handleChangePrize = (val: number) => {
    setCurrentPrize(val);
  };

  return (
    <Wrapper>
      <div className={classNames('u-section')}>
        <Column width="100%" alignItems="center">
          <Column width="100%" alignItems="center" styles={{ maxWidth: '720px', gap: 12 }}>
            <Text color="white" weight="extraBold" className={classNames('u-title')} styles={{ textAlign: 'center' }}>
              {data.title}
            </Text>
            <Text weight="medium" color="white" styles={{ textAlign: 'center' }}>
              {data.description}
            </Text>
          </Column>
        </Column>
        <Space height={36} />
        <Row gutter={[18, 18]}>
          <Col xs={24} lg={12}>
            <ActivityImageWrapper>
              <ActivityImage src={data.items[currentPrize].activityImage} />
            </ActivityImageWrapper>
          </Col>
          <Col xs={24} lg={12}>
            <Column width="100%" alignItems="center" styles={{ height: '100%', gap: 12 }}>
              <Column width="100%" alignItems="center" styles={{ gap: 12 }}>
                <Text size="sm" color="white" weight="bold" styles={{ textAlign: 'center' }}>
                  {data.items[currentPrize].title}
                </Text>
                <Text
                  size="md"
                  color="white"
                  weight="extraBold"
                  styles={{
                    border: '1px solid #D9D9D9',
                    padding: '8px 18px',
                    borderRadius: '999px',
                    textAlign: 'center',
                  }}
                >
                  {data.items[currentPrize].competition}
                </Text>
              </Column>

              <Column width="100%" styles={{ height: '100%' }} justifyContent="center" alignItems="center">
                <ImagePrize src={data.items[currentPrize].prizeImage} />
              </Column>
            </Column>
          </Col>
        </Row>
        <Divider style={{ background: '#595959', margin: '36px 0px' }} />
        <SlideShow spacing={0} background="none">
          <ItemsWrapper width="100%" alignItems="flex-start">
            {data.items.map((item: any, index: number) => (
              <CRow className="u-item" styles={{ flexShrink: 0 }} onClick={() => handleChangePrize(index)}>
                <PrizeItem active={currentPrize == index} data={item} />
              </CRow>
            ))}
          </ItemsWrapper>
        </SlideShow>
      </div>
    </Wrapper>
  );
};

export default PrizeSection;

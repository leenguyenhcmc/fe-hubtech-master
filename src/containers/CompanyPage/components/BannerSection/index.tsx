import { Col, Row as CRow } from 'antd';
import classNames from 'classnames';
import { Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppDispatch } from '@src/app';
import { PlayOutlineIcon } from '@src/components/Icons';
import { labelData } from '@src/data/app/label';
import { openVideoModal } from '@src/slice';
import { theme } from '@src/styled';

import ImageSlide from './ImageSlide';
import { Title, Wrapper, WrapperImg } from './styles';

type BannerSectionProps = {
  data: any;
};

const BannerSection = ({ data }: BannerSectionProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const dispatch = useAppDispatch();

  return (
    <Wrapper className={classNames('u-content')}>
      <CRow gutter={[36, 36]} style={{ width: '100%' }}>
        <Col xs={24} lg={10}>
          <Column styles={{ height: '100%', gap: 18 }}>
            <Column styles={{ gap: 12 }}>
              <Title className="u-title">{data.title}</Title>
              <Text
                size="sm"
                weight="medium"
                lineHeight="26px"
                color="secondary"
                styles={{ fontSize: '15px !important' }}
              >
                {data.description}
              </Text>
            </Column>

            <Row
              width="fit-content"
              styles={{ gap: 6, cursor: 'pointer' }}
              onClick={() =>
                dispatch(
                  openVideoModal({
                    data: 'https://youtu.be/ug23HQymQd8',
                  })
                )
              }
            >
              <PlayOutlineIcon width="36px" height="36px" color={theme.colors.primary.main} />
              <Text color="main" styles={{ fontWeight: '700 !important' }}>
                {labelData[locale].labelIntroduce}
              </Text>
            </Row>
          </Column>
        </Col>
        <Col xs={24} lg={14}>
          <WrapperImg>
            <ImageSlide />
          </WrapperImg>
        </Col>
      </CRow>
    </Wrapper>
  );
};

export default BannerSection;

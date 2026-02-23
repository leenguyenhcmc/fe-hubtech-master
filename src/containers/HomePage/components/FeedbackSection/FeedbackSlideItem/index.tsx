import { Row, Col } from 'antd';
import { Column, Text, Row as CRow, Avatar, AvatarShape } from 'farmhub-ui-core';
import React from 'react';

import { useAppSelector } from '@src/app';
import { StarFilledIcon } from '@src/components/Icons';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import { Wrapper, Image, ImageWrapper, AvatarWrapper } from './styles';

type FeedbackSlideItemProps = {
  data: any;
};

const FeedbackSlideItem = ({ data }: FeedbackSlideItemProps) => {
  const appDevice = useAppSelector(selectAppDevice);

  const handleRedirect = () => {
    window.open(data.website, appDevice.device == DEVICES.DESKTOP ? '_blank' : '_self');
  };

  return (
    <Wrapper color={data.color}>
      <Column width="100%" styles={{ gap: 12 }}>
        <ImageWrapper>
          <Image src={data.image} />
        </ImageWrapper>
        <Column styles={{ height: 'fit-content' }} justifyContent="space-between">
          <Column styles={{ gap: 12 }}>
            <CRow justifyContent="space-between">
              <CRow width="fit-content" styles={{ gap: 6 }}>
                <AvatarWrapper>
                  <Avatar size={36} src={data.avatar} shape={AvatarShape.Circle} />
                </AvatarWrapper>

                <Text size="sm" weight="bold" color="white">
                  {data.title}
                </Text>
              </CRow>
            </CRow>

            <CRow justifyContent="space-between">
              <CRow width="fit-content">
                {[1, 2, 3, 4, 5].map((item: number) => (
                  <StarFilledIcon width="20px" height="20px" color="yellow" />
                ))}
              </CRow>
              <Text size="xxs" color="white" onClick={handleRedirect}>
                Website:{' '}
                <Text
                  size="xxs"
                  color="white"
                  styles={{ cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  {data.website.replace('https://', '')}
                </Text>
              </Text>
            </CRow>

            <Text color="white">{`"${data.content}"`}</Text>
            <CRow justifyContent="space-between">
              <Text color="white" styles={{ fontStyle: 'italic' }}>
                {data.actor}
              </Text>
            </CRow>
          </Column>
        </Column>
      </Column>
    </Wrapper>
  );
};

export default FeedbackSlideItem;

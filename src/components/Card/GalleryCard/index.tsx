import { PlayCircleOutlined, HistoryOutlined } from '@ant-design/icons';
import { Skeleton } from 'antd';
import { Space, PictureOutlined, Text, Column, Row } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { MediaInterface } from '@src/data/interfaces';

import * as S from './styles';

function GalleryCard({ data }: { data: MediaInterface }): JSX.Element {
  const router = useRouter();

  const handleRedirectToMediaDetail = () => {
    router.push(`/hinh-anh&video/${data.id}`);
  };

  return (
    <S.Wrapper onClick={handleRedirectToMediaDetail}>
      {data.thumbnail ? (
        <S.Image src={data.thumbnail} />
      ) : (
        <Skeleton.Image style={{ width: '100%', height: '100%s' }} />
      )}

      <S.GalleryInfo>
        {data.type == 'VIDEO' && (
          <S.PlayIconWrapper>
            <PlayCircleOutlined style={{ fontSize: 36 }} />
          </S.PlayIconWrapper>
        )}

        <Column justifyContent="flex-end" styles={{ padding: '18px', height: '100%' }}>
          <Text title={data.title} color="white" weight="bold" lineNumber={1}>
            {data.title}
          </Text>
          <Space height={6} />
          <Row alignItems="center">
            {data.type == 'IMAGE' && (
              <>
                <PictureOutlined />
                <Space width={6} />
                <Text size="xxs" color="white" weight="bold" lineNumber={1} lineHeight="20px">
                  {data.images?.length}
                </Text>
                <Space width={12} />
              </>
            )}

            {data.time && (
              <>
                <HistoryOutlined />
                <Space width={6} />
                <Text size="xxs" color="white" weight="bold" lineNumber={1} lineHeight="20px">
                  {data.time}
                </Text>
              </>
            )}
          </Row>
        </Column>
      </S.GalleryInfo>
    </S.Wrapper>
  );
}

export default GalleryCard;

import { Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppDispatch } from '@src/app';
import { PlayOutlineIcon, StarFilledIcon } from '@src/components/Icons';
import { buttonData } from '@src/data';
import { labelData } from '@src/data/app/label';
import { openVideoModal } from '@src/slice';
import { theme } from '@src/styled';

import { CButton, ViewVideo } from './styles';

const BannerActions = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const dispatch = useAppDispatch();

  const handleOpenMail = () => {
    window.open('mailto:contact@hubtech.asia');
  };

  return (
    <>
      {/* <ViewVideoModal
        url="https://www.youtube.com/watch?v=oUFJJNQGwhk"
        visible={visible}
        onCancel={handleCancelModal}
      /> */}
      <Column styles={{ gap: 24 }}>
        <Row styles={{ gap: 24 }}>
          <CButton onClick={handleOpenMail}>{buttonData[locale].apply}</CButton>
          <ViewVideo
            onClick={() =>
              dispatch(
                openVideoModal({
                  data: 'https://youtu.be/ug23HQymQd8',
                })
              )
            }
          >
            <Text styles={{ fontWeight: '700 !important', color: '#8C8C8C' }} size="xxs">
              {labelData[locale].labelIntroduce}
            </Text>
            <PlayOutlineIcon width="18px" height="18px" color={theme.colors.primary.main} />
          </ViewVideo>
        </Row>
        <Column styles={{ gap: 8 }}>
          <Row>
            {[1, 2, 3, 4, 5].map((item: number) => (
              <StarFilledIcon width="20px" height="20px" color="#FAAF30" />
            ))}
          </Row>
          <Text styles={{ color: '#8C8C8C', width: '80%' }} size="xxs">
            {labelData[locale].labelSubIntroduce}
          </Text>
        </Column>
      </Column>
    </>
  );
};

export default BannerActions;

import { Column, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppDispatch, useAppSelector } from '@src/app';
import { PlayOutlineIcon } from '@src/components/Icons';
import { openContactModal, openVideoModal, selectAccount } from '@src/slice';

import { CButton, ViewVideo } from './styles';

type SectionActionsProps = {
  titleButton?: string;
  color: string;
  video?: string;
  type?: 'vertical' | 'horizontal';
};

const SectionActions = ({ titleButton = 'Bắt đầu ngay', color, type = 'horizontal', video }: SectionActionsProps) => {
  const dispatch = useAppDispatch();
  const account = useAppSelector(selectAccount);

  const handleClick = () => {
    if (account?.user?.domain) {
      if (window) {
        window.open(`${account?.user?.domain ?? ''}/admin`);
      }
    } else {
      dispatch(openContactModal({ data: '' }));
    }
  };

  const renderElement = {
    horizontal: (
      <Row width="fit-content" styles={{ gap: 24 }}>
        <CButton color={color} onClick={handleClick}>
          {titleButton}
        </CButton>

        {video && (
          <ViewVideo
            onClick={() =>
              dispatch(
                openVideoModal({
                  data: video,
                })
              )
            }
          >
            <Text styles={{ fontWeight: '700 !important', color: '#8C8C8C' }} size="xxs">
              GIỚI THIỆU TÍNH NĂNG?
            </Text>
            <PlayOutlineIcon width="18px" height="18px" color={color} />
          </ViewVideo>
        )}
      </Row>
    ),
    vertical: (
      <Column width="fit-content" styles={{ gap: 24 }} alignItems="center">
        <CButton color={color} onClick={handleClick}>
          {titleButton}
        </CButton>

        {video && (
          <ViewVideo
            onClick={() =>
              dispatch(
                openVideoModal({
                  data: video,
                })
              )
            }
          >
            <Text styles={{ fontWeight: '700 !important', color: '#8C8C8C' }} size="xxs">
              GIỚI THIỆU TÍNH NĂNG?
            </Text>
            <PlayOutlineIcon width="18px" height="18px" color={color} />
          </ViewVideo>
        )}
      </Column>
    ),
  };

  return <>{renderElement[type]}</>;
};

export default SectionActions;

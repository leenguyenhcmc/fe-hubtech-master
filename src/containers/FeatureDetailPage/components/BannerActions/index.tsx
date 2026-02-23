import { Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { useAppDispatch, useAppSelector } from '@src/app';
import { PlayOutlineIcon } from '@src/components/Icons';
import { openContactModal, selectAccount } from '@src/slice';
import { theme } from '@src/styled';

import { CButton } from './styles';

type BannerActionsProps = {
  titleButton?: string;
  title?: string;
  video?: string;
};

const BannerActions = ({
  titleButton = 'Bắt đầu ngay',
  title = 'GIỚI THIỆU TÍNH NĂNG?',
  video,
}: BannerActionsProps) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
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

  return (
    <Row styles={{ gap: 24 }}>
      <CButton onClick={handleClick}>{titleButton}</CButton>
      {video && video.length > 0 && (
        <Row width="fit-content" styles={{ gap: 6 }}>
          <Text styles={{ fontWeight: '700 !important', color: '#8C8C8C' }} size="xxs">
            {title}
          </Text>
          <PlayOutlineIcon width="18px" height="18px" color={theme.colors.primary.main} />
        </Row>
      )}
    </Row>
  );
};

export default BannerActions;

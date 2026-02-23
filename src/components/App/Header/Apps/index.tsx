import { Column, Popover, PopoverPlacement, Row, Text } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { useAppSelector } from '@src/app';
import {
  AppsFilledIcon,
  BeeFilledIcon,
  DashboardFilledIcon,
  QRCodeFilledIcon,
  SupplyFilledIcon,
} from '@src/components/Icons';
import { labelData } from '@src/data/app/label';
import { env } from '@src/env';
import { selectAccount } from '@src/slice';
import { theme } from '@src/styled';

import RedirectItem from './RedirectItem';
import { IconWrapper } from './styles';

const Apps = (): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const account = useAppSelector(selectAccount);

  const content = (
    <Column width="260px" styles={{ padding: 6, gap: 18 }}>
      <Row>
        <Text size="xs" weight="extraBold" color="primary">
          {labelData[locale].labelRedirect}
        </Text>
      </Row>
      {account?.user?.domain && (
        <>
          {/* <RedirectItem
            icon={<BeeFilledIcon />}
            title="HUB BEE"
            description="Sàn thương mại nội bộ"
            hoverBackground={theme.colors.primary.main}
            color={theme.colors.primary.main}
            route={account?.user?.domain ?? 'https://stag.hubadmin.asia/'}
          /> */}
          <RedirectItem
            icon={<DashboardFilledIcon />}
            title="HUB BEE - ADMIN"
            description="Quản trị dữ liệu"
            hoverBackground={theme.colors.primary.main}
            color={theme.colors.primary.main}
            route={`${account?.user?.domain ?? 'https://stag.hubadmin.asia/'}/admin`}
          />
        </>
      )}
      <RedirectItem
        icon={<QRCodeFilledIcon />}
        title="HUB CHECK"
        description="Truy xuất nguồn gốc"
        hoverBackground={theme.colors.primary.main}
        color={theme.colors.primary.main}
        route={env.hubtech.hubcheckWebApp ?? ''}
      />
      {/* <RedirectItem
        icon={<SupplyFilledIcon />}
        title="HUB SUPPLY"
        description="Tìm kiếm nhà cung cấp"
        hoverBackground={theme.colors.primary.main}
        color={theme.colors.primary.main}
        route={env.hubtech.hubsupplyWebApp ?? ''}
      /> */}
    </Column>
  );

  return (
    <Popover
      content={content}
      placement={PopoverPlacement.BottomRight}
      containerId="header"
      width="240px"
      trigger="click"
    >
      <IconWrapper>
        <AppsFilledIcon />
      </IconWrapper>
    </Popover>
  );
};

export default Apps;

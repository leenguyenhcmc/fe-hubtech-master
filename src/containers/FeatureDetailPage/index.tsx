import { Button, Row } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { useAppSelector } from '@src/app';
import Banner from '@src/components/Commons/Banner';
import InformationSection from '@src/components/Commons/InformationSection';
import SupportSection from '@src/components/Commons/SupportSection';
import {
  AreaFilledIcon,
  CalendarFilledIcon,
  CertificationFilledIcon,
  ColorFilledIcon,
  DiaryFilledIcon,
  DiscountFilledIcon,
  DomainFilledIcon,
  EmployeeFilledIcon,
  MarketingFilledIcon,
  NextOutlineIcon,
  OrderFilledIcon,
  ProcessFilledIcon,
  ProductFilledIcon,
  ProtectFilledIcon,
  QRCodeFilledIcon,
  ReportFilledIcon,
  SEOFilledIcon,
  SmartPhoneFilledIcon,
  TrackingFilledIcon,
} from '@src/components/Icons';
import { WebsiteFilledIcon } from '@src/components/Icons/package/WebsiteFilledIcon';
import { buttonData } from '@src/data';
import { deviceData } from '@src/data/features/deviceData';
import { selectAppDevice } from '@src/slice';
import { theme } from '@src/styled';
import { DEVICES, convertToSlug } from '@src/utils';

import DeviceSection from './components/DeviceSection';
import FlowSection from './components/FlowSection';
import SectionStatistic from './components/SectionStatistic';

type FeatureDetailPageProps = {
  data: any;
};

const FeatureDetailPage = ({ data }: FeatureDetailPageProps): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const appDevice = useAppSelector(selectAppDevice);

  const handleRedirect = () => {
    if (data.id != convertToSlug('Xây dựng Xã Nông Nghiệp Số')) {
      window.open('https://hoptacxaso.asia/register', appDevice.device == DEVICES.DESKTOP ? '_blank' : '_self');
    } else {
      window.open('https://xanongnghiepso.asia/register', appDevice.device == DEVICES.DESKTOP ? '_blank' : '_self');
    }
  };

  const handleRedirectDemo = () => {
    router.push('/tao-lich-demo');
  };

  const renderWorkflowIcons = (val: string) => {
    switch (val) {
      case 'truy-xuat-nguon-goc':
        return [
          <ProductFilledIcon />,
          <AreaFilledIcon />,
          <CertificationFilledIcon />,
          <DiaryFilledIcon />,
          <QRCodeFilledIcon />,
        ];
      case 'quan-ly-san-xuat':
        return [
          <CalendarFilledIcon />,
          <EmployeeFilledIcon />,
          <ProductFilledIcon />,
          <ProcessFilledIcon />,
          <ReportFilledIcon />,
        ];
      case 'quan-ly-ban-hang':
        return [
          <WebsiteFilledIcon />,
          <ProtectFilledIcon />,
          <MarketingFilledIcon />,
          <OrderFilledIcon />,
          <ReportFilledIcon />,
        ];
      case 'quan-ly-van-hanh':
        return [
          <ProductFilledIcon />,
          <TrackingFilledIcon />,
          <EmployeeFilledIcon />,
          <OrderFilledIcon />,
          <ReportFilledIcon />,
        ];
      case 'xay-dung-cong-tac-vien':
        return [
          <ProtectFilledIcon />,
          <DiscountFilledIcon />,
          <ColorFilledIcon />,
          <OrderFilledIcon />,
          <ReportFilledIcon />,
        ];
      case 'xay-dung-thuong-hieu':
        return [
          <WebsiteFilledIcon />,
          <DomainFilledIcon />,
          <ColorFilledIcon />,
          <SEOFilledIcon />,
          <SmartPhoneFilledIcon />,
        ];
      case 'xay-dung-hop-tac-xa-so':
        return [
          <WebsiteFilledIcon />,
          <EmployeeFilledIcon />,
          <CalendarFilledIcon />,
          <MarketingFilledIcon />,
          <ReportFilledIcon />,
        ];
      case 'xay-dung-xa-nong-nghiep-so':
        return [
          <WebsiteFilledIcon />,
          <EmployeeFilledIcon />,
          <CalendarFilledIcon />,
          <MarketingFilledIcon />,
          <ReportFilledIcon />,
        ];
      // case 'messenger':
      //   return [
      //     <SupportFilledIcon />,
      //     <PrivateFilledIcon />,
      //     <ChatFilledIcon />,
      //     <EmployeeFilledIcon />,
      //     <BotFilledIcon />,
      //   ];
      default:
        return [<AreaFilledIcon />, <AreaFilledIcon />, <AreaFilledIcon />, <AreaFilledIcon />, <QRCodeFilledIcon />];
    }
  };

  return (
    <div style={{ width: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Banner
        {...data}
        actions={
          <Row styles={{ gap: 12 }}>
            <Button width="160px" className="main-btn" onClick={handleRedirect}>
              <Row style={{ gap: 6 }} justifyContent="center">
                {buttonData[locale].registerNow} <NextOutlineIcon width="18px" color="#FFFFFF" />
              </Row>
            </Button>
            <Button width="160px" className="main-btn" ghost onClick={handleRedirectDemo}>
              {buttonData[locale].demo}
            </Button>
          </Row>
        }
        statistic={<SectionStatistic color={theme.colors.primary.main} data={data?.statistic ?? []} />}
      />
      {/* {data?.statisticSection && <StatisticSection data={data?.statisticSection} />} */}
      {data?.workflows && data.workflows.length > 0 && (
        <FlowSection
          data={data.workflows.map((item: any, index: number) => {
            return {
              ...item,
              icon: renderWorkflowIcons(data.id)[index],
            };
          })}
          color={data.color}
        />
      )}

      {data.subFeatures.map((item: any, index: number) => (
        <InformationSection
          key={item.id}
          color={item.color}
          background={data.background}
          position={index % 2 == 1 ? 'left' : 'right'}
          title={item.content?.title ?? ''}
          description={item.content?.description ?? ''}
          image={item.content?.image ?? ''}
          services={item?.services ?? []}
          visibleServices={item?.services && item?.services?.length > 0}
          visibleAction={false}
          actions={
            <Row styles={{ gap: 12, marginTop: 12 }}>
              <Button width="160px" className="main-btn" onClick={handleRedirect}>
                <Row style={{ gap: 6 }} justifyContent="center">
                  {buttonData[locale].registerNow} <NextOutlineIcon width="18px" color="#FFFFFF" />
                </Row>
              </Button>
              <Button width="160px" className="main-btn" ghost onClick={handleRedirectDemo}>
                {buttonData[locale].demo}
              </Button>
            </Row>
          }
        />
      ))}
      <DeviceSection data={deviceData[locale]} />
      <SupportSection />
    </div>
  );
};

export default FeatureDetailPage;

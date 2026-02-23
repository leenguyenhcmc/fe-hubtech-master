import { Column } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import * as React from 'react';

import { useAppSelector } from '@src/app';
import SupportSection from '@src/components/Commons/SupportSection';
import { selectAppDevice } from '@src/slice';
import { DEVICES } from '@src/utils';

import BannerActions from './components/BannerActions';
import BannerSection from './components/BannerSection';
import BenefitSection from './components/BenefitSection';
import CustomerSection from './components/CustomerSection';
import FeedbackSection from './components/FeedbackSection';
import NewSolutionSection from './components/NewSolutionSection';
import PackageSection from './components/PackageSection';
import PrizeSection from './components/PrizeSection';
import TargetCustomerSection from './components/TargetCustomerSection';
import { bannerData } from './data/bannerData';
import { benefitData } from './data/benefitData';
import { businessSolutionData } from './data/businessSolutionData';
import { customerData } from './data/customerData';
import { farmSolutionData } from './data/farmSolutionData';
import { feedbackData } from './data/feedbackData';
import { packageData } from './data/packageData';
import { prizeData } from './data/prizeData';
import { storeSolutionData } from './data/storeSolutionData';
import { targetCustomerData } from './data/targetCustomerData';

const HomePage = (): JSX.Element => {
  const router = useRouter();
  const { locale = 'vi' } = router;
  const appDevice = useAppSelector(selectAppDevice);

  return (
    <>
      <BannerSection data={bannerData[locale]} actions={<BannerActions />} />
      <Column alignItems="center" styles={{ gap: 0 }}>
        <PackageSection data={packageData[locale]} />
        <BenefitSection data={benefitData[locale]} />
        <TargetCustomerSection data={targetCustomerData[locale]} />
        <NewSolutionSection data={farmSolutionData[locale]} />
        <NewSolutionSection
          data={businessSolutionData[locale]}
          position={appDevice.device == DEVICES.DESKTOP ? 'right' : 'left'}
        />
        <NewSolutionSection data={storeSolutionData[locale]} />
        <PrizeSection data={prizeData[locale]} />
        <CustomerSection data={customerData[locale]} />
        <FeedbackSection data={feedbackData[locale]} />
        <SupportSection />
      </Column>
    </>
  );
};

export default HomePage;

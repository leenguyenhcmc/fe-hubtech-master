import { Column } from 'farmhub-ui-core';
import { useRouter } from 'next/router';
import React from 'react';

import { careerData } from '@src/data/careers';
import { jobs } from '@src/data/company';
import { companyData } from '@src/data/company/companyData';

import BannerSection from './components/BannerSection';
import CoreValue from './components/CoreValue';
import EmployeesSection from './components/EmployeesSection';
import GallerySection from './components/GallerySection';
// import HighlightImages from './components/HighlightImages';
// import Introduce from './components/Introduce';
import Recruitment from './components/Recruitment';
import StorySection from './components/StorySection';
// import VisionAndMission from './components/VisionAndMission';

const CompanyPage = () => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  return (
    <Column alignItems="center" styles={{ gap: 64 }}>
      <BannerSection data={companyData[locale].bannerSection} />
      <CoreValue data={companyData[locale].coreValueSection} />
      <StorySection data={companyData[locale].storySection} />
      <GallerySection />
      <EmployeesSection data={companyData[locale].employeeSection} />
      <Recruitment data={careerData[locale].jobSection} />
    </Column>
  );
};

export default CompanyPage;

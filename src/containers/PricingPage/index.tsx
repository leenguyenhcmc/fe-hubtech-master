import { Column } from 'farmhub-ui-core';
import React from 'react';

import SupportSection from '@src/components/Commons/SupportSection';
import { pricingPackData } from '@src/containers/PricingPage/data';

import AddOnSection from './components/AddOnSection';
import DeviceSection from './components/DeviceSection';
import PricingInformation from './components/PricingInformation';
import PricingSection from './components/PricingSection';
import { addOnData } from './data/addOnData';
import { toolData } from './data/toolData';

const TryPage = () => {
  const [packageType, setPackageType] = React.useState<string>('priceYear');

  return (
    <Column alignItems="center" styles={{ gap: 64 }}>
      <PricingSection packageType={packageType} pricingData={pricingPackData} setPackageType={setPackageType} />
      <PricingInformation packageType={packageType} />
      <AddOnSection data={addOnData} />
      <DeviceSection data={toolData} />
      {/* <SavedSection /> */}
      <SupportSection />
    </Column>
  );
};

export default TryPage;

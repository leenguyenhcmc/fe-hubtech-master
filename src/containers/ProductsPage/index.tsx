import { Column } from 'farmhub-ui-core';
import React from 'react';

import SupportSection from '@src/components/Commons/SupportSection';

import ProductsSection from './components/ProductsSection';

const ProductsPage = () => (
  <Column alignItems="center" styles={{ gap: 64 }}>
    <ProductsSection />
    <SupportSection />
  </Column>
);

export default ProductsPage;

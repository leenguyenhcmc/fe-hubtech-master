import { Column } from 'farmhub-ui-core';
import React from 'react';

import { requireAuth } from '@src/hoc';

import TrySection from './components/TrySection';

const TryPage = () => (
  <Column alignItems="center" styles={{ gap: 64 }}>
    <TrySection />
  </Column>
);

export default requireAuth(TryPage);

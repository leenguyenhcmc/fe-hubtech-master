import * as React from 'react';

import { Container, Wrapper } from './styles';

interface LazyLoadingPageProps {
  height?: string;
}

const LazyLoadingPage = ({ height }: LazyLoadingPageProps) => (
  <Wrapper height={height}>
    <Container>
      <div className="shape shape-1" />
      <div className="shape shape-2" />
      <div className="shape shape-3" />
      <div className="shape shape-4" />
      <div className="shape shape-5" />
    </Container>
  </Wrapper>
);

export default LazyLoadingPage;

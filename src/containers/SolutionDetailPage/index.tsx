import * as React from 'react';

import Banner from '@src/components/Commons/Banner';
import InformationSection from '@src/components/Commons/InformationSection';
import StatisticSection from '@src/components/Commons/StatisticSection';
import SupportSection from '@src/components/Commons/SupportSection';

import BannerActions from '../FeatureDetailPage/components/BannerActions';
import SectionServices from './components/Services';

type SolutionDetailPageProps = {
  data: any;
};

const SolutionDetailPage = ({ data }: SolutionDetailPageProps): JSX.Element => (
  <>
    <Banner
      title={data.title}
      description={data.description}
      image={data.image}
      actions={<BannerActions video={data?.video} />}
      services={<SectionServices data={data?.services ?? []} />}
    />
    {data?.statisticSection && <StatisticSection data={data?.statisticSection} />}

    {data.subFeatures.map((item: any, index: number) => (
      <InformationSection
        key={item.id}
        color={item.color}
        position={index % 2 == 1 ? 'left' : 'right'}
        title={item.content?.title ?? ''}
        description={item.content?.description ?? ''}
        image={item.content?.image ?? ''}
        services={item?.services ?? []}
        visibleServices={item?.services && item?.services?.length > 0}
        visibleAction={false}
      />
    ))}
    <SupportSection />
  </>
);

export default SolutionDetailPage;

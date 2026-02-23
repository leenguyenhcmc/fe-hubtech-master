import { Row, Col } from 'antd';
import { useRouter } from 'next/router';
import React from 'react';

import { menu } from '@src/data';

import ObjectSelectItem from '../ObjectSelectItem';

type ObjectSelectProps = {
  objectTypeActive: string;
  onSelect: (val: string) => void;
};

const ObjectSelect = ({ objectTypeActive, onSelect }: ObjectSelectProps) => {
  const router = useRouter();
  const { locale = 'vi' } = router;

  const solutions = menu[locale].find((item: any) => item.route == '/solutions');

  return (
    <Row gutter={[12, 12]}>
      {solutions &&
        solutions.subMenu.map((item: any) => (
          <Col xs={12} md={8} onClick={() => onSelect(item.route)}>
            <ObjectSelectItem selected={item.route == objectTypeActive} icon={item.icon} title={item.label} />
          </Col>
        ))}
    </Row>
  );
};

export default ObjectSelect;

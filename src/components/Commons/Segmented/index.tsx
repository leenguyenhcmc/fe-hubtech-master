import { Text } from 'farmhub-ui-core';
import React from 'react';

import { SegmentedInterface } from './interfaces';
import { Content, Li } from './styles';

type SegmentedProps = {
  id: string;
  data: SegmentedInterface[];
  onChange: (data: SegmentedInterface) => void;
  color: string;
  position?: 'left' | 'center' | 'right';
};

const Segmented = ({ id, data, onChange, color, position = 'left' }: SegmentedProps) => {
  const handleMouseEnter = (e: any, val: SegmentedInterface) => {
    const bottomRec: HTMLElement | null = document.getElementById(`${id}`);
    if (e.target && bottomRec) {
      bottomRec.style.transform = `translate(${
        e.target.offsetLeft + e.target.offsetWidth / 2 - bottomRec.offsetWidth / 2
      }px, 0px)`;
    }

    setTimeout(() => {
      onChange(val);
    }, 1);
  };

  React.useLayoutEffect(() => {
    const bottomRec: HTMLElement | null = document.getElementById(`${id}`);
    const li = document.getElementsByClassName(`${id}-li`);
    if (bottomRec && li.length > 0) {
      const liElement = li[0] as HTMLElement;

      bottomRec.style.transform = `translate(${
        liElement.offsetLeft + liElement.offsetWidth / 2 - bottomRec.offsetWidth / 2
      }px, 0px)`;
    }
  }, []);

  return (
    <Content position={position}>
      <ul>
        {data.map((item: SegmentedInterface) => (
          <Li
            className={`${id}-li`}
            onClick={(e: any) => {
              handleMouseEnter(e, item);
            }}
          >
            <button type="button">
              <Text weight="bold" color="primary">
                {item.label}
              </Text>
            </button>
          </Li>
        ))}
        <div className="bottom-segmented" id={id} style={{ background: color }} />
      </ul>
    </Content>
  );
};

export default Segmented;

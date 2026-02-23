// import { Col, Row } from 'antd';
import React from 'react';

import * as S from './styles';

interface Props {
  lineNumber: number;
  amountChild: number;
  data: any;
  position?: string;
}

function ImageSlideItem({ data, lineNumber, amountChild, position = 'left' }: Props) {
  const renderData = () => {
    const result = [];
    let temp = [];

    let count = Math.floor(data.length / lineNumber);

    for (let i = 0; i < data.length; i += 1) {
      temp.push(
        <div className="img-wrapper">
          <img src={data[i].img} alt={data[i].alt} />
        </div>
      );

      if (i + 1 == count) {
        result.push(<div className="images">{temp}</div>);
        temp = [];
        count += count;
      }
    }

    return result;
  };

  return (
    <S.Wrapper amountChild={amountChild} position={position}>
      <div className="images-wrapper">
        <div className="animation-wrapper">{renderData()}</div>
        <div className="animation-wrapper-fake">{renderData()}</div>
      </div>
    </S.Wrapper>
  );
}

export default ImageSlideItem;

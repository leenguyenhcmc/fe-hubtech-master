import { Wrapper } from './styles';

interface Props {
  lineNumber: number;
  amountChild: number;
  data: any;
}

const CustomerShow = ({ data, lineNumber, amountChild }: Props) => {
  const renderData1 = () => {
    const data1 = data;
    const result = [];
    let temp = [];

    let count = Math.floor(data1.length / lineNumber);

    for (let i = 0; i < data1.length; i += 1) {
      temp.push(
        <div className="img-wrapper">
          <img src={data1[i].image} alt={data1[i].title} />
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
    <Wrapper amountChild={amountChild}>
      <div className="images-wrapper">
        <div className="animation-wrapper">{renderData1()}</div>
        <div className="animation-wrapper-fake">{renderData1()}</div>
      </div>
    </Wrapper>
  );
};

export default CustomerShow;

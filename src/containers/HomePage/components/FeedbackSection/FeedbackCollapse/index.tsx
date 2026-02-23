import React from 'react';

import FeedbackItem from '../FeedbackItem';
import { Wrapper } from './styles';

type FeedbackCollapseProps = {
  data: any;
};

const FeedbackCollapse = ({ data }: FeedbackCollapseProps) => {
  const [currentStep, setCurrentStep] = React.useState(0);

  React.useLayoutEffect(() => {
    const feedbackItems: any = document.getElementsByClassName(`feedback-item--wrapper`);

    for (let index = 0; index < feedbackItems.length; index++) {
      if (index == currentStep) {
        feedbackItems[index].style.width = `${1120 - 84 * 3}px`;
        // feedbackItems[index].style.flexShrink = 1;
      } else {
        feedbackItems[index].style.width = '84px';
        // feedbackItems[index].style.flexShrink = 0;
      }
    }
  }, [currentStep]);

  const handleNext = () => {
    setCurrentStep((prevState: any) => prevState + 1);
  };

  const handlePrev = () => {
    setCurrentStep((prevState: any) => prevState - 1);
  };

  const handleChangeStep = (val: number) => {
    setCurrentStep(val);
  };

  return (
    <Wrapper>
      {data.map((item: any, index: number) => (
        <FeedbackItem
          data={item}
          disabledPrev={index == 0}
          disabledNext={index == data.length - 1}
          onNext={handleNext}
          onPrev={handlePrev}
          onClick={() => handleChangeStep(index)}
        />
      ))}
    </Wrapper>
  );
};

export default FeedbackCollapse;

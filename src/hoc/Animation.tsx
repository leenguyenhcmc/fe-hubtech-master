import React from 'react';

interface Props {
  animation?:
    | 'fade'
    | 'fade-up'
    | 'fade-down'
    | 'fade-left'
    | 'fade-right'
    | 'fade-up-right'
    | 'fade-up-left'
    | 'fade-down-right'
    | 'fade-down-left'
    | 'flip-up'
    | 'flip-down'
    | 'flip-left'
    | 'flip-right'
    | 'slide-up'
    | 'slide-down'
    | 'slide-left'
    | 'slide-right'
    | 'zoom-in'
    | 'zoom-in-up'
    | 'zoom-in-down'
    | 'zoom-in-left'
    | 'zoom-in-right'
    | 'zoom-out'
    | 'zoom-out-up'
    | 'zoom-out-down'
    | 'zoom-out-left'
    | 'zoom-out-right'; // ref: https://github.com/michalsnik/aos#predefined-options
  offset?: number;
  duration?: number;
  delay?: number;
  children?: React.ReactNode;
  className?: string;
}

function Animation({ animation = 'fade-up', offset, duration = 500, delay = 0, children, className }: Props) {
  return (
    <div
      className={className}
      data-aos={animation}
      data-aos-offset={offset}
      data-aos-duration={duration}
      data-aos-delay={`${delay}`}
      data-aos-once
    >
      {children}
    </div>
  );
}

export default Animation;

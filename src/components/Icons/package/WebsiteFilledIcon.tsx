import { IconProps } from 'farmhub-ui-core';
import * as React from 'react';

export const WebsiteFilledIcon = ({ width, color }: IconProps): JSX.Element => {
  const DEFAULT_WIDTH = '18';
  const DEFAULT_COLOR = 'none';

  return (
    <svg
      width={width || DEFAULT_WIDTH}
      height={width || DEFAULT_WIDTH}
      fill={color || DEFAULT_COLOR}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      aria-hidden="true"
    >
      <path d="M467 30H45C20.187 30 0 50.187 0 75V332H512V75C512 50.187 491.813 30 467 30Z" fill="#FBB02D" />
      <path
        d="M0 437C0 461.813 20.187 482 45 482H467C491.813 482 512 461.813 512 437V362H0V437ZM287 407H437C445.284 407 452 413.716 452 422C452 430.284 445.284 437 437 437H287C278.716 437 272 430.284 272 422C272 413.716 278.716 407 287 407ZM135 407C143.284 407 150 413.716 150 422C150 430.284 143.284 437 135 437C126.716 437 120 430.284 120 422C120 413.716 126.716 407 135 407ZM75 407C83.284 407 90 413.716 90 422C90 430.284 83.284 437 75 437C66.716 437 60 430.284 60 422C60 413.716 66.716 407 75 407Z"
        fill="#FCC86C"
      />
    </svg>
  );
};

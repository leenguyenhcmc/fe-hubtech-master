import * as React from 'react';

import { IconProps } from './Icon';

export const OrderOutlineIcon = ({ width, color }: IconProps): JSX.Element => {
  const DEFAULT_WIDTH = '18';
  const DEFAULT_COLOR = 'none';

  return (
    <svg
      width={width || DEFAULT_WIDTH}
      height={width || DEFAULT_WIDTH}
      fill={color || DEFAULT_COLOR}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <g id="Layer_2" data-name="Layer 2">
        <path d="m17 22.75a5.75 5.75 0 1 1 5.75-5.75 5.757 5.757 0 0 1 -5.75 5.75zm0-10a4.25 4.25 0 1 0 4.25 4.25 4.255 4.255 0 0 0 -4.25-4.25z" />
        <path d="m16 22.75h-12a2.752 2.752 0 0 1 -2.75-2.75v-16a2.752 2.752 0 0 1 2.75-2.75h12a2.752 2.752 0 0 1 2.75 2.75v8.1a.75.75 0 1 1 -1.5 0v-8.1a1.252 1.252 0 0 0 -1.25-1.25h-12a1.252 1.252 0 0 0 -1.25 1.25v16a1.252 1.252 0 0 0 1.25 1.25h12a.948.948 0 0 0 .229-.021.764.764 0 0 1 .926.731.746.746 0 0 1 -.643.743 2.521 2.521 0 0 1 -.512.047z" />
        <path d="m13 7.75h-7a.75.75 0 0 1 0-1.5h7a.75.75 0 0 1 0 1.5z" />
        <path d="m11 11.75h-5a.75.75 0 0 1 0-1.5h5a.75.75 0 0 1 0 1.5z" />
        <path d="m16.5 18.75a.744.744 0 0 1 -.53-.22l-1-1a.75.75 0 1 1 1.06-1.06l.47.469 1.47-1.469a.75.75 0 1 1 1.06 1.06l-2 2a.744.744 0 0 1 -.53.22z" />
      </g>
    </svg>
  );
};

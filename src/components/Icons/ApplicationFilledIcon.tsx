import * as React from 'react';

import { IconProps } from './Icon';

export const ApplicationFilledIcon = ({ width, color }: IconProps): JSX.Element => {
  const DEFAULT_WIDTH = '18';
  const DEFAULT_COLOR = 'none';

  return (
    <svg
      width={width || DEFAULT_WIDTH}
      height={width || DEFAULT_WIDTH}
      fill={color || DEFAULT_COLOR}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <g>
        <rect height="10" rx="1" width="10" x="4" y="4" />
        <rect height="10" rx="1" width="10" x="18" y="4" />
        <rect height="10" rx="1" width="10" x="4" y="18" />
        <rect height="10" rx="1" width="10" x="18" y="18" />
      </g>
    </svg>
  );
};

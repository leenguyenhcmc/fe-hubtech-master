import * as React from 'react';

import { IconProps } from './Icon';

export const DashboardFilledIcon = ({ width, color }: IconProps): JSX.Element => {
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
      <g id="Layer_2" data-name="Layer 2">
        <g id="dashboard">
          <rect height="234.43" rx="41.38" width="234.43" x="277.57" />
          <rect height="234.43" rx="41.38" width="234.43" />
          <rect height="234.43" rx="41.38" width="234.43" x="277.57" y="277.57" />
          <rect height="234.43" rx="41.38" width="234.43" y="277.57" />
        </g>
      </g>
    </svg>
  );
};

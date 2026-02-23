import * as React from 'react';

import { IconProps } from './Icon';

export const ReportFilledIcon = ({ width, color }: IconProps): JSX.Element => {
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
      <rect height="12" rx="1" width="8" x="2" y="18" />
      <rect height="20" rx="1" width="8" x="22" y="10" />
      <rect height="28" rx="1" width="8" x="12" y="2" />
    </svg>
  );
};

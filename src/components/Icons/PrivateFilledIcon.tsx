import * as React from 'react';

import { IconProps } from './Icon';

export const PrivateFilledIcon = ({ width, color }: IconProps): JSX.Element => {
  const DEFAULT_WIDTH = '64';

  return (
    <svg
      width={width || DEFAULT_WIDTH}
      height={width || DEFAULT_WIDTH}
      fill={color}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        <path
          d="M12 3a8.986 8.986 0 0 0-8.168 12.758 1.933 1.933 0 0 1 .06 1.42l-.84 2.5a1.007 1.007 0 0 0 1.27 1.27l2.5-.84a1.933 1.933 0 0 1 1.42.06A9 9 0 1 0 12 3zm3.5 11.875a1.326 1.326 0 0 1-1.5 1.5h-4a1.326 1.326 0 0 1-1.5-1.5v-2.25a1.279 1.279 0 0 1 1-1.429V9.75a2.5 2.5 0 0 1 5 0v1.45a1.279 1.279 0 0 1 1 1.429zM13 9.75v1.375h-2V9.75a1 1 0 0 1 2 0z"
          fill="#000000"
          opacity="1"
          data-original="#000000"
        />
      </g>
    </svg>
  );
};

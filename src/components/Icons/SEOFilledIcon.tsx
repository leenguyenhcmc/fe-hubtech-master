import * as React from 'react';

import { IconProps } from './Icon';

export const SEOFilledIcon = ({ width, color }: IconProps): JSX.Element => {
  const DEFAULT_WIDTH = '18';
  const DEFAULT_COLOR = 'none';

  return (
    <svg
      width={width || DEFAULT_WIDTH}
      height={width || DEFAULT_WIDTH}
      fill={color || DEFAULT_COLOR}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <g id="traffic">
        <rect
          height="9.01"
          rx="1"
          transform="matrix(.707 -.707 .707 .707 -28.022 19.162)"
          width="9.468"
          x="4.385"
          y="38.901"
        />
        <rect height="12" rx="1" width="10" x="15" y="48.244" />
        <rect height="16.143" rx="1" width="10" x="27" y="44.101" />
        <rect height="22.571" rx="1" width="10" x="39" y="37.673" />
        <rect height="28" rx="1" width="10" x="51" y="32.244" />
        <path
          d="m14.928 40.076a1 1 0 0 0 1.414 0l4.329-4.329a17.693 17.693 0 1 0 -3.892-3.893l-4.329 4.329a1 1 0 0 0 0 1.414zm7.018-27.771a12.922 12.922 0 1 1 0 18.274 12.929 12.929 0 0 1 0-18.274z"
          fillRule="evenodd"
        />
      </g>
    </svg>
  );
};

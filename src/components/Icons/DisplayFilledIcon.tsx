import * as React from 'react';

import { IconProps } from './Icon';

export const DisplayFilledIcon = ({ width = '130px', height = '63px', className }: IconProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="m16.59 21.46a.75.75 0 0 1 -.59.29h-8a.75.75 0 0 1 -.59-.29.77.77 0 0 1 -.14-.64l.73-3.07h8l.77 3.07a.77.77 0 0 1 -.18.64z" />
    <rect height="14.5" rx="1.75" width="21.5" x="1.25" y="2.25" />
    <path d="m17 21.75h-10a.75.75 0 0 1 0-1.5h10a.75.75 0 0 1 0 1.5z" />
  </svg>
);

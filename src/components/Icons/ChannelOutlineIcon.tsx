import * as React from 'react';

import { IconProps } from './Icon';

export const ChannelOutlineIcon = ({ width, color }: IconProps): JSX.Element => {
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
      <path d="m13.25 11c-.474 0-.916-.186-1.247-.523l-4.197-4.032c-.526-.533-.806-1.219-.806-1.945v-3.25c0-.689.561-1.25 1.25-1.25h3.25c.728 0 1.413.281 1.93.792l4.063 4.227c.321.316.507.759.507 1.231 0 .467-.182.907-.513 1.237l-3 3c-.329.331-.769.513-1.237.513z" />
      <path d="m22.25 4h-3c.43.56.69 1.26.74 2h2.01v12h-20v-12h3.24c-.16-.48-.24-.98-.24-1.5v-.5h-3.25c-.96 0-1.75.79-1.75 1.75v12.5c0 .96.79 1.75 1.75 1.75h8.25v2h-2c-.55 0-1 .45-1 1s.45 1 1 1h8c.55 0 1-.45 1-1s-.45-1-1-1h-2v-2h8.25c.96 0 1.75-.79 1.75-1.75v-12.5c0-.96-.79-1.75-1.75-1.75z" />
    </svg>
  );
};

import * as React from 'react';

import { IconProps } from './Icon';

export const CatalogFilledIcon = ({ width, color }: IconProps): JSX.Element => {
  const DEFAULT_WIDTH = '64';

  return (
    <svg
      width={width || DEFAULT_WIDTH}
      height={width || DEFAULT_WIDTH}
      fill={color}
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Layer_24">
        <path d="m4.934 10.732c0-3.197 2.601-5.799 5.799-5.799h14.376c-.47-1.688-2.001-2.933-3.839-2.933h-15.27c-2.21 0-4 1.79-4 4v15.27c0 1.838 1.245 3.369 2.934 3.838z" />
        <path d="m26.001 6.734h-15.269c-2.209 0-3.999 1.79-3.999 3.999v15.269c0 2.209 1.79 3.999 3.999 3.999h15.269c2.209-.001 3.999-1.791 3.999-4v-15.269c0-2.208-1.79-3.998-3.999-3.998zm-1.989 15.416c0 .922-.747 1.669-1.669 1.669h-7.952c-.922 0-1.669-.747-1.669-1.669v-4.856c0-.552.273-1.068.729-1.379l3.976-2.711c.567-.387 1.314-.387 1.881 0l3.976 2.711c.456.311.729.827.729 1.379v4.856z" />
      </g>
    </svg>
  );
};

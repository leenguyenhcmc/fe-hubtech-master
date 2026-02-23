import * as React from 'react';

import { IconProps } from './Icon';

export const StoreColorIcon = ({ width }: IconProps): JSX.Element => {
  const DEFAULT_WIDTH = '64';

  return (
    <svg
      width={width || DEFAULT_WIDTH}
      height={width || DEFAULT_WIDTH}
      clipRule="evenodd"
      fillRule="evenodd"
      strokeLinejoin="round"
      strokeMiterlimit="2"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        id="shop_&#xB7;_shopping_&#xB7;_market_&#xB7;_ecommerce_&#xB7;_online"
        data-name="shop &#xB7; shopping &#xB7; market &#xB7; ecommerce &#xB7; online"
      >
        <path d="m8 29h48v28h-48z" fill="#006df0" />
        <path d="m42 57h14v-14a14 14 0 0 1 -14 14z" fill="#005ece" />
        <path d="m52 29-4-8h-7l3 8z" fill="#ffd422" />
        <path d="m35 21h-6l-1 8h8z" fill="#ffd422" />
        <path d="m52 31a4 4 0 0 0 8 0v-2h-8z" fill="#bd0022" />
        <path d="m16 21h-7l-5 8h8z" fill="#ed1c24" />
        <path d="m36 29h8l-3-8h-6z" fill="#ed1c24" />
        <path d="m16 29h4l3-8h-7l-4 8z" fill="#ffd422" />
        <path d="m12 31v-2h-8v2a4 4 0 0 0 8 0z" fill="#bd0022" />
        <path d="m60 29-5-8h-7l4 8z" fill="#ed1c24" />
        <path d="m28 29 1-8h-6l-3 8z" fill="#ed1c24" />
        <path d="m16 29h-4v2a4 4 0 0 0 8 0v-2z" fill="#ebbf00" />
        <path d="m20 29v2a4 4 0 0 0 8 0v-2z" fill="#bd0022" />
        <path d="m28 29v2a4 4 0 0 0 8 0v-2z" fill="#ebbf00" />
        <path d="m36 29v2a4 4 0 0 0 8 0v-2z" fill="#bd0022" />
        <path d="m44 29v2a4 4 0 0 0 8 0v-2z" fill="#ebbf00" />
        <path d="m20 41a2 2 0 0 0 -2 2v14h14v-16z" fill="#ebbf00" />
        <path d="m44 41h-12v16h14v-14a2 2 0 0 0 -2-2z" fill="#ffcd00" />
        <path d="m32 57h14v-14a14 14 0 0 1 -14 14z" fill="#ebbf00" />
        <path d="m18 57h14v-14a14 14 0 0 1 -14 14z" fill="#ddb200" />
        <rect fill="#7ed63e" height="14" rx="2" width="34" x="15" y="3" />
        <path d="m37 17h10a2.006 2.006 0 0 0 2-2v-10a12.035 12.035 0 0 1 -12 12z" fill="#6ebb36" />
        <path d="m35 21h6v-4h-18v4h6z" fill="#006df0" />
        <path d="m59 57h-54a2 2 0 0 0 -2 2v2h58v-2a2 2 0 0 0 -2-2z" fill="#58595b" />
        <path d="m23 17h18v2h-18z" fill="#005ece" />
        <path d="m29 48a1 1 0 0 0 -1 1v1a1 1 0 0 0 2 0v-1a1 1 0 0 0 -1-1z" fill="#6d6e71" />
        <path d="m35 48a1 1 0 0 0 -1 1v1a1 1 0 0 0 2 0v-1a1 1 0 0 0 -1-1z" fill="#6d6e71" />
        <g fill="#f1f2f2">
          <path d="m25 12a3 3 0 0 0 -3-3 1 1 0 1 1 1-1 1 1 0 0 0 2 0 3 3 0 1 0 -3 3 1 1 0 1 1 -1 1 1 1 0 0 0 -2 0 3 3 0 0 0 6 0z" />
          <path d="m36 15a3 3 0 0 0 3-3v-4a3 3 0 0 0 -6 0v4a3 3 0 0 0 3 3zm-1-7a1 1 0 0 1 2 0v4a1 1 0 0 1 -2 0z" />
          <path d="m27 15a1 1 0 0 0 1-1v-3h2v3a1 1 0 0 0 2 0v-8a1 1 0 0 0 -2 0v3h-2v-3a1 1 0 0 0 -2 0v8a1 1 0 0 0 1 1z" />
          <path d="m41 15a1 1 0 0 0 1-1v-3h1a3 3 0 0 0 0-6h-2a1 1 0 0 0 -1 1v8a1 1 0 0 0 1 1zm1-8h1a1 1 0 0 1 0 2h-1z" />
        </g>
      </g>
    </svg>
  );
};

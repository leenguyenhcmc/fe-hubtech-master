import { IconProps } from 'farmhub-ui-core';
import * as React from 'react';

export const SettingFilledIcon = ({ width, color }: IconProps): JSX.Element => {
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
      <g clipPath="url(#clip0_102_17)">
        <path
          d="M105 241.2C162.891 241.2 210 194.091 210 136.2C210 78.3094 162.891 31.2 105 31.2C47.1094 31.2 0 78.3094 0 136.2C0 194.091 47.1094 241.2 105 241.2Z"
          fill="#FC9051"
        />
        <path
          d="M407 271.2C349.109 271.2 302 318.309 302 376.2C302 434.091 349.109 481.2 407 481.2C464.891 481.2 512 434.091 512 376.2C512 318.309 464.891 271.2 407 271.2Z"
          fill="#FC9051"
        />
        <path
          d="M437 211.2C478.35 211.2 512 177.55 512 136.2C512 94.85 478.35 61.2 437 61.2H217.144C231.55 82.6718 240 108.456 240 136.2C240 163.944 231.55 189.728 217.144 211.2H437Z"
          fill="#FB6107"
        />
        <path
          d="M75 301.2C33.65 301.2 0 334.85 0 376.2C0 417.55 33.65 451.2 75 451.2H294.856C280.45 429.728 272 403.944 272 376.2C272 348.456 280.45 322.672 294.856 301.2H75Z"
          fill="#FB6107"
        />
      </g>
      <defs>
        <clipPath id="clip0_102_17">
          <rect width="512" height="512" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

import { IconProps } from 'farmhub-ui-core';
import * as React from 'react';

export const CollaboratorFilledIcon = ({ width, color }: IconProps): JSX.Element => {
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
      <g clipPath="url(#clip0_102_38)">
        <path
          d="M451 210V290C451 312.062 433.062 330 411 330H400.109C384.812 420.656 305.953 490 211 490C202.156 490 195 482.844 195 474C195 465.156 202.156 458 211 458C299.219 458 371 386.219 371 298V202C371 113.781 299.219 42 211 42C122.781 42 51 113.781 51 202V314C51 322.844 43.8438 330 35 330H11C-11.0625 330 -29 312.062 -29 290V210C-29 187.938 -11.0625 170 11 170H21.8906C37.1875 79.3438 116.047 10 211 10C305.953 10 384.812 79.3438 400.109 170H411C433.062 170 451 187.938 451 210ZM211 74C140.422 74 83 131.422 83 202V282C83 352.578 140.422 410 211 410C281.578 410 339 352.578 339 282V202C339 131.422 281.578 74 211 74Z"
          fill="#4361EE"
        />
      </g>
      <defs>
        <clipPath id="clip0_102_38">
          <rect width="512" height="512" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

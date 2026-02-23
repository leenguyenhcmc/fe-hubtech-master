import { createGlobalStyle, css } from 'styled-components';

import { device } from './device';

/**
 * Global styles for the application
 */

export const uGradientColor = css`
  background-image: linear-gradient(to right, #39b54a, #46d159);
`;

export const uGradientBackground = css`
  background-image: linear-gradient(#ebf8ed, #f5fbf6);
`;

export const GlobalStyle = createGlobalStyle`
    :root {
        --doc-height: 100%;
    }

  /* width */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
    background: transparent !important;
  }

  /* Track */
  ::-webkit-scrollbar-track {
    border-radius: 10px;
    background-color: #F1F1F1;
  }

  /* Handle */
  ::-webkit-scrollbar-thumb {
    margin-left: 4px;
    background: #E1E1E1;
    border-radius: 10px;
    height: 3px;
    cursor: pointer;
  }

  /* Handle on hover */
  ::-webkit-scrollbar-thumb:hover {
    background: #E1E1E1;
  }

  html {
    box-sizing: border-box;
    scroll-behavior: instant;
    height: fill-available;
    height: -webkit-fill-available;    
  }

  *,
  *:before,
  *:after {
    box-sizing: inherit;

    ::-webkit-scrollbar {
      display: none !important;
    }

    @media ${device.md} {
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
        background: transparent !important;
        display: block !important;
      }
    }
  }

  body {
    margin 0px;
    font-family: ${p => p.theme.font.family} !important;
    color: ${p => p.theme.colors.text.primary};
    background-color: #FFF;
    background-image: none;

    min-height: 100vh;
    min-height: fill-available;
    min-height: -webkit-fill-available;
      height: var(--doc-height);

    ::-webkit-scrollbar {
      width: 6px;
      background: transparent !important;
      display: none;
    }
  }

  #root {
    position: relative;
    min-height: 100vh;
  }

  p, span {
    margin-bottom: 0;
    font-weight: ${p => p.theme.font.weight.bold} !important;
  }

  
  ul {
    margin: 0;
    padding: 0;
  }

  button:focus {
    outline: none;
  }

  .u-padding-horizontal {

  }

  .u-padding-horizontal-row {
    
  }

  .u-padding-horizontal-wrap {
   
  }

  .u-content {
    width: 100%;
    max-width: 1120px;

    padding: 18px;

    @media ${device.sm} {
      padding: 36px;
    }

    @media only screen and (min-width: 1156px) {
      padding: 0px;
    }
  }

  .u-content {
    width: 100%;
    max-width: 1120px;

    padding: 18px;

    @media ${device.sm} {
      padding: 36px;
    }

    @media only screen and (min-width: 1156px) {
      padding: 0px;
    }
  }

  .u-section {
    width: 100%;
    max-width: 1120px;

    padding: 32px 18px;

    @media ${device.sm} {
      padding: 36px;
    }

    @media only screen and (min-width: 1156px) {
      padding: 64px 0px;
    }
  }

  .u-heading {
    font-size: 36px !important;

    @media ${device.md} {
      font-size: 42px !important;
    }
  }

  .u-title {
    font-size: 24px !important;
    line-height: 36px;
    font-weight: ${props => props.theme.font.weight.extraBold} !important;

    @media ${device.md} {
      font-size: 28px !important;
      line-height: 38px;
      font-weight: ${props => props.theme.font.weight.extraBold} !important;
    }
  }

  .u-description {
    font-size: 13px !important;
    font-weight: 500;

    @media ${device.md} {
      font-size: 15px !important;
    }
  }

  .u-item {
    width: calc(100% / 2) !important;
    
    @media ${device.sm} {
      width: calc(100% / 2) !important;
    }
    @media ${device.md} {
      width: calc(100% / 3) !important;
    }
    @media ${device.lg} {
      width: calc(100% / 4) !important;
    }
  }

  .antd-row-reverse  {
    flex-direction: column-reverse !important;

    @media ${device.lg} {
      flex-direction: row !important;
    }
  }

  .ant-btn-primary {
    ${uGradientColor}

    border-width: 0px !important;
  }

  .main-btn {
    height: 42px !important;

    @media ${device.md} {
      height: 50px !important;
    }
  }

  .ant-btn-background-ghost {
    border-width: 1px !important;
  }

  .st0{display:none;fill:#231F20;}
	.st1{fill:#F79420;}
	.st2{fill:#0F9147;}
	.st3{fill:none;}
	.st4{fill:#2B2977;}
	.st5{fill:#FFFFFF;}
	.st6{fill:#231F20;}
	.st7{fill:#FFFFFF;stroke:#6D6E70;stroke-width:0.9085;stroke-miterlimit:10;stroke-dasharray:10.9022;}
	.st8{fill:none;stroke:#6D6E70;stroke-miterlimit:10;}
	.st9{fill:none;stroke:#6D6E70;stroke-miterlimit:10;stroke-dasharray:11.9934,11.9934;}
	.st10{fill:#FFFFFF;stroke:#231F20;stroke-width:0.2557;stroke-miterlimit:10;}
	.st11{fill:none;stroke:#231F20;stroke-width:0.5;stroke-miterlimit:10;}
	.st12{fill:none;stroke:#000000;stroke-miterlimit:10;}
	.st13{fill:#B74226;}
`;

export const uBackground = css`
  position: relative;
  &::before {
    content: ' ';
    width: 100%;
    height: 100%;
    background: #f8f8f8;
    position: absolute;
    top: 0;
    left: 0;
    x-index: 1;
  }
`;

export const overlay = css`
  ::-webkit-scrollbar {
    width: 8px;
    cursor: pointer;
  }

  /* Track */
  ::-webkit-scrollbar-track {
    background: none !important;
  }

  /* Handle */
  ::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background: none !important;
  }

  /* Handle on hover */
  ::-webkit-scrollbar-thumb:hover {
    background: none;
    background: #8c8c8c !important;
    width: 8px;
  }

  &:hover {
    ::-webkit-scrollbar-thumb {
      background: #cccccc !important;
    }
  }
`;

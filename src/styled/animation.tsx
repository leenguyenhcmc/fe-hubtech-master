import { keyframes } from 'styled-components';

export const fadeInUpWithBounce = keyframes`
  0% {
    opacity: 0;
    transform: translateY(100%);
  }
  70% {
    opacity: 1;
    transform: translateY(-5%);
  }
  100% {
    opacity: 1;
     transform: translateY(0%);
  }
`;

export const fadeInLeft = keyframes`
  0% {
    opacity: 0;
    transform: translateX(-5%);
  }
  100% {
    transform: translateX(0%);
  }
`;

export const fadeInRight = keyframes`
  0% {
    opacity: 0;
    transform: translateX(5%);
  }
  100% {
    opacity: 1;
    transform: translateX(0%);
  }
`;

export const fadeInRight2 = keyframes`
  0% {
    opacity: 0;
    transform: translateX(5%);
  }
  20% {
    opacity: 0;
    transform: translateX(5%);
  }
  100% {
    opacity: 1;
    transform: translateX(0%);
  }
`;

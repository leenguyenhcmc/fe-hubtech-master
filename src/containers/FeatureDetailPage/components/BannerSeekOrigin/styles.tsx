import styled, { keyframes } from 'styled-components';

const scale = keyframes`
  0% {
    transform: scale(0);
  }
  100% {
    transform: scale(1);
  }
`;

const rotateAnimation = keyframes`
0% {transform:perspective(1800px) rotateY(0deg);}
25% {transform: perspective(1800px) rotateY(5deg);}
50% {transform: perspective(1800px) rotateY(0deg);}
75% {transform: perspective(1800px) rotateY(-15deg);}
100% {transform: perspective(1800px) rotateY(00deg);}
`;

export const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;

  transform: perspective(1800px) rotateY(0deg);

  // animation: ${rotateAnimation} 10s ease-in-out infinite;
`;

export const Content = styled.div`
  width: calc(100% + 60px);

  position: absolute;
  top: 0px;
  left: 60px;

  transform: translate(0px, -50%);
`;

export const Image = styled.img`
  width: 100%;
`;

export const Node = styled.div<{
  size: string;
  border: string;
  left: string;
  top: string;
  delay: string;
  background: string;
}>`
  width: ${props => props.size};
  height: ${props => props.size};
  background: #ffffff;

  border-radius: 50%;
  border: ${props => props.border} solid #ffffff;

  box-shadow: 0px 12px 25px rgba(0, 0, 0, 0.1);

  position: absolute;
  left: ${props => props.left};
  top: ${props => props.top};

  transform-origin: center;
  transform: scale(0);

  animation: ${scale} 0.4s ease-in-out forwards;
  animation-delay: ${props => props.delay};

  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: ${props => props.size};
    height: ${props => props.size};
    object-fit: contain !important;
  }
`;

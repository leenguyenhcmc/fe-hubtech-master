import styled from 'styled-components';

export const Wrapper = styled.div<{ arrow: string; color: string; isLastChild: boolean }>`
  width: 136px;
  height: 136px;

  padding: 8px;

  border: 2px solid ${props => props.color};

  border-radius: 12px;

  position: relative;

  svg {
    width: 36px;
    height: 36px;

    rect,
    path {
      fill: ${props => props.color};
    }
  }

  ${props => {
    switch (props.arrow) {
      case 'right':
        return `
        &::before {
          content: ' ';
          width: 0;
          height: 0;
          border-top: 14px solid transparent;
          border-bottom: 14px solid transparent;
      
          border-right: 14px solid ${props.color};
      
          position: absolute;
          top: 50%;
          left: 0;
      
          transform: translate(-100%, -50%);
        }
      `;

      case 'left':
        return `
        &::before {
          content: ' ';
          width: 0;
          height: 0;
          border-top: 14px solid transparent;
          border-bottom: 14px solid transparent;
      
          border-left: 14px solid ${props.color};
      
          position: absolute;
          top: 50%;
          right: 0;
      
          transform: translate(100%, -50%);
        }
      `;

      case 'down':
        return `
        &::before {
          content: ' ';
          width: 0;
          height: 0;
          border-left: 14px solid transparent;
          border-right: 14px solid transparent;
        
          border-top: 14px solid ${props.color};
      
          position: absolute;
          bottom: 0;
          left: 50%;
      
          transform: translate(-50%, 100%);
        }
      `;

      default:
        return `
        &::before {
          content: ' ';
          width: 0;
          height: 0;
          border-top: 14px solid transparent;
          border-bottom: 14px solid transparent;
      
          border-left: 14px solid ${props.color};
      
          position: absolute;
          top: 50%;
          right: 0;
      
          transform: translate(100%, -50%);
        }`;
    }
  }}

  ${props =>
    props.isLastChild &&
    `
  &::before {
    display: none;
  }
  `}
`;

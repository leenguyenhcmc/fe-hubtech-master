import styled from 'styled-components';

const backgroundDotted = require('@src/assets/background/bg_with_dotted.png');

export const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  background-image: url(${backgroundDotted});
  background-repeat: no-repeat;
  background-size: 480px 480px;
  background-position: center;
`;

import styled from 'styled-components';

export const Wrapper = styled.div<{ active: boolean }>`
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 12px;

  cursor: pointer;

  transition: all 0.4s;

  opacity: ${props => (props.active ? '1' : ' 0.8')};

  &:hover {
    opacity: 1;
  }
`;

export const Image = styled.img`
  width: 100%;
  max-width: 180px;
  height: 120px;
  object-fit: contain;
`;

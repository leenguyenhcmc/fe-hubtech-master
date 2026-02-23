import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 18px;

  border-radius: 12px;
  border: 1px solid #d9d9d9;

  cursor: pointer;

  transition: all 0.4s;

  &:hover {
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;

  border-radius: 12px;
  border: 4px solid ${props => props.theme.colors.primary.main};

  padding: 12px;
`;

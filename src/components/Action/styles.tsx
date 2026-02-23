import styled from 'styled-components';

export const A = styled.a<{
  width?: string;
  height?: string;
}>`
  width: ${p => p.width || 'fit-content'};
  height: ${p => p.height || 'auto'};

  padding: 0 0 !important;
  border: none;
  border-radius: 0;
  font-size: ${props => props.theme.font.size.xs};

  span {
    font-size: ${props => props.theme.font.size.xs};
  }

  &:hover {
    span {
      color: ${p => p.theme.colors.primary.main};
    }
  }
`;

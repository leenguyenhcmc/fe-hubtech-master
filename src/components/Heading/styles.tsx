import styled from 'styled-components';

export const Wrapper = styled.div`
  text-align: center;
  .title {
    margin-bottom: 1.6rem;
    color: #002b06;
    font-weight: 700;
  }

  .description {
    max-width: 63rem;
    margin: 0 auto 4.8rem;
  }
  &.light {
    .title,
    .description {
      color: ${props => props.theme.colors.white};
    }
  }
`;

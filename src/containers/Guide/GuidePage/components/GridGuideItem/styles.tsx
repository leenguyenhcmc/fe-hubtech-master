import styled from 'styled-components';

export const BenefitCardWrapper = styled.div`
  width: 100%;
  height: 100%;

  border-radius: 12px;
  padding: 18px;
  background: #fff;

  border: 1px solid #d9d9d9;

  position: relative;
  transition: box-shadow 0.3s;
  overflow: hidden;

  cursor: pointer;

  .benefit-card-bg {
    width: 84px;
    height: 84px;

    border-radius: 50%;

    position: absolute;
    left: 50%;
  }

  &:hover {
    box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.1);
  }
`;

export const IconWrapper = styled.div`
  width: 42px;
  height: 42px;
  display: flex;
  justify-content: center;
  align-items: center;
  svg {
    width: 24px;
    height: 24px;

    path {
      fill: ${props => props.theme.colors.primary.main};
    }
  }
`;

import styled from 'styled-components';

export const Wrapper = styled.div`
  position: relative;
  width: 38.4rem;
  height: 100%;
  background: #ffffff;
  box-shadow: 0rem 0rem 2.4rem rgba(0, 0, 0, 0.05);
  border-radius: 1.2rem;
  padding: 5.2rem 2.4rem 2.4rem;
  margin-top: 4.8rem;

  .title {
    color: #595959;
    font-weight: 700;
    font-size: 2rem;
    line-height: 2.7rem;
    margin-bottom: 1.4rem;
  }

  .icon {
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 6.4rem;
    height: 6.4rem;
    border-radius: 50%;
    flex-shrink: 0;
    background: #39b54a;
    top: -3.2rem;
    left: 2.4rem;
  }
`;

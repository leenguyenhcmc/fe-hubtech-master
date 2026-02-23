import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  background: #ffffff;
  border-radius: 24px;

  padding: 36px;

  display: flex;
  flex-direction: column;
  align-items: center;

  box-shadow: 0px 12px 25px rgba(0, 0, 0, 0.05);

  transition: all 0.4s;

  cursor: pointer;

  &:hover {
    box-shadow: 0px 12px 25px rgba(0, 0, 0, 0.1);
  }
`;

export const Branch = styled.div`
  width: 100px;
  height: 100px;
  background: #ffffff;

  padding: 8px;

  border: 2px solid #ffffff;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 50px;

  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;

    object-fit: cover;
  }
`;

export const Avatar = styled.img`
  width: 48px;
  height: 48px;

  border-radius: 50%;

  object-fit: cover;
`;

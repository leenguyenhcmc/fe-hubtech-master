import styled from 'styled-components';

export const Wrapper = styled.div<{ color: string }>`
  width: 84px;
  height: 420px;
  background: ${props => props.color};

  display: flex;
  justify-content: flex-start;

  transition: all 0.2s;

  overflow: hidden;
`;

export const Head = styled.div`
  width: 84px;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  .title {
    display: block;
    transform: rotate(-90deg);
    text-wrap: nowrap;
    letter-spacing: 2px;
  }
`;

export const Content = styled.div`
  width: 784px;
  flex-shrink: 0;

  padding: 36px 36px 36px 0px;

  overflow: hidden;

  .ant-col {
    height: 100%;
  }
`;

export const AvatarWrapper = styled.div`
  width: fit-content;
  height: fit-content;

  border: 1px solid #ffffff;

  border-radius: 50%;
`;

export const ImageWrapper = styled.div`
  width: 100%;
  height: 100%;

  padding: 12px;

  border: 1px solid #ffffff;

  border-radius: 12px;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;

  object-fit: cover;

  border-radius: 12px;
`;

export const PrevButton = styled.div`
  width: 42px;
  height: 42px;
  background: rgba(0, 0, 0, 0.1);

  border-radius: 50%;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 1;
  transition: background 0.4s;

  &:hover {
    background: rgba(0, 0, 0, 0.2);
  }

  svg {
    width: 14px;
    height: 14px;

    path {
      fill: #ffffff;
    }
  }
`;

export const NextButton = styled.div`
  width: 42px;
  height: 42px;
  background: rgba(0, 0, 0, 0.1);

  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  transition: background 0.4s;

  z-index: 1;

  &:hover {
    background: rgba(0, 0, 0, 0.2);
  }

  svg {
    width: 14px;
    height: 14px;

    path {
      fill: #ffffff;
    }
  }
`;

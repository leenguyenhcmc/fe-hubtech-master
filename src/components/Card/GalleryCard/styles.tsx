import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  aspect-ratio: 4 / 3;

  border-radius: 12px;

  display: flex;
  flex-direction: column;
  cursor: pointer;

  overflow: hidden;

  position: relative;

  .ant-skeleton {
    height: 100%;
  }

  &:hover {
    .action {
      opacity: 1;
    }
  }
`;

export const ActionWrapper = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  background-color: rgba(0, 0, 0, 0.75);
  opacity: 0;
  top: 0px;
  transition: 0.4s all;
`;

export const GalleryInfo = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0px;
  top: 0px;
  background-image: linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.8));
  color: #fff;

  transition: all 0.4s;

  &:hover {
    background-image: linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.9));
  }
`;

export const PlayIconWrapper = styled.div`
  width: fit-content;
  position: absolute;

  top: 50%;
  left: 50%;

  transform: translate(-50%, -50%);
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

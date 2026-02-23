import styled from 'styled-components';

export const Wrapper = styled.div<{ color: string }>`
  width: 100%;
  background: ${props => props.color};
  padding: 18px;

  border-radius: 12px;

  display: flex;
  justify-content: flex-start;
`;

export const AvatarWrapper = styled.div`
  width: fit-content;
  height: fit-content;

  border: 1px solid #ffffff;

  border-radius: 50%;
`;

export const ImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 1 / 1;

  border: 1px solid #ffffff;
  border-radius: 12px;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;

  object-fit: cover;

  border-radius: 12px;
`;

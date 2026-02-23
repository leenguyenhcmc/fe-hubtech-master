import { Text } from 'farmhub-ui-core';
import styled from 'styled-components';

export const Wrapper = styled.div<{ isNew?: boolean }>`
  height: 100%;
  min-height: 184px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  cursor: pointer;

  background: #ffffff;

  transition: all 0.4s;

  position: relative;

  overflow: hidden;

  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.05);

  ${p =>
    p.isNew
      ? `
    &::after {
      content: 'New';
      width: 64px;
      height: 64px;
      background: #ffb800;
  
      display: flex;
      align-items: flex-end;
      justify-content: center;
  
      color: #ffffff;
  
      font-size: 12px;
  
      position: absolute;
      top: -32px;
      right: -32px;
  
      transform: rotate(45deg);
    }
    `
      : ``}

  &:hover {
    box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.1);
  }
`;

export const Title = styled(Text)`
  line-height: 24px;
`;

export const Thumbnail = styled.div`
  position: relative;

  > span {
    position: static !important;
  }

  span:nth-of-type(1) {
    width: 100% !important;
    height: 100% !important;
  }
`;

export const Content = styled.div`
  padding: 24px;
`;

export const Line = styled.div`
  width: 1px;
  height: 18px;
  background: #c4c4c4;
  margin: 4px 0px;
`;

export const TypeBlog = styled.div<{ color: string }>`
  min-width: 120px;
  height: 36px;

  padding: 0px 18px;

  background: ${props => props.color};

  border-radius: 999px;
  color: #ffffff;

  display: flex;
  align-items: center;
  justify-content: center;

  position: absolute;
  bottom: 12px;
  left: 12px;
`;

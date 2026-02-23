import * as React from 'react';

const viewportContext = React.createContext({});

const ViewportProvider = ({ children }: { children: React.ReactNode }): JSX.Element => {
  const [width, setWidth] = React.useState(1200);
  const [height, setHeight] = React.useState(0);

  const handleWindowResize = () => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  };

  React.useEffect(() => {
    window.addEventListener('resize', handleWindowResize);
    return () => window.removeEventListener('resize', handleWindowResize);
  }, []);

  return <viewportContext.Provider value={{ width, height }}>{children}</viewportContext.Provider>;
};

export default ViewportProvider;

type ContextType = {
  width: number;
  height: number;
};

export const useViewport = (): ContextType => {
  const { width, height } = React.useContext(viewportContext) as ContextType;
  return { width, height };
};

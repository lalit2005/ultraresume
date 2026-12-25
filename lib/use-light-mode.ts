import { useColorMode } from '@chakra-ui/react';
import { useEffect } from 'react';

// Public resumes are always shown in light mode
export const useLightMode = () => {
  const { colorMode, setColorMode } = useColorMode();
  useEffect(() => {
    if (colorMode === 'dark') setColorMode('light');
  }, [colorMode, setColorMode]);
};

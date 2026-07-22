import { createContext, useState, useMemo } from 'react';
import { createTheme } from '@mui/material/styles';

export const tokens = (mode) => ({
  ...(mode === "dark" ? darkColorScheme : lightColorScheme),
});

const darkColorScheme = {
  primary: { main: '#1976d2',},
  background: { default: '#121212' },
  text: { primary: '#ffffff' },
  // more colors
};
const lightColorScheme = {
  primary: { main: '#d4d4d4' },
  background: { default: '#ffffff' },
  text: { primary: '#000000' },
  // more colors
};

export const themeSettings = (mode) => {
  const colors = tokens(mode);
  return createTheme({
    palette: {
      mode,
      primary: {
        main: colors.primary.main,
      },
      background: {
        default: colors.background.default,
      },
      text: {
        primary: colors.text.primary,
      },
    },
  });
};

// context for color mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState('dark'); // Default theme
  const colorMode = useMemo(() => ({
    toggleColorMode: () => {
      setMode(prevMode => prevMode === 'light' ? 'dark' : 'light');
    }
  }), []);
  const theme = useMemo(() => themeSettings(mode), [mode]);
  return [theme, colorMode];
};
import { CSSProperties } from 'react';

export interface BaseComponentProps {
  className?: string;
  style?: CSSProperties;
}

export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    error: string;
    warning: string;
    text: {
      primary: string;
      secondary: string;
      disabled: string;
    };
    background: {
      default: string;
      paper: string;
    };
    border: {
      default: string;
      focus: string;
    };
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  typography: {
    fontFamily: string;
    fontSize: {
      sm: string;
      md: string;
      lg: string;
    };
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
  };
}

export interface ThemeContextType {
  theme: Theme;
  setTheme?: (theme: Theme) => void;
}


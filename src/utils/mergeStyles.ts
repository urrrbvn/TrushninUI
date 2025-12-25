import { CSSProperties } from 'react';

export const mergeStyles = (
  defaultStyles: CSSProperties,
  customStyles?: CSSProperties
): CSSProperties => {
  if (!customStyles) {
    return defaultStyles;
  }
  return { ...defaultStyles, ...customStyles };
};


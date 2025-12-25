import React from 'react';
import { BaseComponentProps } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { mergeStyles } from '../../utils/mergeStyles';

export interface IconButtonProps extends BaseComponentProps {
  children: React.ReactNode;
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  color?: 'primary' | 'secondary' | 'default';
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  size = 'medium',
  disabled = false,
  onClick,
  type = 'button',
  color = 'default',
  className = '',
  style,
}) => {
  const { theme } = useTheme();

  const getSizeStyles = (): React.CSSProperties => {
    const sizeMap: Record<string, React.CSSProperties> = {
      small: {
        width: '32px',
        height: '32px',
        padding: theme.spacing.xs,
      },
      medium: {
        width: '40px',
        height: '40px',
        padding: theme.spacing.sm,
      },
      large: {
        width: '48px',
        height: '48px',
        padding: theme.spacing.md,
      },
    };
    return sizeMap[size];
  };

  const getColorStyles = (): React.CSSProperties => {
    const colorMap: Record<string, React.CSSProperties> = {
      primary: {
        color: theme.colors.primary,
      },
      secondary: {
        color: theme.colors.secondary,
      },
      default: {
        color: theme.colors.text.primary,
      },
    };
    return colorMap[color];
  };

  const baseStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    borderRadius: '50%',
    backgroundColor: 'transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease-in-out',
    outline: 'none',
    ...getSizeStyles(),
    ...getColorStyles(),
    opacity: disabled ? 0.5 : 1,
  };

  const iconButtonStyles = mergeStyles(baseStyles, style);

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      e.currentTarget.style.backgroundColor = theme.colors.background.paper;
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      e.currentTarget.style.backgroundColor = 'transparent';
    }
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={className}
      style={iconButtonStyles}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
};


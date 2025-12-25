import React from 'react';
import { BaseComponentProps } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { mergeStyles } from '../../utils/mergeStyles';

export interface ButtonProps extends BaseComponentProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outlined' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  type = 'button',
  fullWidth = false,
  className = '',
  style,
}) => {
  const { theme } = useTheme();

  const getVariantStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      fontFamily: theme.typography.fontFamily,
      fontSize: theme.typography.fontSize.md,
      fontWeight: 500,
      border: 'none',
      borderRadius: theme.borderRadius.md,
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'all 0.2s ease-in-out',
      outline: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: fullWidth ? '100%' : 'auto',
    };

    const sizeStyles: Record<string, React.CSSProperties> = {
      small: {
        padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
        fontSize: theme.typography.fontSize.sm,
      },
      medium: {
        padding: `${theme.spacing.sm} ${theme.spacing.md}`,
        fontSize: theme.typography.fontSize.md,
      },
      large: {
        padding: `${theme.spacing.md} ${theme.spacing.lg}`,
        fontSize: theme.typography.fontSize.lg,
      },
    };

    const variantStyles: Record<string, React.CSSProperties> = {
      primary: {
        backgroundColor: disabled ? theme.colors.text.disabled : theme.colors.primary,
        color: '#ffffff',
      },
      secondary: {
        backgroundColor: disabled ? theme.colors.text.disabled : theme.colors.secondary,
        color: '#ffffff',
      },
      outlined: {
        backgroundColor: 'transparent',
        color: disabled ? theme.colors.text.disabled : theme.colors.primary,
        border: `1px solid ${disabled ? theme.colors.text.disabled : theme.colors.primary}`,
      },
      text: {
        backgroundColor: 'transparent',
        color: disabled ? theme.colors.text.disabled : theme.colors.primary,
      },
    };

    return {
      ...baseStyles,
      ...sizeStyles[size],
      ...variantStyles[variant],
      opacity: disabled ? 0.6 : 1,
    };
  };

  const buttonStyles = mergeStyles(getVariantStyles(), style);

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && variant !== 'text') {
      e.currentTarget.style.opacity = '0.8';
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      e.currentTarget.style.opacity = '1';
    }
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={className}
      style={buttonStyles}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
};


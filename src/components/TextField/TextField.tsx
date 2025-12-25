import React, { useState } from 'react';
import { BaseComponentProps } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { mergeStyles } from '../../utils/mergeStyles';

export interface TextFieldProps extends BaseComponentProps {
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url';
  fullWidth?: boolean;
  required?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  name?: string;
  id?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  placeholder,
  value,
  defaultValue,
  disabled = false,
  error = false,
  helperText,
  type = 'text',
  fullWidth = false,
  required = false,
  onChange,
  onFocus,
  onBlur,
  name,
  id,
  className = '',
  style,
}) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue || '');

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    width: fullWidth ? '100%' : 'auto',
    fontFamily: theme.typography.fontFamily,
  };

  const labelStyles: React.CSSProperties = {
    fontSize: theme.typography.fontSize.sm,
    color: error ? theme.colors.error : theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
    fontWeight: 500,
  };

  const inputStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily,
    fontSize: theme.typography.fontSize.md,
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    border: `1px solid ${error ? theme.colors.error : isFocused ? theme.colors.border.focus : theme.colors.border.default}`,
    borderRadius: theme.borderRadius.sm,
    outline: 'none',
    transition: 'border-color 0.2s ease-in-out',
    backgroundColor: disabled ? theme.colors.background.paper : theme.colors.background.default,
    color: disabled ? theme.colors.text.disabled : theme.colors.text.primary,
    cursor: disabled ? 'not-allowed' : 'text',
    width: '100%',
    boxSizing: 'border-box',
  };

  const helperTextStyles: React.CSSProperties = {
    fontSize: theme.typography.fontSize.sm,
    color: error ? theme.colors.error : theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
    minHeight: '20px',
  };

  const inputStylesMerged = mergeStyles(inputStyles, style);

  return (
    <div style={containerStyles} className={className}>
      {label && (
        <label style={labelStyles} htmlFor={id}>
          {label}
          {required && <span style={{ color: theme.colors.error }}> *</span>}
        </label>
      )}
      <input
        id={id}
        name={name}
        type={type}
        value={currentValue}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={inputStylesMerged}
      />
      {helperText && <div style={helperTextStyles}>{helperText}</div>}
    </div>
  );
};


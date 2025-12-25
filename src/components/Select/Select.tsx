import React, { useState, useRef, useEffect } from 'react';
import { BaseComponentProps } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { mergeStyles } from '../../utils/mergeStyles';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends BaseComponentProps {
  label?: string;
  options: SelectOption[];
  value?: string | number;
  defaultValue?: string | number;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  required?: boolean;
  placeholder?: string;
  onChange?: (value: string | number) => void;
  name?: string;
  id?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  defaultValue,
  disabled = false,
  error = false,
  helperText,
  fullWidth = false,
  required = false,
  placeholder = 'Выберите значение',
  onChange,
  name,
  id,
  className = '',
  style,
}) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState<string | number | undefined>(defaultValue);
  const selectRef = useRef<HTMLDivElement>(null);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const selectedOption = options.find((opt) => opt.value === currentValue);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string | number) => {
    if (!isControlled) {
      setInternalValue(optionValue);
    }
    onChange?.(optionValue);
    setIsOpen(false);
    setIsFocused(false);
  };

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
      setIsFocused(!isFocused);
    }
  };

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    width: fullWidth ? '100%' : 'auto',
    fontFamily: theme.typography.fontFamily,
    position: 'relative',
  };

  const labelStyles: React.CSSProperties = {
    fontSize: theme.typography.fontSize.sm,
    color: error ? theme.colors.error : theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
    fontWeight: 500,
  };

  const selectButtonStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily,
    fontSize: theme.typography.fontSize.md,
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    border: `1px solid ${error ? theme.colors.error : isFocused ? theme.colors.border.focus : theme.colors.border.default}`,
    borderRadius: theme.borderRadius.sm,
    outline: 'none',
    transition: 'border-color 0.2s ease-in-out',
    backgroundColor: disabled ? theme.colors.background.paper : theme.colors.background.default,
    color: disabled ? theme.colors.text.disabled : selectedOption ? theme.colors.text.primary : theme.colors.text.secondary,
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    textAlign: 'left',
  };

  const dropdownStyles: React.CSSProperties = {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: theme.spacing.xs,
    backgroundColor: theme.colors.background.default,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.sm,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    zIndex: 1000,
    maxHeight: '200px',
    overflowY: 'auto',
    display: isOpen ? 'block' : 'none',
  };

  const optionStyles: React.CSSProperties = {
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    cursor: 'pointer',
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
    transition: 'background-color 0.2s ease-in-out',
  };

  const optionHoverStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.paper,
  };

  const optionDisabledStyles: React.CSSProperties = {
    opacity: 0.5,
    cursor: 'not-allowed',
  };

  const optionSelectedStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.paper,
    color: theme.colors.primary,
    fontWeight: 500,
  };

  const arrowStyles: React.CSSProperties = {
    width: 0,
    height: 0,
    borderLeft: '5px solid transparent',
    borderRight: '5px solid transparent',
    borderTop: `5px solid ${theme.colors.text.secondary}`,
    transition: 'transform 0.2s ease-in-out',
    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
    marginLeft: theme.spacing.sm,
  };

  const helperTextStyles: React.CSSProperties = {
    fontSize: theme.typography.fontSize.sm,
    color: error ? theme.colors.error : theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
    minHeight: '20px',
  };

  const selectButtonStylesMerged = mergeStyles(selectButtonStyles, style);

  return (
    <div style={containerStyles} className={className} ref={selectRef}>
      {label && (
        <label style={labelStyles} htmlFor={id}>
          {label}
          {required && <span style={{ color: theme.colors.error }}> *</span>}
        </label>
      )}
      <button
        id={id}
        name={name}
        type="button"
        disabled={disabled}
        onClick={handleToggle}
        style={selectButtonStylesMerged}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <span style={arrowStyles} />
      </button>
      {isOpen && (
        <div style={dropdownStyles}>
          {options.map((option) => {
            const isSelected = option.value === currentValue;
            const isDisabled = option.disabled || false;
            const optionStyle = {
              ...optionStyles,
              ...(isSelected ? optionSelectedStyles : {}),
              ...(isDisabled ? optionDisabledStyles : {}),
            };

            return (
              <div
                key={option.value}
                style={optionStyle}
                onClick={() => !isDisabled && handleSelect(option.value)}
                onMouseEnter={(e) => {
                  if (!isDisabled) {
                    Object.assign(e.currentTarget.style, optionHoverStyles);
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isDisabled) {
                    e.currentTarget.style.backgroundColor = isSelected
                      ? optionSelectedStyles.backgroundColor || 'transparent'
                      : 'transparent';
                  }
                }}
              >
                {option.label}
              </div>
            );
          })}
        </div>
      )}
      {helperText && <div style={helperTextStyles}>{helperText}</div>}
    </div>
  );
};


# TrushninUI - Документация по API компонентов

## Общие свойства

Все компоненты поддерживают следующие базовые свойства:

- `className?: string` - Кастомный CSS класс
- `style?: React.CSSProperties` - Кастомные inline стили

---

## Button

Кнопка с различными вариантами отображения.

### Props

| Свойство | Тип | По умолчанию | Описание |
|----------|-----|--------------|----------|
| `children` | `React.ReactNode` | - | Содержимое кнопки (обязательно) |
| `variant` | `'primary' \| 'secondary' \| 'outlined' \| 'text'` | `'primary'` | Вариант стиля кнопки |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Размер кнопки |
| `disabled` | `boolean` | `false` | Отключена ли кнопка |
| `onClick` | `(event: React.MouseEvent<HTMLButtonElement>) => void` | - | Обработчик клика |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Тип кнопки |
| `fullWidth` | `boolean` | `false` | Занимает ли кнопка всю ширину контейнера |
| `className` | `string` | - | Кастомный CSS класс |
| `style` | `React.CSSProperties` | - | Кастомные inline стили |

### Примеры использования

```tsx
// Базовая кнопка
<Button onClick={() => console.log('Clicked')}>
  Нажми меня
</Button>

// Кнопка с вариантом
<Button variant="secondary" size="large">
  Большая кнопка
</Button>

// Отключенная кнопка
<Button disabled>Неактивна</Button>

// Кнопка на всю ширину
<Button fullWidth variant="outlined">
  Широкая кнопка
</Button>

// Кнопка с кастомными стилями
<Button 
  style={{ backgroundColor: 'purple' }}
  onClick={handleClick}
>
  Кастомная кнопка
</Button>
```

---

## IconButton

Кнопка для отображения иконок.

### Props

| Свойство | Тип | По умолчанию | Описание |
|----------|-----|--------------|----------|
| `children` | `React.ReactNode` | - | Иконка (обязательно) |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Размер кнопки |
| `disabled` | `boolean` | `false` | Отключена ли кнопка |
| `onClick` | `(event: React.MouseEvent<HTMLButtonElement>) => void` | - | Обработчик клика |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Тип кнопки |
| `color` | `'primary' \| 'secondary' \| 'default'` | `'default'` | Цвет иконки |
| `className` | `string` | - | Кастомный CSS класс |
| `style` | `React.CSSProperties` | - | Кастомные inline стили |

### Примеры использования

```tsx
// Базовая кнопка с иконкой
<IconButton onClick={() => console.log('Clicked')}>
  <span>★</span>
</IconButton>

// Кнопка с размером и цветом
<IconButton size="large" color="primary">
  <span>❤️</span>
</IconButton>

// Отключенная кнопка
<IconButton disabled>
  <span>🔒</span>
</IconButton>

// Кнопка с кастомными стилями
<IconButton 
  style={{ borderRadius: '8px' }}
  onClick={handleClick}
>
  <span>🎨</span>
</IconButton>
```

---

## TextField

Поле ввода текста с поддержкой различных типов.

### Props

| Свойство | Тип | По умолчанию | Описание |
|----------|-----|--------------|----------|
| `label` | `string` | - | Метка поля |
| `placeholder` | `string` | - | Подсказка в поле |
| `value` | `string` | - | Контролируемое значение |
| `defaultValue` | `string` | - | Начальное значение (неконтролируемый режим) |
| `disabled` | `boolean` | `false` | Отключено ли поле |
| `error` | `boolean` | `false` | Есть ли ошибка |
| `helperText` | `string` | - | Текст подсказки/ошибки под полем |
| `type` | `'text' \| 'password' \| 'email' \| 'number' \| 'tel' \| 'url'` | `'text'` | Тип поля |
| `fullWidth` | `boolean` | `false` | Занимает ли поле всю ширину |
| `required` | `boolean` | `false` | Обязательное ли поле |
| `onChange` | `(event: React.ChangeEvent<HTMLInputElement>) => void` | - | Обработчик изменения |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | - | Обработчик фокуса |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | - | Обработчик потери фокуса |
| `name` | `string` | - | Имя поля (для форм) |
| `id` | `string` | - | ID поля |
| `className` | `string` | - | Кастомный CSS класс |
| `style` | `React.CSSProperties` | - | Кастомные inline стили |

### Примеры использования

```tsx
// Базовое поле
<TextField 
  label="Имя"
  placeholder="Введите ваше имя"
  onChange={(e) => console.log(e.target.value)}
/>

// Контролируемое поле
<TextField 
  label="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

// Поле с ошибкой
<TextField 
  label="Пароль"
  type="password"
  error
  helperText="Пароль должен содержать минимум 8 символов"
/>

// Обязательное поле
<TextField 
  label="Телефон"
  type="tel"
  required
  fullWidth
/>

// Отключенное поле
<TextField 
  label="Только для чтения"
  value="Нельзя изменить"
  disabled
/>

// Поле с кастомными стилями
<TextField 
  label="Кастомное поле"
  style={{ borderColor: 'purple' }}
  onChange={handleChange}
/>
```

---

## Select

Выпадающий список для выбора значения.

### Props

| Свойство | Тип | По умолчанию | Описание |
|----------|-----|--------------|----------|
| `label` | `string` | - | Метка поля |
| `options` | `SelectOption[]` | - | Массив опций (обязательно) |
| `value` | `string \| number` | - | Контролируемое значение |
| `defaultValue` | `string \| number` | - | Начальное значение (неконтролируемый режим) |
| `disabled` | `boolean` | `false` | Отключено ли поле |
| `error` | `boolean` | `false` | Есть ли ошибка |
| `helperText` | `string` | - | Текст подсказки/ошибки под полем |
| `fullWidth` | `boolean` | `false` | Занимает ли поле всю ширину |
| `required` | `boolean` | `false` | Обязательное ли поле |
| `placeholder` | `string` | `'Выберите значение'` | Подсказка когда ничего не выбрано |
| `onChange` | `(value: string \| number) => void` | - | Обработчик изменения значения |
| `name` | `string` | - | Имя поля (для форм) |
| `id` | `string` | - | ID поля |
| `className` | `string` | - | Кастомный CSS класс |
| `style` | `React.CSSProperties` | - | Кастомные inline стили |

### SelectOption

```typescript
interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}
```

### Примеры использования

```tsx
// Базовый селект
const options = [
  { value: '1', label: 'Опция 1' },
  { value: '2', label: 'Опция 2' },
  { value: '3', label: 'Опция 3' },
];

<Select 
  label="Выберите опцию"
  options={options}
  onChange={(value) => console.log(value)}
/>

// Контролируемый селект
<Select 
  label="Город"
  options={cities}
  value={selectedCity}
  onChange={setSelectedCity}
/>

// Селект с ошибкой
<Select 
  label="Страна"
  options={countries}
  error
  helperText="Пожалуйста, выберите страну"
/>

// Обязательный селект
<Select 
  label="Язык"
  options={languages}
  required
  fullWidth
/>

// Селект с отключенными опциями
const optionsWithDisabled = [
  { value: '1', label: 'Доступно' },
  { value: '2', label: 'Недоступно', disabled: true },
  { value: '3', label: 'Доступно' },
];

<Select 
  label="Статус"
  options={optionsWithDisabled}
  onChange={handleChange}
/>

// Селект с кастомными стилями
<Select 
  label="Кастомный селект"
  options={options}
  style={{ borderColor: 'purple' }}
  onChange={handleChange}
/>
```

---

## ThemeProvider

Провайдер темы для настройки внешнего вида всех компонентов.

### Props

| Свойство | Тип | По умолчанию | Описание |
|----------|-----|--------------|----------|
| `theme` | `Theme` | `defaultTheme` | Объект темы |
| `children` | `React.ReactNode` | - | Дочерние компоненты |

### Примеры использования

```tsx
import { ThemeProvider, defaultTheme } from 'trushnin-ui';

// Использование темы по умолчанию
<ThemeProvider>
  <App />
</ThemeProvider>

// Использование кастомной темы
const customTheme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors,
    primary: '#9c27b0',
  },
};

<ThemeProvider theme={customTheme}>
  <App />
</ThemeProvider>
```

### Структура темы

```typescript
interface Theme {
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
```

---

## useTheme

Хук для доступа к текущей теме.

### Возвращает

```typescript
{
  theme: Theme;
  setTheme?: (theme: Theme) => void;
}
```

### Примеры использования

```tsx
import { useTheme } from 'trushnin-ui';

function MyComponent() {
  const { theme, setTheme } = useTheme();
  
  return (
    <div style={{ color: theme.colors.primary }}>
      Текст с цветом из темы
    </div>
  );
}
```


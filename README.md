# TrushninUI

Функциональная UI библиотека для React с поддержкой TypeScript и темизации.

## Структура проекта

```
TrushninUI/
├── src/
│   ├── components/          # UI компоненты
│   │   ├── Button/
│   │   ├── IconButton/
│   │   ├── TextField/
│   │   └── Select/
│   ├── theme/               # Система темизации
│   │   ├── ThemeProvider.tsx
│   │   └── defaultTheme.ts
│   ├── types/               # TypeScript типы
│   │   └── index.ts
│   ├── utils/               # Утилиты
│   │   └── mergeStyles.ts
│   └── index.ts             # Главный файл экспорта
├── API_DOCUMENTATION.md     # Документация по API компонентов
├── README.md                # Этот файл
├── package.json
└── tsconfig.json
```

## Установка и использование

### Шаг 1: Копирование файлов

Скопируйте всю папку `src` из библиотеки TrushninUI в ваш проект. Рекомендуется разместить её в папке `src/lib/trushnin-ui` или `src/components/trushnin-ui`.

### Шаг 2: Установка зависимостей

Убедитесь, что в вашем проекте установлены следующие зависимости:

```bash
npm install react react-dom
npm install --save-dev typescript @types/react @types/react-dom
```

### Шаг 3: Настройка TypeScript (если используется)

Если вы используете TypeScript, убедитесь, что ваш `tsconfig.json` поддерживает импорт из папки библиотеки:

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "moduleResolution": "node",
    "esModuleInterop": true
  }
}
```

### Шаг 4: Использование в проекте

#### 4.1. Оберните приложение в ThemeProvider

```tsx
import React from 'react';
import { ThemeProvider } from './lib/trushnin-ui';

function App() {
  return (
    <ThemeProvider>
      {/* Ваши компоненты */}
    </ThemeProvider>
  );
}

export default App;
```

#### 4.2. Используйте компоненты

```tsx
import React, { useState } from 'react';
import { Button, TextField, Select, IconButton } from './lib/trushnin-ui';

function MyComponent() {
  const [name, setName] = useState('');
  const [selected, setSelected] = useState('');

  const options = [
    { value: '1', label: 'Опция 1' },
    { value: '2', label: 'Опция 2' },
  ];

  return (
    <div>
      <TextField
        label="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      
      <Select
        label="Выберите опцию"
        options={options}
        value={selected}
        onChange={setSelected}
      />
      
      <Button onClick={() => console.log('Clicked')}>
        Нажми меня
      </Button>
      
      <IconButton onClick={() => console.log('Icon clicked')}>
        <span>★</span>
      </IconButton>
    </div>
  );
}
```

## Кастомизация темы

Вы можете создать свою тему, расширив тему по умолчанию:

```tsx
import { ThemeProvider, defaultTheme } from './lib/trushnin-ui';
import type { Theme } from './lib/trushnin-ui';

const customTheme: Theme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors,
    primary: '#9c27b0',
    secondary: '#ff5722',
  },
  spacing: {
    ...defaultTheme.spacing,
    md: '20px',
  },
};

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      {/* Ваши компоненты */}
    </ThemeProvider>
  );
}
```

## Кастомные стили

Все компоненты поддерживают передачу кастомных стилей через проп `style`:

```tsx
<Button 
  style={{ 
    backgroundColor: 'purple',
    borderRadius: '20px',
    padding: '20px'
  }}
  onClick={handleClick}
>
  Кастомная кнопка
</Button>
```

## Доступные компоненты

- **Button** - Кнопка с различными вариантами (primary, secondary, outlined, text)
- **IconButton** - Кнопка для иконок
- **TextField** - Поле ввода текста с поддержкой различных типов
- **Select** - Выпадающий список для выбора значения

## Документация

Подробная документация по API всех компонентов находится в файле [API_DOCUMENTATION.md](./API_DOCUMENTATION.md).

## Требования

- React 16.8+ (с поддержкой хуков)
- TypeScript 5.0+ (опционально, но рекомендуется)

## Лицензия

MIT


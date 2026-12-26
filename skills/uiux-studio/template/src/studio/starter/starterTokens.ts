import { defineTokens, type TypeStyle } from '../sdk'

const type = (size: number, line: number, weight: number, usage: string): TypeStyle => ({
  size,
  line,
  weight,
  usage,
  family: 'sans',
})

export const starterTokens = defineTokens({
  palette: {
    neutral: {
      0: '#ffffff',
      50: '#f5f6f7',
      100: '#e9ebed',
      300: '#c3c8cd',
      500: '#737b83',
      700: '#40474e',
      900: '#16181a',
    },
    brand: {
      50: '#edf3ff',
      100: '#d6e3ff',
      300: '#8fb3ff',
      500: '#2f66e0',
      700: '#1b429b',
      900: '#112755',
    },
    signal: { green: '#1d7a45', amber: '#855700', red: '#b8322a' },
  },
  colors: {
    light: {
      background: '#f5f6f7',
      surface: '#ffffff',
      border: '#dcdfe2',
      text: '#16181a',
      textMuted: '#596268',
      primary: '#2f66e0',
      onPrimary: '#ffffff',
      primarySoft: '#edf3ff',
      onPrimarySoft: '#1b429b',
      success: '#1d7a45',
      warning: '#855700',
      danger: '#b8322a',
    },
    dark: {
      background: '#101213',
      surface: '#1c1f21',
      border: '#363b3f',
      text: '#eff1f2',
      textMuted: '#a0a9af',
      primary: '#8fb3ff',
      onPrimary: '#0d1f45',
      primarySoft: '#1a2c54',
      onPrimarySoft: '#cadbff',
      success: '#7fd6a0',
      warning: '#f0c25a',
      danger: '#ff9c93',
    },
  },
  contrastPairs: [
    { label: 'Body text', foreground: 'text', background: 'background' },
    { label: 'Muted text', foreground: 'textMuted', background: 'surface' },
    { label: 'Primary action', foreground: 'onPrimary', background: 'primary' },
    { label: 'Selected item', foreground: 'onPrimarySoft', background: 'primarySoft' },
  ],
  fontFamilies: { sans: "'Mona Sans Variable', system-ui, sans-serif" },
  typography: {
    web: {
      display: type(40, 48, 650, 'One headline per page'),
      title: type(26, 32, 650, 'Page and dialog titles'),
      heading: type(18, 24, 600, 'Card and section headings'),
      body: type(15, 24, 400, 'Reading text and form values'),
      label: type(14, 20, 550, 'Buttons, tabs, field labels'),
      caption: type(13, 18, 400, 'Dates, hints, metadata'),
    },
    mobile: {
      display: type(32, 38, 650, 'One headline per screen'),
      title: type(22, 28, 650, 'Screen and sheet titles'),
      heading: type(17, 24, 600, 'Card and section headings'),
      body: type(16, 24, 400, 'Reading text and form values'),
      label: type(15, 20, 550, 'Buttons, tabs, field labels'),
      caption: type(13, 18, 400, 'Dates, hints, metadata'),
    },
  },
  spacing: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48 },
  radius: { sm: 6, md: 10, lg: 16, full: 999 },
  elevation: {
    light: {
      raised: '0 1px 2px rgb(18 28 34 / 12%)',
      floating: '0 8px 24px rgb(18 28 34 / 16%)',
      modal: '0 24px 64px rgb(18 28 34 / 28%)',
    },
    dark: {
      raised: '0 1px 2px rgb(0 0 0 / 50%)',
      floating: '0 8px 24px rgb(0 0 0 / 60%)',
      modal: '0 24px 64px rgb(0 0 0 / 72%)',
    },
  },
  motion: {
    fast: '140ms cubic-bezier(0.2, 0, 0, 1)',
    base: '240ms cubic-bezier(0.2, 0, 0, 1)',
    enter: '420ms cubic-bezier(0.16, 1, 0.3, 1)',
    exit: '180ms cubic-bezier(0.4, 0, 1, 1)',
  },
})

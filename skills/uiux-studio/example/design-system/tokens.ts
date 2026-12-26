import { defineTokens } from '@studio/sdk'

const family = 'sans'

export const tokens = defineTokens({
  palette: {
    paper: { 0: '#fffdf8', 100: '#f3efe5', 300: '#d8d1c1' },
    ink: { 500: '#686256', 900: '#25221c' },
    oxblood: { 100: '#f6e1dd', 500: '#8c2f2b', 300: '#f0a49c' },
    moss: { 100: '#e3ecd6', 700: '#3f5a22', 300: '#b3cf8e' },
  },
  colors: {
    light: {
      background: '#f3efe5',
      surface: '#fffdf8',
      border: '#d8d1c1',
      text: '#25221c',
      textMuted: '#686256',
      primary: '#8c2f2b',
      onPrimary: '#fffdf8',
      waitingSoft: '#f6e1dd',
      onWaitingSoft: '#762623',
      doneSoft: '#e3ecd6',
      onDoneSoft: '#3f5a22',
    },
    dark: {
      background: '#191713',
      surface: '#25221c',
      border: '#464136',
      text: '#f3efe5',
      textMuted: '#b5ad9c',
      primary: '#f0a49c',
      onPrimary: '#3a100e',
      waitingSoft: '#4c2220',
      onWaitingSoft: '#f8cbc6',
      doneSoft: '#2d3b1d',
      onDoneSoft: '#c9e0aa',
    },
  },
  contrastPairs: [
    { label: 'Body text', foreground: 'text', background: 'background' },
    { label: 'Muted text', foreground: 'textMuted', background: 'background' },
    { label: 'Primary action', foreground: 'onPrimary', background: 'primary' },
    { label: 'Waiting', foreground: 'onWaitingSoft', background: 'waitingSoft' },
    { label: 'Done', foreground: 'onDoneSoft', background: 'doneSoft' },
  ],
  fontFamilies: { sans: "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, sans-serif" },
  typography: {
    web: {
      title: { size: 30, line: 36, weight: 600, family, usage: 'Page titles' },
      heading: { size: 18, line: 24, weight: 600, family, usage: 'Book titles in lists' },
      body: { size: 16, line: 24, weight: 400, family, usage: 'Reading text' },
      label: { size: 15, line: 20, weight: 600, family, usage: 'Buttons and badges' },
    },
    mobile: {
      title: { size: 28, line: 34, weight: 600, family, usage: 'Screen titles' },
      heading: { size: 19, line: 24, weight: 600, family, usage: 'Book titles in lists' },
      body: { size: 17, line: 24, weight: 400, family, usage: 'Reading text' },
      label: { size: 16, line: 20, weight: 600, family, usage: 'Buttons and badges' },
    },
  },
  spacing: { 1: 4, 2: 8, 3: 12, 4: 16, 6: 24, 8: 32 },
  radius: { sm: 4, md: 6, lg: 10, full: 999 },
  elevation: {
    light: { raised: '0 1px 2px rgb(37 34 28 / 14%)' },
    dark: { raised: '0 1px 2px rgb(0 0 0 / 50%)' },
  },
  motion: {
    fast: '120ms cubic-bezier(0.2, 0, 0, 1)',
    base: '240ms cubic-bezier(0.2, 0, 0, 1)',
  },
})

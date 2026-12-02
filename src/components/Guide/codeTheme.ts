import { CSSProperties } from 'react';

export const codeMonoFont =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";

// Every token color keeps at least 4.5:1 contrast against the dark code panel (#0b0d13 / #0c0e14).
export const codeTheme: Record<string, CSSProperties> = {
  'code[class*="language-"]': { color: '#f2f4f8', fontFamily: codeMonoFont, direction: 'ltr' },
  'pre[class*="language-"]': { color: '#f2f4f8', fontFamily: codeMonoFont, direction: 'ltr' },
  comment: { color: '#9aa5b8', fontStyle: 'italic' },
  prolog: { color: '#9aa5b8' },
  doctype: { color: '#9aa5b8' },
  punctuation: { color: '#c4cddb' },
  keyword: { color: '#ff8ab5' },
  tag: { color: '#ff8ab5' },
  atrule: { color: '#ff8ab5' },
  important: { color: '#ff8ab5', fontWeight: 'bold' },
  string: { color: '#6ee7c8' },
  char: { color: '#6ee7c8' },
  'attr-value': { color: '#6ee7c8' },
  'template-string': { color: '#6ee7c8' },
  url: { color: '#6ee7c8' },
  inserted: { color: '#6ee7c8' },
  function: { color: '#ffd28a' },
  'class-name': { color: '#ffd28a' },
  selector: { color: '#ffd28a' },
  number: { color: '#c9b6ff' },
  boolean: { color: '#c9b6ff' },
  constant: { color: '#c9b6ff' },
  symbol: { color: '#c9b6ff' },
  property: { color: '#9fd3ff' },
  'attr-name': { color: '#9fd3ff' },
  variable: { color: '#9fd3ff' },
  builtin: { color: '#9fd3ff' },
  operator: { color: '#e2e8f0' },
  entity: { color: '#e2e8f0' },
  regex: { color: '#ffb3a1' },
  deleted: { color: '#ff9b9b' },
  // Line numbers also carry the `comment` class, and class styles win over lineNumberStyle.
  linenumber: { color: '#7e899c', fontStyle: 'normal' },
};

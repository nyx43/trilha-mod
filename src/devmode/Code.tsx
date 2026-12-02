import { CSSProperties } from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/prism-light';
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx';
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript';
import { codeTheme } from '../components/Guide/codeTheme';

SyntaxHighlighter.registerLanguage('tsx', tsx);
SyntaxHighlighter.registerLanguage('typescript', typescript);
SyntaxHighlighter.registerLanguage('css', css);
SyntaxHighlighter.registerLanguage('json', json);

export type CodeLanguage = 'tsx' | 'typescript' | 'css' | 'json' | 'text';

const lineNumberStyle = (code: string): CSSProperties => ({
  minWidth: `${String(code.split('\n').length).length + 0.5}em`,
  paddingRight: '1.25em',
  textAlign: 'right',
  userSelect: 'none',
});

export function Code({
  code,
  language,
  label,
  lineNumbers = false,
}: {
  code: string;
  language: CodeLanguage;
  label: string;
  lineNumbers?: boolean;
}) {
  return (
    <div className="dev-code" role="region" aria-label={label} tabIndex={0}>
      {language === 'text' ? (
        <pre>
          <code>{code}</code>
        </pre>
      ) : (
        <SyntaxHighlighter
          language={language}
          style={codeTheme}
          showLineNumbers={lineNumbers}
          lineNumberStyle={lineNumberStyle(code)}
          customStyle={{ margin: 0, padding: '14px 16px', background: 'transparent' }}
        >
          {code}
        </SyntaxHighlighter>
      )}
    </div>
  );
}

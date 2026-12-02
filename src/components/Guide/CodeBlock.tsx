import { ComponentPropsWithoutRef, useEffect, useState } from 'react';
import { PiCheck, PiCopy } from 'react-icons/pi';
import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/prism-light';
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash';
import c from 'react-syntax-highlighter/dist/esm/languages/prism/c';
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css';
import diff from 'react-syntax-highlighter/dist/esm/languages/prism/diff';
import docker from 'react-syntax-highlighter/dist/esm/languages/prism/docker';
import hcl from 'react-syntax-highlighter/dist/esm/languages/prism/hcl';
import http from 'react-syntax-highlighter/dist/esm/languages/prism/http';
import java from 'react-syntax-highlighter/dist/esm/languages/prism/java';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
import jsx from 'react-syntax-highlighter/dist/esm/languages/prism/jsx';
import markdown from 'react-syntax-highlighter/dist/esm/languages/prism/markdown';
import markup from 'react-syntax-highlighter/dist/esm/languages/prism/markup';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python';
import rust from 'react-syntax-highlighter/dist/esm/languages/prism/rust';
import sql from 'react-syntax-highlighter/dist/esm/languages/prism/sql';
import toml from 'react-syntax-highlighter/dist/esm/languages/prism/toml';
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx';
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript';
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml';
import { NarrationBlockButton } from '../../narration/NarrationPlayer';
import { codeTheme } from './codeTheme';
import { Inline, plain } from './inline';

SyntaxHighlighter.registerLanguage('bash', bash);
SyntaxHighlighter.registerLanguage('c', c);
SyntaxHighlighter.registerLanguage('css', css);
SyntaxHighlighter.registerLanguage('diff', diff);
SyntaxHighlighter.registerLanguage('docker', docker);
SyntaxHighlighter.registerLanguage('hcl', hcl);
SyntaxHighlighter.registerLanguage('http', http);
SyntaxHighlighter.registerLanguage('java', java);
SyntaxHighlighter.registerLanguage('javascript', javascript);
SyntaxHighlighter.registerLanguage('json', json);
SyntaxHighlighter.registerLanguage('jsx', jsx);
SyntaxHighlighter.registerLanguage('markdown', markdown);
SyntaxHighlighter.registerLanguage('markup', markup);
SyntaxHighlighter.registerLanguage('python', python);
SyntaxHighlighter.registerLanguage('rust', rust);
SyntaxHighlighter.registerLanguage('sql', sql);
SyntaxHighlighter.registerLanguage('toml', toml);
SyntaxHighlighter.registerLanguage('tsx', tsx);
SyntaxHighlighter.registerLanguage('typescript', typescript);
SyntaxHighlighter.registerLanguage('yaml', yaml);

interface ResolvedLanguage {
  prism: string | null;
  label: string;
}

const languageTable: Record<string, ResolvedLanguage> = {
  rust: { prism: 'rust', label: 'Rust' },
  rs: { prism: 'rust', label: 'Rust' },
  python: { prism: 'python', label: 'Python' },
  py: { prism: 'python', label: 'Python' },
  javascript: { prism: 'javascript', label: 'JavaScript' },
  js: { prism: 'javascript', label: 'JavaScript' },
  jsx: { prism: 'jsx', label: 'JSX' },
  typescript: { prism: 'typescript', label: 'TypeScript' },
  ts: { prism: 'typescript', label: 'TypeScript' },
  tsx: { prism: 'tsx', label: 'TSX' },
  bash: { prism: 'bash', label: 'Bash' },
  sh: { prism: 'bash', label: 'Bash' },
  shell: { prism: 'bash', label: 'Bash' },
  sql: { prism: 'sql', label: 'SQL' },
  css: { prism: 'css', label: 'CSS' },
  html: { prism: 'markup', label: 'HTML' },
  vue: { prism: 'markup', label: 'Vue' },
  xml: { prism: 'markup', label: 'XML' },
  yaml: { prism: 'yaml', label: 'YAML' },
  yml: { prism: 'yaml', label: 'YAML' },
  json: { prism: 'json', label: 'JSON' },
  http: { prism: 'http', label: 'HTTP' },
  markdown: { prism: 'markdown', label: 'Markdown' },
  md: { prism: 'markdown', label: 'Markdown' },
  java: { prism: 'java', label: 'Java' },
  hcl: { prism: 'hcl', label: 'HCL' },
  dockerfile: { prism: 'docker', label: 'Dockerfile' },
  docker: { prism: 'docker', label: 'Dockerfile' },
  diff: { prism: 'diff', label: 'Diff' },
  c: { prism: 'c', label: 'C' },
  toml: { prism: 'toml', label: 'TOML' },
  text: { prism: null, label: 'Texto' },
  txt: { prism: null, label: 'Texto' },
  prompt: { prism: null, label: 'Prompt' },
  url: { prism: null, label: 'URL' },
  csv: { prism: null, label: 'CSV' },
  jwt: { prism: null, label: 'JWT' },
  gitignore: { prism: null, label: '.gitignore' },
};

function resolveCodeLanguage(language: string): ResolvedLanguage {
  const key = language.trim().toLowerCase();
  if (languageTable[key]) return languageTable[key];
  return { prism: null, label: language || 'Texto' };
}

export function CodeBlock({
  language,
  code,
  caption,
  output,
  compact = false,
  narrationClipId,
}: {
  language: string;
  code: string;
  caption?: string;
  output?: string;
  compact?: boolean;
  narrationClipId?: string;
}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const resolved = resolveCodeLanguage(language);
  const regionLabel = `Código (${resolved.label})${caption ? `: ${plain(caption)}` : ''}`;

  return (
    <figure
      className="guide-code"
      data-compact={compact || undefined}
      data-language={resolved.prism || language.trim().toLowerCase() || 'text'}
      data-narration-clip={caption && narrationClipId ? narrationClipId : undefined}
    >
      <div className="guide-code-bar">
        <div className="guide-code-meta">
          <span className="guide-code-lang">{resolved.label}</span>
          {caption && (
            <span
              className="guide-code-caption"
              data-narration-field={narrationClipId ? 'caption' : undefined}
            >
              <Inline text={caption} />
            </span>
          )}
        </div>
        <div className="guide-code-bar-actions">
          {caption && narrationClipId && (
            <NarrationBlockButton clipId={narrationClipId} label="Ouvir legenda" />
          )}
          <button type="button" onClick={copy} aria-label={`Copiar código ${resolved.label}`}>
            {copied ? <PiCheck aria-hidden="true" /> : <PiCopy aria-hidden="true" />}
            <span aria-hidden="true">{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
          <span className="sr-only" role="status">
            {copied ? 'Código copiado' : ''}
          </span>
        </div>
      </div>
      {resolved.prism ? (
        <SyntaxHighlighter
          language={resolved.prism}
          style={codeTheme}
          customStyle={{ margin: 0, background: 'transparent' }}
          PreTag={({ children, ...props }: ComponentPropsWithoutRef<'pre'>) => (
            <pre {...props} role="region" aria-label={regionLabel} tabIndex={0}>
              {children}
            </pre>
          )}
        >
          {code}
        </SyntaxHighlighter>
      ) : (
        <pre role="region" aria-label={regionLabel} tabIndex={0}>
          <code>{code}</code>
        </pre>
      )}
      {output && (
        <div className="guide-code-output">
          <span>Resultado</span>
          <pre role="region" aria-label="Resultado" tabIndex={0}>
            {output}
          </pre>
        </div>
      )}
    </figure>
  );
}

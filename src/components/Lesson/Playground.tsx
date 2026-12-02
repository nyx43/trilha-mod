import { KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  PiArrowCounterClockwise,
  PiCheckBold,
  PiCircle,
  PiConfetti,
  PiEye,
  PiPlayFill,
} from 'react-icons/pi';
import { recordExerciseOutcome } from '../../lessons/progress';
import { NarrationBlockButton } from '../../narration/NarrationPlayer';
import { Inline } from '../Guide/inline';
import { Block, useLessonIdentity } from './context';

type Language = 'html' | 'css' | 'js';
type Code = Record<Language, string>;
interface LogLine {
  level: 'log' | 'info' | 'warn' | 'error';
  text: string;
}

const labels: Record<Language, string> = { html: 'HTML', css: 'CSS', js: 'JavaScript' };
const reactLabels: Record<Language, string> = { html: 'HTML', css: 'CSS', js: 'React (JSX)' };

const escapeTag = (code: string, tag: string) =>
  code.replace(new RegExp(`</${tag}`, 'gi'), `<\\/${tag}`);
const toScript = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

function bridge(token: string, mode: 'preview' | 'check', evalId = 0) {
  return `(function(){
var token=${toScript(token)},mode=${toScript(mode)},evalId=${toScript(evalId)};
function send(type,payload){var data={source:'trilha-playground',token:token,type:type};for(var k in payload)data[k]=payload[k];parent.postMessage(data,'*');}
window.__trilhaSend=send;
function format(v){if(typeof v==='string')return v;if(v===null||v===undefined||typeof v==='number'||typeof v==='boolean'||typeof v==='function')return String(v);if(typeof Element!=='undefined'&&v instanceof Element)return '<'+v.tagName.toLowerCase()+'>';if(v instanceof Error)return v.name+': '+v.message;try{return JSON.stringify(v);}catch(e){return String(v);}}
window.__trilhaLogs=[];
if(mode==='check'){['log','info','warn','error'].forEach(function(level){var original=console[level];console[level]=function(){window.__trilhaLogs.push(Array.prototype.slice.call(arguments).map(format).join(' '));original.apply(console,arguments);};});
window.__trilhaSetViewport=function(width,height){return new Promise(function(resolve){var done=false;function finish(){if(done)return;done=true;window.removeEventListener('message',onResized);requestAnimationFrame(function(){requestAnimationFrame(resolve);});}function onResized(e){var d=e.data;if(!d||d.source!=='trilha-playground'||d.token!==token||d.type!=='resized'||d.evalId!==evalId)return;finish();}window.addEventListener('message',onResized);send('resize',{evalId:evalId,width:width,height:height||600});setTimeout(finish,400);});};}
if(mode==='preview'){['log','info','warn','error'].forEach(function(level){var original=console[level];console[level]=function(){var args=Array.prototype.slice.call(arguments);send('log',{level:level,text:args.map(format).join(' ')});original.apply(console,arguments);};});
window.addEventListener('error',function(e){send('log',{level:'error',text:e.message||'Erro no script'});});
window.addEventListener('unhandledrejection',function(e){var r=e.reason;send('log',{level:'error',text:'Promise rejeitada: '+format(r&&r.message?r.message:r)});});}
document.addEventListener('submit',function(e){e.preventDefault();if(mode==='preview')send('log',{level:'info',text:'Formulário enviado. Nesta prévia o envio é simulado.'});});
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(a&&a.getAttribute('href').charAt(0)!=='#'){e.preventDefault();if(mode==='preview')send('log',{level:'info',text:'Link para '+a.getAttribute('href')+'. Nesta prévia a navegação fica bloqueada.'});}});
})();`;
}

export const reactScripts = [
  '/vendor/playground/react.development.js',
  '/vendor/playground/react-dom.development.js',
  '/vendor/playground/babel.min.js',
];

function resolvePlaygroundScriptUrl(path: string): string {
  if (
    typeof window !== 'undefined' &&
    window.location?.origin &&
    window.location.origin !== 'null'
  ) {
    return `${window.location.origin}${path}`;
  }
  return path;
}

function playgroundCspMeta(): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin && window.location.origin !== 'null'
      ? window.location.origin
      : "'self'";
  const policy = `default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' ${origin}/vendor/playground/; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none';`;
  return `<meta http-equiv="Content-Security-Policy" content="${policy}">`;
}

function checker(tests: string[], delay: number, evalId = 0) {
  return `window.addEventListener('load',function(){setTimeout(function(){var tests=${toScript(
    tests,
  )};
Promise.all(tests.map(function(src){try{return Promise.resolve(new Function('return (async function(){'+src+'\\n})()')()).then(function(v){return !!v;},function(){return false;});}catch(e){return Promise.resolve(false);}})).then(function(results){window.__trilhaSend('checks',{results:results,evalId:${toScript(
    evalId,
  )}});});},${delay});});`;
}

export function buildDocument(
  code: Code,
  token: string,
  mode: 'preview' | 'check',
  tests: string[] = [],
  framework?: 'react',
  evalId = 0,
) {
  const libraries =
    framework === 'react'
      ? reactScripts
          .map((src) => `<script src="${resolvePlaygroundScriptUrl(src)}"></script>`)
          .join('')
      : '';
  const script =
    framework === 'react' ? '<script type="text/babel" data-presets="react">' : '<script>';
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${playgroundCspMeta()}<script>${bridge(
    token,
    mode,
    evalId,
  )}</script>${libraries}<style>${escapeTag(code.css, 'style')}</style></head><body>${
    code.html
  }${script}${escapeTag(code.js, 'script')}\n</script>${
    mode === 'check'
      ? `<script>${checker(tests, framework === 'react' ? 300 : 40, evalId)}</script>`
      : ''
  }</body></html>`;
}

function sameCode(a: Code | null, b: Code): boolean {
  return a !== null && a.html === b.html && a.css === b.css && a.js === b.js;
}

function initialCode(block: Block<'playground'>): Code {
  return { html: block.html || '', css: block.css || '', js: block.js || '' };
}

export function Playground({
  block,
  activityId,
  narrationClipId,
}: {
  block: Block<'playground'>;
  activityId: string;
  narrationClipId?: string;
}) {
  const { lessonId, revision } = useLessonIdentity();
  const id = useId();
  const token = useMemo(() => `${id}-${Math.random().toString(36).slice(2)}`, [id]);
  const languages = (['html', 'css', 'js'] as Language[]).filter(
    (language) => block[language] !== undefined,
  );
  const [code, setCode] = useState<Code>(() => initialCode(block));
  const [active, setActive] = useState<Language>(languages[0] || 'html');
  const [rendered, setRendered] = useState(code);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [results, setResults] = useState<boolean[]>([]);
  const [evaluatedCode, setEvaluatedCode] = useState<Code | null>(null);
  const [checkRun, setCheckRun] = useState<{ id: number; doc: string } | null>(null);
  const [width, setWidth] = useState(1024);
  const [demonstrated, setDemonstrated] = useState(false);
  const evalSeqRef = useRef(0);
  const activeEvalRef = useRef<{
    id: number;
    origin: 'attempt' | 'solution';
    snapshot: Code;
  } | null>(null);
  const focusedBeforeCheckRef = useRef<HTMLElement | null>(null);
  const preview = useRef<HTMLIFrameElement>(null);
  const check = useRef<HTMLIFrameElement>(null);
  const checks = useMemo(() => block.checks || [], [block.checks]);
  const checking = checkRun !== null;
  const resultsOutdated = results.length > 0 && !sameCode(evaluatedCode, code);
  const allChecksPassed =
    checks.length > 0 &&
    !resultsOutdated &&
    results.length === checks.length &&
    results.every(Boolean);
  const passed = allChecksPassed && !demonstrated;
  const onlyScript = languages.length === 1 && languages[0] === 'js';

  function runCheck(targetCode: Code, origin: 'attempt' | 'solution') {
    if (checks.length === 0) return;
    focusedBeforeCheckRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const nextId = evalSeqRef.current + 1;
    evalSeqRef.current = nextId;
    activeEvalRef.current = { id: nextId, origin, snapshot: targetCode };
    setRendered(targetCode);
    setCheckRun({
      id: nextId,
      doc: buildDocument(
        targetCode,
        token,
        'check',
        checks.map((item) => item.test),
        block.framework,
        nextId,
      ),
    });
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setRendered(code), 400);
    return () => window.clearTimeout(timer);
  }, [code]);

  useEffect(() => {
    setLogs([]);
  }, [rendered]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      const data = event.data;
      if (!data || data.source !== 'trilha-playground' || data.token !== token) return;
      if (data.type === 'log' && event.source === preview.current?.contentWindow)
        setLogs((previous) => [
          ...previous.slice(-49),
          { level: data.level, text: String(data.text) },
        ]);
      if (
        data.type === 'resize' &&
        event.source === check.current?.contentWindow &&
        typeof data.evalId === 'number' &&
        data.evalId === activeEvalRef.current?.id
      ) {
        const frame = check.current;
        if (!frame) return;
        const clampedWidth = Math.max(240, Math.min(1440, Math.round(Number(data.width) || 800)));
        const clampedHeight = Math.max(200, Math.min(1200, Math.round(Number(data.height) || 600)));
        frame.style.width = `${clampedWidth}px`;
        frame.style.height = `${clampedHeight}px`;
        frame.getBoundingClientRect();
        frame.contentWindow?.postMessage(
          { source: 'trilha-playground', token, type: 'resized', evalId: data.evalId },
          '*',
        );
      }
      if (
        data.type === 'checks' &&
        event.source === check.current?.contentWindow &&
        Array.isArray(data.results)
      ) {
        const activeEval = activeEvalRef.current;
        if (!activeEval || data.evalId !== activeEval.id) return;
        activeEvalRef.current = null;
        const previousFocus = focusedBeforeCheckRef.current;
        focusedBeforeCheckRef.current = null;
        if (
          previousFocus &&
          previousFocus.isConnected &&
          document.activeElement !== previousFocus &&
          (document.activeElement === check.current ||
            document.activeElement === document.body ||
            !document.activeElement)
        ) {
          previousFocus.focus({ preventScroll: true });
        }
        const nextResults = data.results.map(Boolean);
        setResults(nextResults);
        setEvaluatedCode(activeEval.snapshot);
        setCheckRun(null);
        if (checks.length > 0 && activeEval.origin === 'attempt') {
          const didPass = nextResults.length === checks.length && nextResults.every(Boolean);
          recordExerciseOutcome(lessonId, activityId, didPass ? 'pass' : 'fail', revision);
        }
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [activityId, checks.length, lessonId, revision, token]);

  const previewDoc = useMemo(
    () => buildDocument(rendered, token, 'preview', [], block.framework),
    [rendered, token, block.framework],
  );
  const lines = Math.max(6, Math.min(18, code[active].split('\n').length + 1));

  return (
    <section
      className="lesson-playground"
      aria-labelledby={`${id}-title`}
      data-passed={passed || undefined}
      data-narration-clip={narrationClipId}
    >
      <header className="lesson-playground-head">
        <div className="narration-heading-row">
          <span className="lesson-activity-kind">Mão na massa</span>
          {narrationClipId && (
            <NarrationBlockButton clipId={narrationClipId} label="Ouvir tarefa" />
          )}
        </div>
        <h3 id={`${id}-title`} data-narration-field={narrationClipId ? 'title' : undefined}>
          <Inline text={block.title} />
        </h3>
        {block.task && (
          <p data-narration-field={narrationClipId ? 'task' : undefined}>
            <Inline text={block.task} />
          </p>
        )}
      </header>
      <div className="lesson-playground-grid" data-script-only={onlyScript || undefined}>
        <div className="lesson-editor">
          <div className="lesson-editor-tabs" role="tablist" aria-label="Arquivos">
            {languages.map((language) => (
              <button
                key={language}
                type="button"
                role="tab"
                aria-selected={active === language}
                aria-controls={`${id}-editor`}
                onClick={() => setActive(language)}
              >
                {(block.framework === 'react' ? reactLabels : labels)[language]}
              </button>
            ))}
            <span className="lesson-editor-actions">
              {checks.length > 0 && (
                <button
                  type="button"
                  className="lesson-run"
                  onClick={() => runCheck(code, 'attempt')}
                >
                  <PiPlayFill aria-hidden="true" />{' '}
                  {checking ? 'Verificando…' : 'Verificar objetivos'}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  activeEvalRef.current = null;
                  focusedBeforeCheckRef.current = null;
                  const reset = initialCode(block);
                  setCheckRun(null);
                  setDemonstrated(false);
                  setCode(reset);
                  setRendered(reset);
                  setResults([]);
                  setEvaluatedCode(null);
                }}
              >
                <PiArrowCounterClockwise aria-hidden="true" /> Recomeçar
              </button>
              {block.solution && (
                <button
                  type="button"
                  onClick={() => {
                    const nextCode = { ...code, ...block.solution };
                    setDemonstrated(true);
                    setCode(nextCode);
                    setResults([]);
                    setEvaluatedCode(null);
                    if (checks.length > 0) {
                      recordExerciseOutcome(lessonId, activityId, 'solution', revision);
                      runCheck(nextCode, 'solution');
                    }
                  }}
                >
                  <PiEye aria-hidden="true" /> Ver uma solução
                </button>
              )}
            </span>
          </div>
          <label className="sr-only" htmlFor={`${id}-editor`}>
            Código {labels[active]}
          </label>
          <textarea
            id={`${id}-editor`}
            className="lesson-editor-input"
            rows={lines}
            value={code[active]}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            onChange={(event) => {
              const value = event.target.value;
              setCode((previous) => ({ ...previous, [active]: value }));
              if (demonstrated) {
                setDemonstrated(false);
                setResults([]);
                setEvaluatedCode(null);
              }
            }}
            onKeyDown={(event: KeyboardEvent<HTMLTextAreaElement>) => {
              if ((event.metaKey || event.ctrlKey) && event.key === 'Enter' && checks.length > 0) {
                event.preventDefault();
                runCheck(code, 'attempt');
              }
            }}
          />
          <p className="lesson-editor-hint">
            {checks.length > 0
              ? 'A prévia atualiza enquanto você digita. Clique em Verificar objetivos (ou Ctrl + Enter) para avaliar.'
              : 'A prévia atualiza enquanto você digita.'}
            {block.framework === 'react' &&
              ' Na primeira vez, o React leva alguns segundos para carregar.'}
          </p>
        </div>
        <div className="lesson-preview">
          {!onlyScript && (
            <>
              <div className="lesson-preview-bar">
                <span aria-hidden="true" className="lesson-preview-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>Prévia</span>
                {block.resizable && <span className="lesson-preview-width">{width}px</span>}
              </div>
              {block.resizable && (
                <label className="lesson-preview-range">
                  <span className="sr-only">Largura da tela simulada</span>
                  <input
                    type="range"
                    min={320}
                    max={1024}
                    step={8}
                    value={width}
                    onChange={(event) => setWidth(Number(event.target.value))}
                  />
                </label>
              )}
              <div className="lesson-preview-frame">
                <iframe
                  ref={preview}
                  title={`Prévia: ${block.title}`}
                  sandbox="allow-scripts allow-forms"
                  srcDoc={previewDoc}
                  style={{ height: block.height || 260, width: block.resizable ? width : '100%' }}
                />
              </div>
            </>
          )}
          {onlyScript && (
            <iframe
              ref={preview}
              title={`Execução: ${block.title}`}
              sandbox="allow-scripts"
              srcDoc={previewDoc}
              hidden
            />
          )}
          <div className="lesson-console" data-tall={onlyScript || undefined}>
            <p className="lesson-console-title">Console</p>
            <ol aria-live="polite">
              {logs.length === 0 ? (
                <li className="lesson-console-empty">
                  {onlyScript
                    ? 'Use console.log() para ver valores aqui.'
                    : 'Mensagens do console aparecem aqui.'}
                </li>
              ) : (
                logs.map((line, index) => (
                  <li key={index} data-level={line.level}>
                    {line.text}
                  </li>
                ))
              )}
            </ol>
          </div>
        </div>
      </div>
      {checks.length > 0 && (
        <div className="lesson-checks" data-stale={resultsOutdated || undefined}>
          <p className="lesson-checks-title">
            {allChecksPassed ? (
              demonstrated ? (
                <>
                  <PiEye aria-hidden="true" /> Solução de exemplo
                </>
              ) : (
                <>
                  <PiConfetti aria-hidden="true" /> Missão cumprida!
                </>
              )
            ) : (
              'Objetivos'
            )}
          </p>
          {checking && (
            <p className="lesson-checks-status" role="status">
              Executando verificações no navegador…
            </p>
          )}
          {!checking && resultsOutdated && (
            <p className="lesson-checks-status" data-tone="stale">
              Código alterado após a última verificação. Clique em Verificar objetivos para
              reavaliar.
            </p>
          )}
          <ul aria-live="polite">
            {checks.map((item, index) => (
              <li key={item.label} data-pass={results[index] || undefined}>
                {results[index] ? (
                  <PiCheckBold aria-hidden="true" />
                ) : (
                  <PiCircle aria-hidden="true" />
                )}
                <span>
                  <Inline text={item.label} />
                </span>
                <span className="sr-only">{results[index] ? ': cumprido' : ': pendente'}</span>
              </li>
            ))}
          </ul>
          {checkRun && (
            <iframe
              key={checkRun.id}
              ref={check}
              className="lesson-check-frame"
              title="Verificação automática"
              sandbox="allow-scripts allow-forms"
              srcDoc={checkRun.doc}
              tabIndex={-1}
              onLoad={() => {
                if (activeEvalRef.current?.id === checkRun.id) {
                  check.current?.focus({ preventScroll: true });
                }
              }}
            />
          )}
        </div>
      )}
    </section>
  );
}

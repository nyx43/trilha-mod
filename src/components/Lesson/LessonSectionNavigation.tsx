import { useEffect, useRef, useState } from 'react';
import { PiArrowLeft, PiArrowRight, PiCheckBold, PiLockSimple } from 'react-icons/pi';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const closingId = 'fechamento';

export function useLessonSection(ids: string[], savedIndex: number, showAll: boolean) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [initialIndex, setInitialIndex] = useState<number>();
  const previousId = useRef<string>();
  const hasSections = ids.length > 0;
  useEffect(() => {
    if (hasSections) setInitialIndex((current) => current ?? savedIndex);
  }, [hasSections, savedIndex]);
  const linkedIndex = ids.findIndex(
    (id) => hash === `#${encodeURIComponent(id)}` || hash === `#${id}`,
  );
  const index =
    linkedIndex < 0
      ? Math.max(0, Math.min(initialIndex ?? savedIndex, ids.length - 1))
      : linkedIndex;
  const id = ids[index];

  useEffect(() => {
    const previous = previousId.current;
    previousId.current = id;
    if (!id || (linkedIndex < 0 && index === 0 && (!previous || previous === id))) return;
    const frame = requestAnimationFrame(() => {
      const section = document.getElementById(id);
      section?.querySelector('h2')?.focus({ preventScroll: true });
      const destination = showAll ? section : section?.closest('.lesson-body');
      destination?.scrollIntoView?.({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [id, index, linkedIndex, showAll]);

  function toSection(target: string) {
    return { pathname, search, hash: `#${encodeURIComponent(target)}` };
  }

  return {
    index,
    id,
    toSection,
    openSection: (targetIndex: number) => navigate(toSection(ids[targetIndex])),
  };
}

interface LessonSectionLinksProps {
  sections: { id: string; title: string }[];
  navigation: ReturnType<typeof useLessonSection>;
  reached: number;
  showAll: boolean;
  done: boolean;
  onSelect?: () => void;
}

export function LessonSectionLinks({
  sections,
  navigation,
  reached,
  showAll,
  done,
  onSelect,
}: LessonSectionLinksProps) {
  return (
    <ol>
      {sections.map(({ id, title }, index) => {
        const passed = index < reached || done;
        return (
          <li key={id}>
            {showAll || done || index <= Math.max(reached, navigation.index) ? (
              <Link
                to={navigation.toSection(id)}
                data-done={passed || undefined}
                aria-current={index === navigation.index ? 'step' : undefined}
                onClick={onSelect}
              >
                <span aria-hidden="true">
                  {passed ? <PiCheckBold /> : String(index + 1).padStart(2, '0')}
                </span>
                {title}
              </Link>
            ) : (
              <span data-locked aria-disabled="true">
                <span aria-hidden="true">
                  <PiLockSimple />
                </span>
                {title}
                <span className="sr-only"> (ainda não aberta)</span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function LessonSectionDisclosure(props: LessonSectionLinksProps) {
  const details = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={details} className="study-disclosure lesson-mobile-toc">
      <summary>Seções da aula</summary>
      <nav aria-label="Seções da aula">
        <LessonSectionLinks
          {...props}
          onSelect={() => {
            if (details.current) details.current.open = false;
          }}
        />
      </nav>
    </details>
  );
}

export function LessonSectionPager({
  index,
  sectionCount,
  nextTitle,
  onOpen,
}: {
  index: number;
  sectionCount: number;
  nextTitle?: string;
  onOpen: (index: number) => void;
}) {
  return (
    <div className="lesson-continue">
      {index > 0 && (
        <button type="button" className="lesson-button-quiet" onClick={() => onOpen(index - 1)}>
          <PiArrowLeft aria-hidden="true" /> Seção anterior
        </button>
      )}
      {index < sectionCount && (
        <>
          <button type="button" className="lesson-button" onClick={() => onOpen(index + 1)}>
            {nextTitle ? `Continuar: ${nextTitle}` : 'Ir para o fechamento'}
            <PiArrowRight aria-hidden="true" />
          </button>
          <span>
            Seção {index + 1} de {sectionCount}
          </span>
        </>
      )}
    </div>
  );
}

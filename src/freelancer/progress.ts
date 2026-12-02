import { useCallback, useEffect, useRef, useState } from 'react';
import { parseReview, Review } from '../components/DeliveryReview';
import { bookingEvolution, bookingScenario } from './bookingScenario';
import type { CareerLensId, SeniorityId } from './careerSkillsMap';
import { careerProfiles, seniorityLabels } from './careerSkillsMap';

export const bookingPath = '/aulas/freelancer/reservas';

export const bookingSteps = [
  { id: 'briefing', title: 'Conversa com o cliente' },
  { id: 'primeira-entrega', title: 'Primeira entrega' },
  { id: 'mudanca', title: 'Mudança de escopo' },
  { id: 'entrega-final', title: 'Entrega final' },
] as const;

type StepId = (typeof bookingSteps)[number]['id'];

interface BookingDraft {
  schemaVersion: 1;
  current: StepId;
  completed: number;
  asked: string[];
  agreement: string;
  project: string;
  initial: Review;
  impact: string;
  message: string;
  revised: Review;
  careerLens?: CareerLensId;
  seniorityLevel?: SeniorityId;
  chosenOption?: string;
  pilotDecision?: string;
  pilotNotes?: string;
}

export const BOOKING_STORAGE_KEY = 'trilha-freelancer:v1:reservas';
export const maxNoteLength = 1500;
const empty: BookingDraft = {
  schemaVersion: 1,
  current: 'briefing',
  completed: 0,
  asked: [],
  agreement: '',
  project: '',
  initial: {},
  impact: '',
  message: '',
  revised: {},
  careerLens: 'dev',
  seniorityLevel: 'junior',
  chosenOption: '',
  pilotDecision: '',
  pilotNotes: '',
};

function readStoredDraft() {
  try {
    return localStorage.getItem(BOOKING_STORAGE_KEY);
  } catch {
    return undefined;
  }
}

function parseDraft(raw: string | null | undefined): BookingDraft {
  try {
    const saved = JSON.parse(raw ?? 'null');
    if (saved?.schemaVersion !== 1) return empty;
    const asked = Array.isArray(saved.asked)
      ? bookingScenario.questions.filter(({ id }) => saved.asked.includes(id)).map(({ id }) => id)
      : empty.asked;
    const note = (value: unknown) =>
      typeof value === 'string' ? value.slice(0, maxNoteLength) : '';
    const careerLens = careerProfiles.find(({ id }) => id === saved.careerLens)?.id ?? 'dev';
    const seniorityLevel =
      typeof saved.seniorityLevel === 'string' && saved.seniorityLevel in seniorityLabels
        ? (saved.seniorityLevel as SeniorityId)
        : 'junior';
    const chosenOption =
      bookingEvolution.options.find(({ id }) => id === saved.chosenOption)?.id ?? '';
    const pilotDecision =
      bookingEvolution.postPilot.decisions.find(({ id }) => id === saved.pilotDecision)?.id ?? '';
    return {
      schemaVersion: 1,
      current: bookingSteps.find(({ id }) => id === saved.current)?.id ?? empty.current,
      completed: Number.isInteger(saved.completed)
        ? Math.max(0, Math.min(saved.completed, bookingSteps.length))
        : empty.completed,
      asked,
      agreement: note(saved.agreement),
      project: note(saved.project),
      initial: parseReview(saved.initial, bookingScenario.criteria.initial),
      impact: note(saved.impact),
      message: note(saved.message),
      revised: parseReview(saved.revised, bookingScenario.criteria.revised),
      careerLens,
      seniorityLevel,
      chosenOption,
      pilotDecision,
      pilotNotes: note(saved.pilotNotes),
    };
  } catch {
    return empty;
  }
}

export function useBookingDraft() {
  const [snapshot, setSnapshot] = useState(() => {
    const raw = readStoredDraft();
    return { raw, draft: parseDraft(raw) };
  });
  const [storageIssue, setStorageIssue] = useState(false);
  const latest = useRef(snapshot);

  const publish = useCallback((next: typeof snapshot) => {
    latest.current = next;
    setSnapshot(next);
  }, []);

  const refresh = useCallback(() => {
    const raw = readStoredDraft();
    if (raw !== undefined && raw !== latest.current.raw) {
      publish({ raw, draft: parseDraft(raw) });
    }
    return latest.current;
  }, [publish]);

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === BOOKING_STORAGE_KEY || event.key === null) refresh();
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [refresh]);

  const save = useCallback(
    (change: Partial<BookingDraft>, editingStep?: number) => {
      const { raw, draft } = refresh();
      // An older tab can remain on a page whose delivery has already been registered.
      if (editingStep !== undefined && editingStep !== draft.completed) return false;
      if (
        editingStep === undefined &&
        Object.keys(change).length === 1 &&
        change.current === draft.current
      )
        return true;

      const next = { ...draft, ...change };
      if (change.asked) next.asked = [...new Set([...draft.asked, ...change.asked])];
      const serialized = JSON.stringify(next);
      try {
        localStorage.setItem(BOOKING_STORAGE_KEY, serialized);
        publish({ raw: serialized, draft: next });
        setStorageIssue(false);
      } catch {
        publish({ raw, draft: next });
        setStorageIssue(true);
      }
      return true;
    },
    [publish, refresh],
  );

  return { draft: snapshot.draft, save, storageIssue };
}

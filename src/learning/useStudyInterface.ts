import { useSyncExternalStore } from 'react';

export const studyInterfaceKey = 'trilha-study-interface:v1';

const preferenceEvent = 'trilha-study-interface-change';
let temporaryPreference = true;

function readPreference() {
  try {
    return localStorage.getItem(studyInterfaceKey) !== 'classic';
  } catch {
    return temporaryPreference;
  }
}

function subscribe(onChange: () => void) {
  function sync(event: StorageEvent) {
    if (event.key === studyInterfaceKey || event.key === null) onChange();
  }
  window.addEventListener('storage', sync);
  window.addEventListener(preferenceEvent, onChange);
  return () => {
    window.removeEventListener('storage', sync);
    window.removeEventListener(preferenceEvent, onChange);
  };
}

function toggle() {
  const next = !readPreference();
  temporaryPreference = next;
  try {
    localStorage.setItem(studyInterfaceKey, next ? 'minimal' : 'classic');
  } catch {
    // Keep the preference in memory when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(preferenceEvent));
}

export function useStudyInterface() {
  const minimal = useSyncExternalStore(subscribe, readPreference, () => true);
  return { minimal, toggle };
}
